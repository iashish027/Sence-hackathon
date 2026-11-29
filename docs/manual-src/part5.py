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
        "assignee (Teams card + web toast). Final event: *Assigned to {name} - posted to Teams* with "
        "`submissionId` (the UI uses it to open the submission).",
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
        ["Install Teams app for user", "`POST /users/{id}/teamwork/installedApps`", "App"],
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
    st.h2("Outlook add-in (phase 2)")
    st.p("The frontend's *Sense for Outlook* pane can be shipped as an **Office Add-in** (task pane) so "
         "underwriters see extraction, appetite, triage and actions next to the email in Outlook desktop, web and "
         "mobile. The add-in hosts a route of the same Angular app (`/addin/message`), uses Office.js to get the "
         "item's `internetMessageId`, and calls `GET /mailbox/messages?internetMessageId=` to find the "
         "submission. Authentication uses nested app authentication (NAA) with MSAL so the user is not prompted "
         "again. Deploy centrally through the Microsoft 365 admin center (integrated apps).")

    # ------------------------------------------------------------------ 11
    st.h1("Microsoft Teams integration",
          "In Teams, Sense is a bot that underwriters chat with and that proactively sends nudges and approval "
          "cards. Approving inside Teams calls the same approval service as the web app, so there is one "
          "human-in-the-loop queue across channels.")
    st.h2("Building blocks")
    st.table([
        ["Piece", "Details"],
        ["Azure Bot resource", "Multi-tenant bot registration; messaging endpoint `https://api.sense.ai/api/teams/messages`; "
                               "Microsoft Teams channel enabled."],
        ["Bot code", "Microsoft 365 Agents SDK for Python (Microsoft's successor to the Bot Framework SDK, "
                     "whose support has ended). Runs as the `bot` container."],
        ["Teams app package", "`manifest.json` + icons, published to each customer's org app catalog (or the "
                              "Teams Store for wider distribution). Scopes: personal, team, groupChat."],
        ["Adaptive Cards", "Version 1.5 cards with Universal Actions (`Action.Execute`) so cards can be refreshed "
                           "and updated for every viewer after a decision."],
        ["Conversation references", "Stored on install (`installationUpdate` / `conversationUpdate`) in "
                                    "`teams_conversation_refs`; required for proactive messages."],
    ], [1.6, 4.4])
    st.code("""
{
  "$schema": "https://developer.microsoft.com/json-schemas/teams/v1.17/MicrosoftTeams.schema.json",
  "manifestVersion": "1.17", "version": "1.0.0", "id": "<teams-app-guid>",
  "developer": { "name": "Sense", "websiteUrl": "https://sense.ai",
                 "privacyUrl": "https://sense.ai/privacy", "termsOfUseUrl": "https://sense.ai/terms" },
  "name": { "short": "Sense", "full": "Sense - AI underwriting workbench" },
  "description": { "short": "Submissions, nudges and approvals in Teams",
                   "full": "Ask Sense about submissions, get SLA and referral nudges, approve drafts." },
  "icons": { "color": "color.png", "outline": "outline.png" }, "accentColor": "#5245E4",
  "bots": [{ "botId": "<bot-app-id>", "scopes": ["personal", "team", "groupChat"],
             "supportsFiles": false, "isNotificationOnly": false,
             "commandLists": [{ "scopes": ["personal"], "commands": [
               { "title": "my queue", "description": "Show my priority queue" },
               { "title": "briefing", "description": "Today's briefing" },
               { "title": "summarize", "description": "Summarize a submission, e.g. summarize SUB-2026-01482" }]}]}],
  "permissions": ["identity", "messageTeamMembers"],
  "validDomains": ["app.sense.ai"],
  "webApplicationInfo": { "id": "<sense-api-client-id>", "resource": "api://app.sense.ai/<sense-api-client-id>" }
}
""", "Teams app manifest (abbreviated)")
    st.h2("Message handling")
    st.steps([
        "Activity arrives at `/api/teams/messages`; the SDK validates the token.",
        "Resolve the Sense user from `from.aadObjectId` + `conversation.tenantId` (same mapping as web sign-in). "
        "Unknown user -> reply with a sign-in/onboarding card.",
        "Plain text -> forward to the agent service with `context.channel = 'teams'` and the user's identity. "
        "Send a typing indicator, then the answer. Personal chats support streamed bot replies; otherwise send the "
        "final message once complete.",
        "If the agent produced actions, render each as an **approval card** (below) instead of a text link.",
        "Persist both the user message and the reply in a Sense conversation (channel `teams`) so the web Teams "
        "preview (`GET /teams/chats`) and Ask Sense history show the same thread.",
    ])
    st.h2("Approval card and Universal Actions")
    st.code("""
{
  "type": "AdaptiveCard", "version": "1.5",
  "refresh": { "action": { "type": "Action.Execute", "verb": "refreshAction",
                           "data": { "actionId": "act_01J..." } }, "userIds": [] },
  "body": [
    { "type": "TextBlock", "text": "Approval needed - Decline letter", "weight": "Bolder", "size": "Medium" },
    { "type": "TextBlock", "text": "Harbor Logistics - SUB-2026-01482", "isSubtle": true, "spacing": "None" },
    { "type": "FactSet", "facts": [ { "title": "To", "value": "j.ortiz@acmebrokers.com" },
                                     { "title": "Effect", "value": "Email broker and set status to Declined" },
                                     { "title": "Confidence", "value": "92%" } ] },
    { "type": "TextBlock", "text": "Dear Jordan, thank you for the submission...", "wrap": true, "maxLines": 6 }
  ],
  "actions": [
    { "type": "Action.Execute", "title": "Approve & send", "verb": "approve", "style": "positive",
      "data": { "actionId": "act_01J..." } },
    { "type": "Action.Execute", "title": "Reject", "verb": "reject", "style": "destructive",
      "data": { "actionId": "act_01J..." } },
    { "type": "Action.OpenUrl", "title": "Edit in Sense", "url": "https://app.sense.ai/app/approvals?id=act_01J..." }
  ]
}
""", "Approval card (Adaptive Card 1.5)")
    st.b([
        "`Action.Execute` sends an `invoke` activity named `adaptiveCard/action` with `verb` and `data`. The bot "
        "calls `ApprovalsService.approve(actionId, user)` - the **same** code path as `POST /actions/{id}/approve` "
        "(authority check, audit, idempotency).",
        "The invoke response returns an updated card (*Approved by Alex Morgan - sent 10:42*) that replaces the "
        "original for everyone in the conversation.",
        "If the action was approved elsewhere (web), the action service looks up `teams_card_refs` and updates "
        "the card through the connector client (`update_activity`), so nobody approves a stale card.",
        "`refresh.userIds` empty plus the `refreshAction` verb lets Teams fetch a user-specific view (for example "
        "hide buttons from users without authority).",
    ])
    st.h2("Proactive messages (nudges)")
    st.code("""
async def send_proactive(tenant_id, user_id, card: dict):
    ref = await teams_refs.personal_for_user(tenant_id, user_id)
    if ref is None:
        await graph.install_app_for_user(tenant_id, user_id)   # triggers installationUpdate -> ref stored
        raise RetryLater()                                       # nudge delivery retried in ~1 min
    async def callback(turn_context):
        resp = await turn_context.send_activity(MessageFactory.attachment(CardFactory.adaptive_card(card)))
        await teams_card_refs.save(tenant_id, ref.id, resp.id, nudge_id=..., action_id=...)
    await adapter.continue_conversation(ref.reference, callback, bot_app_id=settings.bot_app_id)
""", "Proactive card delivery (pseudo-code, Agents SDK style)")
    st.note("Rate limits for bots apply per conversation (roughly a few messages per second) and per tenant. "
            "Batch low-severity nudges into a digest card (for example every 30 minutes) and send critical ones "
            "(SLA breach) immediately.", "info")
