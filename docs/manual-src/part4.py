def add(st):
    # ------------------------------------------------------------------ 8
    st.h1("REST and streaming API reference",
          "Base URL: `https://api.sense.ai/api/v1` (frontend `environment.apiBaseUrl`). All endpoints require a "
          "bearer token unless marked otherwise, return JSON in camelCase matching the frontend models, and are "
          "automatically scoped to the caller's tenant.")
    st.h2("Conventions")
    st.table([
        ["Topic", "Rule"],
        ["Content type", "`application/json; charset=utf-8`. Streams use `text/event-stream`."],
        ["Pagination", "`page` (1-based) and `pageSize` (max 200). Response: `{items, total, page, pageSize}` (Paged<T>)."],
        ["Sorting", "`sort=field:dir`, for example `sort=slaDueAt:asc`. Allow-list sortable fields; ignore others."],
        ["Concurrency", "Mutations on submissions and actions accept `If-Match: \"{version}\"`; mismatch -> 412."],
        ["Idempotency", "`POST /actions/{id}/approve`, `POST /actions`, `POST /pipeline/runs` honour an "
                        "`Idempotency-Key` header (UUID). Same key + same body returns the stored response."],
        ["Errors", "`application/problem+json`: `{type, title, status, code, detail, requestId, errors?}`. "
                   "`code` values are stable (e.g. `authority_exceeded`, `invalid_transition`, `consent_required`)."],
        ["Correlation", "Every response carries `X-Request-Id`; include it in logs and error toasts."],
        ["Versioning", "Path versioning (`/v1`). Additive changes only within a version."],
    ], [1.2, 4.8])
    st.code("""
HTTP/1.1 403 Forbidden
Content-Type: application/problem+json

{ "type": "https://docs.sense.ai/errors/authority_exceeded", "title": "Authority exceeded",
  "status": 403, "code": "authority_exceeded",
  "detail": "Quote premium $1,240,000 exceeds your authority of $750,000. Request a referral instead.",
  "requestId": "0HN8K2QJ7D3F1" }
""", "Error format example")

    def endpoints(rows):
        st.table([["Method", "Path", "Request", "Response / notes"]] + rows, [0.65, 2.0, 1.6, 2.2], font=7.8)

    st.h2("Identity and settings")
    endpoints([
        ["GET", "`/me`", "-", "`CurrentUser` {id, name, initials, email, title, authorityLimit, lobs[]}"],
        ["GET", "`/integrations`", "-", "`IntegrationStatus[]`"],
        ["POST", "`/integrations/{id}/connect`", "-", "`IntegrationStatus`. For `outlook`/`teams` returns "
                                                     "`{consentUrl}` in `account` until consent completes. Tenant Admin."],
        ["POST", "`/integrations/{id}/disconnect`", "-", "`IntegrationStatus`. Deletes Graph subscriptions. Tenant Admin."],
        ["GET", "`/appetite/guidelines`", "-", "`AppetiteGuideline[]`"],
        ["PUT", "`/appetite/guidelines/{id}`", "`AppetiteGuideline`", "Updated guideline; bumps `version`; "
                                                                      "re-scores open submissions asynchronously. Manager+."],
    ])
    st.h2("Submissions")
    endpoints([
        ["GET", "`/submissions`", "query: `search, status, lob, appetite, mine, sort, page, pageSize`",
         "`Paged<SubmissionListItem>`. `mine=true` filters `underwriter_id = me`. Search uses tsvector + trigram."],
        ["GET", "`/submissions/{id}`", "-", "`Submission` (full nested object)."],
        ["PATCH", "`/submissions/{id}/status`", "`{status, note?}`", "`Submission`. Validates transition (appendix D), "
                                                                     "writes timeline + outbox `submission.status_changed`."],
        ["PATCH", "`/submissions/{id}/fields/{key}`", "`{value}`", "`Submission`. Sets `edited=true`, keeps "
                                                                   "`original_value`, re-runs appetite + triage + missing info."],
        ["POST", "`/submissions/{id}/missing-info/{missingId}/resolve`", "`{}`", "`Submission`. Re-runs triage."],
        ["POST", "`/submissions/{id}/notes`", "`{text}`", "`Submission`. Adds timeline event kind `note`."],
    ])
    st.h2("Mailbox and pipeline")
    endpoints([
        ["GET", "`/mailbox/messages`", "query: `folder=inbox, top=50, before?`", "`MailMessage[]` from the "
                                                                                "`mail_messages` table (not live Graph)."],
        ["GET", "`/mailbox/messages/{id}`", "-", "`MailMessage` with sanitised `body` and attachments."],
        ["PATCH", "`/mailbox/messages/{id}`", "`{isRead}`", "204. Also PATCHes Graph `isRead` asynchronously."],
        ["POST", "`/pipeline/runs`", "`{messageId}`", "`{runId}` 202. Manual run or re-run. If a run is already "
                                                     "active for the message, returns its runId."],
        ["GET", "`/pipeline/runs/{runId}/events`", "header `Last-Event-ID?`", "SSE of `PipelineEvent`. Replays stored "
                                                                             "events first, then live; closes after `route` "
                                                                             "done or any `failed`."],
    ])
    st.h2("Agent actions (human in the loop)")
    endpoints([
        ["GET", "`/actions`", "query: `status?`", "`AgentAction[]` newest first (tenant-wide pending queue is "
                                                  "filtered to the caller's book unless Manager)."],
        ["GET", "`/actions/{id}`", "-", "`AgentAction`"],
        ["POST", "`/actions`", "`{kind, submissionId, origin}`", "`AgentAction` (status `pending`). Synchronously "
                                                                  "drafts with the LLM (3-15 s) - show a spinner."],
        ["PATCH", "`/actions/{id}/draft`", "`draft` object", "`AgentAction`. Only while `pending`. Logs `edited`."],
        ["POST", "`/actions/{id}/approve`", "`{}` + `Idempotency-Key`", "`AgentAction`. Checks authority, records "
                                                                        "approval, executes (chapter 13). Returns `sent`, "
                                                                        "or `approved` if still executing."],
        ["POST", "`/actions/{id}/reject`", "`{reason?}`", "`AgentAction` status `rejected`."],
    ])
    st.h2("Agent (Ask Sense)")
    endpoints([
        ["GET", "`/agent/conversations`", "-", "`Conversation[]` (messages may be omitted in the list)."],
        ["GET", "`/agent/conversations/{id}`", "-", "`Conversation` with messages."],
        ["POST", "`/agent/conversations`", "`{title?, submissionId?, channel}`", "`Conversation`"],
        ["DELETE", "`/agent/conversations/{id}`", "-", "204 (soft delete)."],
        ["POST", "`/agent/attachments`", "multipart, field `file`", "`ChatAttachment` {id, name, size, contentType}. "
                                                                     "Max 25 MB; allowed types in chapter 12. Uploaded as soon as "
                                                                     "the user attaches a file, before the message is sent."],
        ["POST", "`/agent/conversations/{id}/messages`", "`{text, context:{submissionId?, channel, attachmentIds?, "
                                                         "webSearch?}}`",
         "SSE of `AgentStreamEvent`: `step`, `token`, `citation`, `action`, then `done`. Web sources arrive as "
         "citations with a `url`. 400 `attachment_not_found` if an id is not the caller's or not scanned clean."],
    ])
    st.h2("Nudges")
    endpoints([
        ["GET", "`/nudges`", "-", "`Nudge[]` for the caller, newest first (limit 200)."],
        ["GET", "`/nudges/stream`", "header `Last-Event-ID?`", "SSE of `Nudge`; heartbeat every 15 s."],
        ["POST", "`/nudges/{id}/read`", "-", "204"],
        ["POST", "`/nudges/read-all`", "-", "204"],
        ["GET", "`/nudges/rules`", "-", "`NudgeRule[]`"],
        ["PUT", "`/nudges/rules/{id}`", "`NudgeRule`", "`NudgeRule`. Manager+."],
    ])
    st.h2("Dashboard and Teams")
    endpoints([
        ["GET", "`/dashboard/summary`", "query: `range=7d|30d|90d`", "`DashboardSummary`"],
        ["GET", "`/teams/chats`", "-", "`TeamsChat[]`: the user's Teams chats from Graph (`kind` `person` / "
                                       "`channel`) plus one Sense feed (`kind: 'bot'`, id `sense`) built from the "
                                       "user's nudges and pending actions. See chapter 11."],
        ["POST", "`/teams/chats/{id}/messages`", "`{text}`", "`TeamsMessage`. Graph chat: sent as the user via OBO. "
                                                             "Sense feed: routed to the agent; never posted to Teams."],
    ])
    st.h2("Backend-only endpoints (not called by the SPA)")
    endpoints([
        ["POST", "`/api/graph/notifications`", "Graph change notifications", "Anonymous. Echo `validationToken` as "
                                                                             "text/plain on creation; else 202 within 3 s."],
        ["POST", "`/api/graph/lifecycle`", "Graph lifecycle events", "Handles `reauthorizationRequired`, "
                                                                     "`subscriptionRemoved`, `missed`."],
        ["GET", "`/onboarding/consent-callback`", "`tenant, admin_consent, error?`", "Records directory consent; "
                                                                                    "redirects to Settings."],
        ["POST", "`/api/admin/tenants` ...", "tenant payload", "Internal admin API (Sense staff only)."],
        ["GET", "`/healthz`, `/readyz`", "-", "Liveness (process) / readiness (DB, Redis, Service Bus)."],
    ])
    st.h2("Recommended additions to the frontend contract")
    st.p("These are not in the current UI contract but will be needed soon. Add them to `api.contracts.ts` and "
         "the mock layer together with the backend:")
    st.b([
        "`GET /submissions/{id}/documents/{docId}/content` - streams the document (or 302 to a 5-minute read-only "
        "SAS URL) for an in-app PDF preview.",
        "`GET /search?q=` - global search for the top bar (submissions, brokers, emails).",
        "`POST /actions/{id}/retry` - re-run a `failed` action execution.",
        "`GET /actions/stream` - SSE for action status changes so Approvals updates when someone approves in another tab or on another device.",
    ])
    st.h2("Server-Sent Events protocol")
    st.p("The frontend helper `sseStream()` reads `data:` lines, splits frames on a blank line, parses each data "
         "payload as JSON and ignores comment lines. Follow this exact wire format:")
    st.code("""
HTTP/1.1 200 OK
Content-Type: text/event-stream
Cache-Control: no-cache
X-Accel-Buffering: no

id: 1
data: {"type":"step","step":{"id":"s1","tool":"search_submissions","label":"Searching","status":"running"}}

id: 2
data: {"type":"step","step":{"id":"s1","tool":"search_submissions","label":"Found 3 submissions","status":"done"}}

: ping

id: 3
data: {"type":"token","text":"Harbor Logistics is "}

id: 4
data: {"type":"citation","citation":{"label":"SOV_2026.xlsx","submissionId":"sub_01J...","doc":"doc_01J..."}}

id: 5
data: {"type":"citation","citation":{"label":"Harbor Logistics - About us","url":"https://www.example.com/about"}}

id: 6
data: {"type":"action","action":{"id":"act_01J...","kind":"quote","status":"pending", "...": "..."}}

id: 7
data: {"type":"done","messageId":"msg_01J..."}
""", "Agent stream example (each frame is one AgentStreamEvent)")
    st.code("""
# src/sense/core/sse.py
import asyncio, json
from fastapi.responses import StreamingResponse

def sse_response(gen):
    async def body():
        seq = 0
        queue: asyncio.Queue = asyncio.Queue()
        async def pump():
            async for event in gen:
                await queue.put(event)
            await queue.put(None)
        task = asyncio.create_task(pump())
        try:
            while True:
                try:
                    event = await asyncio.wait_for(queue.get(), timeout=15)
                except asyncio.TimeoutError:
                    yield ": ping\\n\\n"                       # heartbeat keeps proxies from closing
                    continue
                if event is None:
                    break
                seq += 1
                yield f"id: {seq}\\ndata: {json.dumps(event, separators=(',', ':'))}\\n\\n"
        finally:
            task.cancel()                                     # client disconnected -> stop LLM / work
    return StreamingResponse(body(), media_type="text/event-stream",
                             headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})
""", "FastAPI SSE helper with heartbeat and cancellation")
