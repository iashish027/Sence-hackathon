from part1 import pipeline_diagram


def add(st):
    # ------------------------------------------------------------------ 9
    st.h1("Submission ingestion pipeline",
          "The pipeline turns a broker email into a fully triaged submission. It is triggered automatically by a "
          "Microsoft Graph change notification (or manually from the Inbox with `POST /pipeline/runs`). Each of the "
          "7 stages matches a stage the frontend already displays (`PIPELINE_STAGES`).")
    st.figure(pipeline_diagram(), "Figure 9.1 - The seven pipeline stages and their event stream")
    st.h2("Orchestration")
    st.b([
        "**One run per message.** `pipeline_runs` holds the state; a unique partial index on "
        "(`message_id`) where state in ('queued','running') prevents duplicate concurrent runs.",
        "**Stages are sequential within a run** and executed by `pipeline-worker` from the Service Bus queue "
        "`pipeline-stages`. Message body: `{tenantId, runId, stage, attempt}`; session id = tenant id.",
        "**Each stage is idempotent.** It reads its inputs from the DB/blob, writes its outputs with upserts, "
        "then enqueues the next stage in the same transaction via the outbox. Re-delivering a message must not "
        "create duplicates.",
        "**Every stage emits two events**: `running` at start and `done`/`failed` at the end, stored in "
        "`pipeline_stage_events` and published to Redis `sse:pipeline:{runId}`. The SSE endpoint replays stored "
        "events then subscribes, so a late subscriber still sees the full history.",
        "**Retries:** transient failures (429, 5xx, timeouts) are retried by Service Bus with exponential backoff "
        "(max delivery count 5). Permanent failures mark the run `failed`, set `mail_messages.pipeline_state = "
        "'failed'` and create an `info` nudge for the intake team. Dead-lettered messages page the on-call.",
        "**Per-tenant throughput** is bounded by a concurrency limit (for example 5 parallel runs per tenant) so "
        "one carrier's bulk forward of 300 emails does not slow the others.",
    ])
    st.code("""
# src/sense/pipeline/runner.py
STAGES = ["received", "classify", "extract", "enrich", "appetite", "triage", "route"]
HANDLERS = {"received": received.run, "classify": classify.run, "extract": extract.run,
            "enrich": enrich.run, "appetite": appetite.run, "triage": triage.run, "route": route.run}

async def handle(msg: StageMessage):
    async with tenant_session(msg.tenant_id, system_user=True) as db:
        run = await runs.get(db, msg.run_id, for_update=True)
        if run.state in ("completed", "failed", "skipped"):
            return                                                   # duplicate delivery
        await events.emit(db, run, msg.stage, "running", "Working...")
        try:
            outcome = await HANDLERS[msg.stage](db, run)             # returns StageOutcome
        except TransientError:
            raise                                                    # let Service Bus retry
        except Exception as e:
            await events.emit(db, run, msg.stage, "failed", user_safe(e))
            await runs.fail(db, run, str(e))
            return
        await events.emit(db, run, msg.stage, "done", outcome.message, outcome.detail,
                          submission_id=outcome.submission_id)
        if outcome.stop:                                             # e.g. not a submission
            await runs.finish(db, run, state="skipped")
        elif msg.stage == STAGES[-1]:
            await runs.finish(db, run, state="completed")
        else:
            nxt = STAGES[STAGES.index(msg.stage) + 1]
            await outbox.add(db, "pipeline-stages", {"tenantId": msg.tenant_id, "runId": run.id, "stage": nxt})
""", "Stage runner (simplified)")
    st.h2("Stage 1 - Received")
    st.steps([
        "Triggered by a Graph notification for `users/{mailbox}/mailFolders('Inbox')/messages` (chapter 10) or by "
        "the delta catch-up job.",
        "Fetch the message with `Prefer: IdType=\"ImmutableId\"` and `$select=subject,from,toRecipients,"
        "ccRecipients,receivedDateTime,conversationId,internetMessageId,importance,isRead,categories,body,"
        "bodyPreview,hasAttachments`.",
        "Skip if `internetMessageId` already exists for the tenant (duplicate notification or forwarded twice).",
        "Download the full MIME with `GET .../messages/{id}/$value` into blob `mail/{id}.eml` (legal record).",
        "List attachments (`GET .../messages/{id}/attachments`) and stream each `fileAttachment` to blob; for "
        "`itemAttachment` (forwarded emails) fetch with `?$expand=microsoft.graph.itemattachment/item`. Compute "
        "SHA-256, store `mail_attachments` rows.",
        "Sanitise the HTML body (bleach / nh3 allow-list, strip scripts and tracking pixels) into `body_html`.",
        "Insert `mail_messages` with `pipeline_state='processing'`. Event: *Captured message + N attachment(s) "
        "via Graph subscription*.",
    ])
    st.h2("Stage 2 - Classify")
    st.p("Decide whether the email is a submission and what kind. Use cheap deterministic signals first, then "
         "one LLM call with structured output:")
    st.b([
        "**Thread linking:** if `conversationId` or `In-Reply-To` matches an existing submission's email thread, "
        "it is a **Broker Follow-up**. Attach new documents to that submission, mark matching missing-info items "
        "as received and re-run stages extract..triage on the existing submission instead of creating a new one.",
        "**Sender signals:** known broker domain (from `brokers`), auto-replies, newsletters (List-Unsubscribe "
        "header) -> likely `Other`.",
        "**LLM classification** on subject, body (first 4k characters) and attachment names.",
    ])
    st.code("""
from pydantic import BaseModel, Field
from typing import Literal

class Classification(BaseModel):
    is_submission: bool
    kind: Literal["New Business", "Renewal", "Endorsement", "Broker Follow-up", "Other"]
    line_of_business: Literal["Commercial Property", "General Liability", "Workers Compensation",
                              "Commercial Auto", "Cyber", "Inland Marine", "Umbrella", "Unknown"]
    insured_name: str | None
    confidence: float = Field(ge=0, le=1)
    reasons: list[str]

resp = await claude.messages.parse(
    model=settings.models.classify,                  # default "claude-opus-5-5", configurable per stage
    max_tokens=2000,
    system=CLASSIFY_SYSTEM_PROMPT,                    # tenant LOBs + definitions; stable -> prompt cache
    messages=[{"role": "user", "content": render_email_for_llm(mail)}],
    output_format=Classification,
)
c = resp.parsed_output
""", "LLM classification with structured output (anthropic Python SDK)")
    st.p("If `is_submission` is false or `kind == 'Other'`, set `pipeline_state='not_submission'`, emit "
         "`failed` for classify with *Classified as non-submission - skipped* (the UI shows this exact state), "
         "and stop. Otherwise create the `submissions` row with status `processing`, a reference from a "
         "per-tenant sequence (`SUB-{yyyy}-{seq:05d}`), the broker (upsert by sender email) and link the email.")
    st.h2("Stage 3 - Extract")
    st.p("Extraction is the core value. Parse deterministically where the format allows it and use Claude for "
         "everything unstructured. Every extracted field must carry **value, confidence, source document and page**, "
         "because the UI shows all three and underwriters rely on them.")
    st.table([
        ["Document", "Detection", "Extraction approach"],
        ["ACORD 125 / 126 / 140 (PDF)", "Filename, form id text on page 1", "If AcroForm fields exist, read them "
         "with pypdf (confidence 0.99). Otherwise send the PDF to Claude as a `document` block with a JSON schema "
         "of the ACORD fields."],
        ["SOV (xlsx / csv)", "Extension + header row heuristics", "Load with openpyxl/pandas. Ask Claude only to map "
         "the header row to the canonical location schema (address, TIV components, occupancy, construction, year "
         "built, sprinklers). Then convert rows deterministically and sum TIV."],
        ["Loss runs (PDF / xlsx)", "Keywords (loss run, valued as of)", "Claude with a per-year schema (claims, "
         "incurred, paid, largest loss, description). Cross-check totals; flag mismatches."],
        ["Broker email body", "Always", "Claude extracts requested coverages, limits, target premium, effective "
         "date, deadlines and narrative."],
        ["Financials, supplemental apps, prior quotes", "Filename + LLM doc type", "Claude with a generic "
         "key-value schema; lower default confidence."],
        ["Scanned PDFs / images", "No text layer", "Claude reads PDF pages as images natively; for very large "
         "scans, OCR first (Azure AI Document Intelligence) and pass text plus page images for key pages."],
    ], [1.5, 1.5, 3.0])
    st.code("""
import base64

def pdf_block(pdf_bytes: bytes, title: str) -> dict:
    return {"type": "document", "title": title, "citations": {"enabled": False},
            "source": {"type": "base64", "media_type": "application/pdf",
                       "data": base64.b64encode(pdf_bytes).decode()}}

class Field(BaseModel):
    key: str                       # canonical key, e.g. "insured.fein"
    value: str
    confidence: float              # model self-assessment 0..1
    page: int | None
class Extraction(BaseModel):
    document_type: str
    fields: list[Field]

async with claude.messages.stream(
    model=settings.models.extract, max_tokens=32000,
    system=[{"type": "text", "text": EXTRACTION_SYSTEM_PROMPT,           # canonical field dictionary
             "cache_control": {"type": "ephemeral"}}],
    messages=[{"role": "user", "content": [
        pdf_block(doc_bytes, doc.name),
        {"type": "text", "text": f"Extract every field from the dictionary that appears in '{doc.name}'. "
                                 "Return page numbers. Use confidence < 0.6 when you are guessing."}]}],
    # strict_schema(): model_json_schema() + "additionalProperties": false on every object
    output_config={"format": {"type": "json_schema", "schema": strict_schema(Extraction)}},
) as stream:
    msg = await stream.get_final_message()
if msg.stop_reason != "end_turn":
    raise ExtractionIncomplete(msg.stop_reason)       # max_tokens / refusal -> retry or flag for review
data = Extraction.model_validate_json(next(b.text for b in msg.content if b.type == "text"))
""", "PDF extraction with Claude (native PDF input + JSON schema output)")
    st.h3("Merging, normalising and scoring confidence")
    st.b([
        "**Merge across documents.** The same field may come from the ACORD form, the SOV and the email. Prefer "
        "the source with the highest source priority (configurable: ACORD > SOV > email for TIV, email > ACORD "
        "for target premium). Agreement between sources raises confidence; disagreement lowers it and creates a "
        "`concern` for the risk summary.",
        "**Normalise:** money to numbers, dates to ISO, states to 2-letter codes, addresses via the geocoder, NAICS "
        "codes validated against the NAICS table.",
        "**Validate:** TIV equals the sum of SOV rows within 1%; effective date in the future; FEIN format; "
        "year built in a sensible range. Failed checks cap confidence at 0.5.",
        "**Final confidence** = min(model confidence, validation cap) adjusted by cross-source agreement. Store "
        "the document-level average in `documents.confidence` and the submission average in "
        "`submissions.extraction_confidence` (`extraction.overallConfidence` in the UI).",
        "**Chunk and embed** each document page (about 800 tokens per chunk) into `document_chunks` so the agent "
        "can retrieve exact passages and cite them.",
        "Event detail: `{fields: N}` with message *Parsed D documents -> N fields (avg confidence X%)*.",
    ])
    st.h2("Stage 4 - Enrich")
    st.p("Call third-party data through adapter interfaces (chapter 15) so vendors are swappable per tenant:")
    st.table([
        ["Enrichment", "Typical providers", "Writes to"],
        ["Geocoding + address standardisation", "Azure Maps, Google, Precisely", "`locations.lat/lon/postal_code`"],
        ["Flood zone, distance to coast", "FEMA NFHL, vendor hazard APIs", "`locations.flood_zone`, `distance_to_coast_mi`"],
        ["CAT scores (wind, quake, wildfire, SCS)", "Verisk, Moody's RMS, CoreLogic, KatRisk", "`locations.cat_scores`, "
                                                                                              "`riskSummary.catExposure`"],
        ["Firmographics", "D&B, Experian, OpenCorporates", "`industry`, `naics`, `annual_revenue`, `employees`, "
                                                          "`years_in_business` (if missing)"],
        ["Web / news intel (optional)", "Claude web search tool with domain allow-list", "Risk summary concerns"],
    ], [2.0, 2.0, 2.0])
    st.p("Cache vendor responses per normalised address for 30 days (CAT scores rarely change) to control cost. "
         "Enrichment failures are **non-fatal**: record a warning, continue with what is available, and lower the "
         "triage data-quality factor.")
    st.h2("Stage 5 - Appetite")
    st.p("Appetite must be **deterministic and explainable**: an underwriter must see which guideline passed, "
         "warned or failed and why. Store each guideline twice: the human text shown in Settings (`rule`) and a "
         "machine predicate (`predicate`, JSON Logic) evaluated against the normalised submission.")
    st.code("""
// appetite_guidelines.predicate examples (JSON Logic)
{ "rule": "TIV per location must not exceed $50M",  "type": "hard",
  "predicate": { "<=": [ { "max": { "var": "locations.tiv" } }, 50000000 ] } }

{ "rule": "Frame construction older than 1980 is referral-only", "type": "soft",
  "predicate": { "none": [ { "var": "locations" },
                 { "and": [ { "==": [ { "var": "construction" }, "Frame" ] },
                            { "<":  [ { "var": "yearBuilt" }, 1980 ] } ] } ] } }

{ "rule": "Excluded classes: cannabis, fireworks, crypto mining", "type": "hard",
  "predicate": { "!": { "in": [ { "var": "naics" }, ["111998","325998","518210"] ] } } }
""", "Guideline predicates")
    st.b([
        "Result per guideline: `pass`, `warn` (soft rule failed) or `fail` (hard rule failed), plus `detail` text "
        "generated from the evaluated values (for example *Max location TIV $62.4M exceeds $50M*) and "
        "`guidelineRef` = guideline id.",
        "If a predicate cannot be evaluated because data is missing, return `warn` with detail *Not enough data* and "
        "add a missing-info item.",
        "`fit = 'out'` if any hard rule fails, `'borderline'` if any soft rule fails, else `'in'`. `score = "
        "100 x passed / evaluated`, minus 10 per warn. `summary` is a one-sentence template.",
        "**Authoring predicates:** when a manager edits a guideline's text in Settings, Claude proposes the "
        "predicate, the UI shows it in plain language for confirmation, and only confirmed predicates are used. "
        "Never evaluate free text with an LLM at runtime for appetite decisions.",
    ])
    st.h2("Stage 6 - Triage, missing info and risk summary")
    st.h3("Triage score")
    st.p("A transparent weighted model. Each factor contributes points that the UI shows as `factors[]` "
         "(label, impact, detail). Weights are per tenant in `triage_config` and versioned.")
    st.table([
        ["Factor", "Example rule", "Impact range"],
        ["Appetite fit", "in +25, borderline +5, out -40", "-40..+25"],
        ["Broker relationship", "Platinum +12, Gold +8, Silver +3, New 0; hit ratio above 30% +5", "0..+17"],
        ["Premium size vs target", "target premium within tenant's sweet spot +10", "-5..+10"],
        ["Loss experience", "5-yr loss ratio < 40% +10, > 80% -15", "-15..+10"],
        ["Data completeness", "-4 per required missing item, extraction confidence < 70% -8", "-20..0"],
        ["Time to effective date", "< 10 days -5 (rush), 30-90 days +5", "-5..+5"],
        ["CAT exposure", "Severe peril on > 25% of TIV -10", "-10..0"],
        ["Strategic tags", "Target class / territory +8", "0..+8"],
    ], [1.5, 3.3, 1.2])
    st.p("`score = clamp(50 + sum(impacts), 0, 100)`. `band = hot` if score >= 75, `warm` if >= 50, else `cold` "
         "(thresholds in `triage_config.bands`). `recommendation` is one LLM sentence grounded in the factors "
         "(for example *Prioritise: strong broker, clean losses, in appetite; confirm sprinkler details.*). "
         "Later, a trained model (gradient boosting on bound/declined history) can replace the weights while "
         "keeping the same factor output via SHAP values.")
    st.h3("Missing information")
    st.p("Compare normalised fields against `required_fields` for the LOB. Each absent or low-confidence "
         "(< 0.6) required field becomes a `missing_info` row with importance and reason. Unresolved items feed "
         "the info-request draft action and the broker follow-up nudge.")
    st.h3("Risk summary")
    st.p("One Claude call with structured output (`headline`, `narrative`, `strengths[]`, `concerns[]`, "
         "`catExposure[]`) whose prompt contains only the normalised fields, appetite results, triage factors, "
         "loss history and enrichment, never the raw documents. This keeps it grounded and cheap. Instruct the "
         "model to state facts with their source and not to recommend a decision (the underwriter decides).")
    st.h2("Stage 7 - Route")
    st.steps([
        "**Assign the underwriter:** evaluate `routing_rules` in `sort` order (LOB, state, TIV band, broker); a "
        "rule assigns a user or a pool. For pools pick the least-loaded eligible user (open submissions weighted "
        "by priority) whose `user_lobs` include the LOB and whose authority covers the TIV. Fallback: the "
        "tenant's intake queue.",
        "**Compute SLA:** `sla_due_at = received_at + sla_policies.hours` counted in business hours of the "
        "tenant calendar (skip weekends and holidays).",
        "**Priority:** `high` if band hot or effective date < 10 days, `low` if out of appetite, else medium.",
        "**Finalise:** set `status = 'new'`, write timeline events (email received, pipeline completed, "
        "assigned), set the Outlook category *Sense: Processed* on the original email (`PATCH /messages/{id}` "
        "`{categories:[...]}`), set `mail_messages.pipeline_state = 'completed'`.",
        "**Notify:** outbox event `submission.created` -> nudge-engine creates a `new_submission` nudge for the "
        "assignee (nudge center + web toast). Final event: *Assigned to {name}* with `submissionId` (the UI uses "
        "it to open the submission).",
    ])
    st.h2("Model and cost control")
    st.b([
        "Model per stage is configuration (`SENSE_MODEL_CLASSIFY`, `SENSE_MODEL_EXTRACT`, `SENSE_MODEL_SUMMARY`, "
        "`SENSE_MODEL_AGENT`), defaulting to `claude-opus-5-5`. Measure accuracy on a labelled evaluation set "
        "(chapter 20) before changing a stage's model.",
        "Use prompt caching for the large, stable system prompts (field dictionaries, tenant guidelines): put "
        "them first and mark them with `cache_control`.",
        "Re-processing (after a guideline change) re-runs only appetite and triage, never extraction.",
        "Record tokens per call in `llm_usage` with tenant and submission ids for cost reporting and pricing.",
        "Handle `stop_reason` on every call: `max_tokens` (raise limit or split document), `refusal` (mark the "
        "stage for human review; never silently continue).",
    ])

    # ------------------------------------------------------------------ 10
    st.h1("Microsoft Graph and Outlook integration",
          "Outlook is the front door for submissions. Sense reads a shared submissions mailbox with app-only "
          "permissions and sends approved emails either from that mailbox or from the underwriter's own mailbox "
          "(delegated, on-behalf-of).")
    st.h2("Change notifications (webhooks)")
    st.steps([
        "**Create the subscription** for each tenant mailbox with an app-only token for the customer's directory.",
        "**Validate** - on creation Graph POSTs to the notification URL with `?validationToken=...`; respond 200 "
        "with the token as `text/plain` within 10 seconds.",
        "**Receive** - for each notification verify `clientState`, look up the subscription, enqueue "
        "`mail-received` `{tenantId, mailboxId, graphMessageId}` and return **202 within 3 seconds**. Never call "
        "Graph or the LLM inside the webhook handler.",
        "**Renew** - mail subscriptions expire after at most 10,080 minutes (7 days). `graph-sync` renews every "
        "subscription expiring in the next 48 hours (`PATCH /subscriptions/{id}` with a new `expirationDateTime`).",
        "**Lifecycle** - handle `reauthorizationRequired` (PATCH to reauthorize), `subscriptionRemoved` "
        "(recreate) and `missed` (run delta immediately).",
        "**Catch-up** - every 10 minutes run a delta query on the Inbox (`/mailFolders('Inbox')/messages/delta`) "
        "with the stored `delta_link` and enqueue any message not yet in `mail_messages`. Notifications are "
        "best-effort; delta makes ingestion complete.",
    ])
    st.code("""
POST https://graph.microsoft.com/v1.0/subscriptions
{
  "changeType": "created",
  "notificationUrl": "https://api.sense.ai/api/graph/notifications",
  "lifecycleNotificationUrl": "https://api.sense.ai/api/graph/lifecycle",
  "resource": "users/{mailboxObjectId}/mailFolders('Inbox')/messages",
  "expirationDateTime": "2026-12-04T10:00:00Z",
  "clientState": "<32+ random bytes, stored hashed in graph_subscriptions>",
  "latestSupportedTlsVersion": "v1_2"
}
""", "Create a mailbox subscription")
    st.code("""
@router.post("/api/graph/notifications")
async def graph_notifications(request: Request, validationToken: str | None = None):
    if validationToken:                                       # subscription handshake
        return PlainTextResponse(validationToken)
    payload = await request.json()
    for n in payload.get("value", []):
        sub = await subscriptions.get(n["subscriptionId"])  # cross-tenant lookup table, read-only
        if not sub or not hmac.compare_digest(sha256(n.get("clientState", "")), sub.client_state_hash):
            continue                                          # ignore spoofed notifications
        await bus.send("mail-received", {"tenantId": str(sub.tenant_id), "mailboxId": sub.mailbox_id,
                                         "graphMessageId": n["resourceData"]["id"]},
                       session_id=str(sub.tenant_id))
    return Response(status_code=202)
""", "Webhook handler (FastAPI)")
    st.h2("Graph calls used by Sense")
    st.table([
        ["Purpose", "Request", "Auth"],
        ["Read message", "`GET /users/{mbx}/messages/{id}` (+ `Prefer: IdType=\"ImmutableId\"`)", "App"],
        ["Raw MIME", "`GET /users/{mbx}/messages/{id}/$value`", "App"],
        ["Attachments", "`GET /users/{mbx}/messages/{id}/attachments`, `.../attachments/{aid}/$value`", "App"],
        ["Mark processed", "`PATCH /users/{mbx}/messages/{id}` `{categories, isRead}`", "App"],
        ["Delta catch-up", "`GET /users/{mbx}/mailFolders('Inbox')/messages/delta`", "App"],
        ["Reply in thread (keeps broker thread)", "`POST /users/{mbx}/messages/{id}/createReply` then PATCH "
                                                   "body, add attachments, `POST .../send`", "App (shared) or "
                                                                                           "OBO (`/me/...`)"],
        ["New email", "`POST /users/{mbx}/sendMail` or `/me/sendMail`", "App or OBO"],
        ["Large attachment (> 3 MB)", "`POST .../attachments/createUploadSession` on the draft", "App or OBO"],
        ["Teams view: list chats", "`GET /me/chats?$expand=members,lastMessagePreview&$top=50`", "OBO"],
        ["Teams view: read / send", "`GET /chats/{id}/messages?$top=50`, `POST /chats/{id}/messages`", "OBO"],
        ["Batch", "`POST /$batch` (up to 20 requests)", "Either"],
    ], [1.6, 3.4, 1.0])
    st.h2("Throttling and resilience")
    st.b([
        "Honour `429` and `503` with the `Retry-After` header; use exponential backoff with jitter otherwise.",
        "Outlook limits concurrent requests per app per mailbox (4) and requests per 10 minutes per mailbox; keep "
        "a per-mailbox semaphore in Redis so parallel workers do not exceed it.",
        "Use `$select` everywhere to reduce payload and throttling cost; avoid `$expand` on attachments for big emails.",
        "Use immutable ids so messages keep their id when users move them between folders.",
        "Log `request-id` and `client-request-id` response headers for Microsoft support cases.",
    ])
    st.h2("Outlook inside Sense (no add-in)")
    st.p("Underwriters work with the submissions mailbox in the Sense **Inbox** screen; there is no Outlook "
         "add-in. The *Sense for Outlook* pane next to each email is part of the Sense web app. sense-api serves "
         "the mailbox from `mail_messages` (kept current by the subscription and delta sync above), and replies "
         "approved in Sense are sent through Graph in the broker's original thread, so brokers and colleagues "
         "still see a normal Outlook conversation.")

    # ------------------------------------------------------------------ 11
    st.h1("Microsoft Teams integration",
          "Sense does **not** run a bot inside Teams. It brings Teams into Sense instead: the **Teams view** in "
          "the web app shows the underwriter's own Teams chats, read and sent through Microsoft Graph on the "
          "user's behalf, next to a Sense feed of nudges and approval cards. Nudges, approvals and Ask Sense all "
          "live in the Sense web app, so there is one human-in-the-loop queue.")
    st.h2("What the Teams view shows")
    st.table([
        ["Item in the view", "Where it comes from", "Notes"],
        ["The user's chats (`kind: 'person'`)", "Graph `GET /me/chats` (OBO, delegated `Chat.ReadWrite`)",
         "Name from the chat topic or the other members; `preview` from `lastMessagePreview`; `unread` from "
         "`viewpoint.lastMessageReadDateTime`."],
        ["Messages in a chat", "Graph `GET /chats/{id}/messages` (newest first, page with `@odata.nextLink`)",
         "Map to `TeamsMessage`: `from.user.displayName`, `createdDateTime`, sanitised `body.content`."],
        ["Sending a reply", "Graph `POST /chats/{id}/messages` `{body:{contentType:'html', content}}`",
         "Sent as the signed-in user, exactly as if typed in Teams."],
        ["The Sense feed (`kind: 'bot'`, id `sense`)", "Sense's own tables: the user's recent `nudges` and "
                                                         "pending `agent_actions`", "Rendered as `TeamsCard`s "
         "(nudge, approval). Buttons call the normal `/actions/{id}/approve` and `/reject` endpoints. Nothing "
         "from this feed is posted into Teams."],
        ["Ask Sense panel in the view", "Normal agent endpoints with `context.channel = 'teams'`",
         "The channel only records where the conversation started; history shows in Ask Sense too."],
    ], [1.6, 2.1, 2.3], font=7.8)
    st.code("""
# src/sense/teams/router.py  (simplified)
@router.get("/teams/chats", response_model=list[TeamsChat])
async def list_chats(principal = Depends(current_user)):
    cached = await redis.get(f"cache:teams:{principal.tenant_id}:{principal.user_id}:chats")
    if cached:
        graph_chats = json.loads(cached)
    else:
        token = await obo.token_for(principal, scopes=["Chat.ReadWrite"])
        graph_chats = await graph.get("/me/chats", token,
                                      params={"$expand": "members,lastMessagePreview", "$top": 50})
        await redis.set(f"cache:teams:{principal.tenant_id}:{principal.user_id}:chats",
                        json.dumps(graph_chats), ex=60)
    feed = await sense_feed.build(principal)            # nudges + pending actions as TeamsCard messages
    return [feed] + [map_graph_chat(c, principal) for c in graph_chats["value"]]

@router.post("/teams/chats/{chat_id}/messages", response_model=TeamsMessage)
async def send(chat_id: str, body: SendText, principal = Depends(current_user)):
    if chat_id == "sense":                              # the Sense feed: answer with the agent, stay in Sense
        return await agent.reply_as_message(principal, body.text, channel="teams")
    token = await obo.token_for(principal, scopes=["Chat.ReadWrite"])
    msg = await graph.post(f"/chats/{chat_id}/messages", token,
                           json={"body": {"contentType": "html", "content": html_escape(body.text)}})
    return map_graph_message(msg, principal)
""", "Teams view endpoints")
    st.h2("Rules")
    st.b([
        "**Delegated access only.** Chats are read with the user's own token (on-behalf-of). Sense never uses "
        "application permissions for chats and can never see a chat the user could not open in Teams.",
        "**Do not store Teams messages.** Proxy them from Graph on demand; keep at most the 60-second chat-list "
        "cache in Redis. Teams content is not indexed, embedded or used as agent context unless the user pastes it "
        "into Ask Sense.",
        "**Sanitise HTML.** Graph returns message bodies as HTML; run them through the same allow-list sanitiser "
        "as email bodies before returning them to the browser.",
        "**Throttling.** Honour `429` with `Retry-After`. While a chat is open the UI refreshes it every 10-15 "
        "seconds; Graph change notifications for chat messages can replace polling later, but they need encrypted "
        "resource data and are not required for launch.",
        "**Approvals stay in Sense.** The Sense feed's approve and reject buttons use the same endpoints, "
        "authority checks and audit as the Approvals screen (chapter 13).",
        "**Connecting.** The Teams integration in Settings is a consent step for the delegated `Chat.ReadWrite` "
        "scope; there is no app to install and no Azure Bot resource.",
    ])
    st.note("Earlier drafts of this manual described a Teams bot with proactive Adaptive Cards and approvals inside "
            "Teams. That design was dropped: Sense shows Teams inside its own workspace instead. If a tenant later "
            "asks for notifications inside the Teams client, the nudge engine's delivery step (chapter 14) is the "
            "only place that would need a new channel.", "info")
