from reportlab.graphics.shapes import Drawing
from lib import CONTENT_W, PRIMARY, PRIMARY_DARK, MUTED, SOFT, LINE, OK, WARN, OK_BG, WARN_BG, box, arrow, text
from reportlab.lib import colors


def architecture_diagram():
    W, H = CONTENT_W, 352
    d = Drawing(W, H)
    white = colors.white
    # clients
    text(d, 0, H - 10, "CLIENTS", 7, True, PRIMARY)
    box(d, 0, H - 52, 88, 34, "Sense Web (SPA)", "Angular 17 + MSAL", fill=white)
    box(d, 0, H - 94, 88, 34, "Microsoft Teams", "Sense bot + cards", fill=white)
    box(d, 0, H - 136, 88, 34, "Outlook", "shared mailbox / add-in", fill=white)
    # edge
    text(d, 110, H - 10, "EDGE", 7, True, PRIMARY)
    box(d, 110, H - 80, 84, 46, "Azure Front Door", "WAF, TLS, CDN\nfor SPA assets", fill=white)
    box(d, 110, H - 140, 84, 46, "API Management", "validate-jwt, rate\nlimits, routing", fill=SOFT)
    arrow(d, 88, H - 35, 110, H - 55)
    arrow(d, 152, H - 80, 152, H - 94)
    # services
    text(d, 218, H - 10, "SENSE SERVICES (containers)", 7, True, PRIMARY)
    sx = 218
    svc = [("sense-api", "REST: submissions, actions,\nnudges, dashboard, settings"),
           ("sense-agent", "Ask Sense chat, tool loop,\nSSE token stream"),
           ("sense-bot", "Teams messaging endpoint,\nAdaptive Card actions"),
           ("sense-webhooks", "Graph change notifications,\nlifecycle events")]
    for i, (t, s) in enumerate(svc):
        box(d, sx, H - 52 - i * 42, 118, 34, t, s, fill=white)
        arrow(d, 194, H - 117, sx, H - 35 - i * 42)
    arrow(d, 88, H - 77, 110, H - 110, dash=[2, 2])
    # workers
    wx = 360
    text(d, wx, H - 10, "ASYNC WORKERS", 7, True, PRIMARY)
    box(d, wx, H - 52, 118, 34, "pipeline-worker", "classify, extract, enrich,\nappetite, triage, route", fill=white)
    box(d, wx, H - 94, 118, 34, "action-executor", "runs approved actions\n(send mail, quote, status)", fill=white)
    box(d, wx, H - 136, 118, 34, "nudge-engine", "scheduled rules + event\nrules, delivery fan-out", fill=white)
    box(d, wx, H - 178, 118, 34, "graph-sync", "subscription renewal,\ndelta catch-up", fill=white)
    # bus
    box(d, 218, H - 222, 260, 26, "Azure Service Bus  (queues / topics, DLQ)", fill=colors.HexColor("#eef7ff"),
        stroke=colors.HexColor("#3b82f6"))
    arrow(d, 277, H - 178, 277, H - 196, both=True)
    arrow(d, 419, H - 178, 419, H - 196, both=True)
    # data
    bw = (W - 3 * 10) / 4
    text(d, 0, H - 236, "DATA (private endpoints)", 7, True, PRIMARY)
    data = [("PostgreSQL 16", "OLTP + RLS + pgvector"), ("Redis", "pub/sub, cache, locks"),
            ("Blob Storage", "emails, documents"), ("Key Vault", "secrets, per-tenant keys")]
    for i, (t, s) in enumerate(data):
        box(d, i * (bw + 10), H - 276, bw, 32, t, s, fill=colors.HexColor("#f7f7f9"), stroke=MUTED)
    arrow(d, 348, H - 222, 348, H - 244, MUTED, both=True)
    text(d, 354, H - 236, "read / write", 6.3)
    # externals
    text(d, 0, H - 296, "EXTERNAL SERVICES (HTTPS from services and workers)", 7, True, PRIMARY)
    ext = [("Microsoft Graph", "mail, Teams, users"), ("Claude API", "classify, extract, agent"),
           ("Enrichment vendors", "geocode, CAT, firmographics"), ("Rater / PAS", "quote, bind, renewals")]
    for i, (t, s) in enumerate(ext):
        box(d, i * (bw + 10), H - 336, bw, 32, t, s, fill=colors.HexColor("#fffaf0"), stroke=WARN)
    text(d, 0, 4, "Solid arrows: synchronous HTTPS. Dashed: Teams -> bot traffic via Azure Bot Service. "
                  "All services publish events to Redis for SSE fan-out.", 6.5)
    return d


def pipeline_diagram():
    W, H = CONTENT_W, 150
    d = Drawing(W, H)
    stages = [("Received", "Graph webhook\n+ fetch MIME"), ("Classify", "submission?\nNB / renewal"),
              ("Extract", "ACORD, SOV,\nloss runs"), ("Enrich", "geocode, CAT,\nfirmographics"),
              ("Appetite", "rules engine\nhard / soft"), ("Triage", "score, band,\nmissing info"),
              ("Route", "assign UW,\nSLA, notify")]
    bw, gap = 62, (W - 7 * 62) / 6
    for i, (t, s) in enumerate(stages):
        x = i * (bw + gap)
        box(d, x, 80, bw, 42, t, s, fill=SOFT if i % 2 == 0 else colors.white)
        text(d, x + bw / 2, 128, f"stage {i + 1}", 6.3, False, MUTED, "middle")
        if i < 6:
            arrow(d, x + bw, 101, x + bw + gap, 101, PRIMARY)
    box(d, 0, 18, W, 32, "Each stage is an idempotent worker step",
        "emits PipelineEvent (running / done / failed) to Redis sse:pipeline:{runId}, persisted in pipeline_stage_events",
        fill=colors.HexColor("#f7f7f9"), stroke=MUTED, fs=7.4)
    for i in range(7):
        x = i * (bw + gap) + bw / 2
        arrow(d, x, 80, x, 48, LINE)
    return d


def auth_diagram():
    W, H = CONTENT_W, 215
    d = Drawing(W, H)
    cols = [("Browser (MSAL)", 40), ("Entra ID", 150), ("APIM", 255), ("sense-api", 355), ("Microsoft Graph", 455)]
    for name, x in cols:
        box(d, x - 42, H - 26, 84, 20, name, fill=SOFT)
        arrow(d, x, H - 26, x, 8, LINE)
    msgs = [
        (40, 150, "1. login + consent (auth code + PKCE)"),
        (150, 40, "2. access token aud=api://sense-api, tid, oid, roles"),
        (40, 255, "3. GET /api/v1/... Authorization: Bearer"),
        (255, 355, "4. validate-jwt OK -> forward (+X-Request-Id)"),
        (355, 150, "5. OBO: exchange user token for Graph token"),
        (150, 355, "6. Graph token (delegated Mail.Send)"),
        (355, 455, "7. POST /me/messages/{id}/reply"),
        (355, 40, "8. JSON / text/event-stream response"),
    ]
    y = H - 46
    for a, b, label in msgs:
        arrow(d, a, y, b, y, PRIMARY if a < b else MUTED)
        text(d, min(a, b) + 6, y + 4, label, 6.4, False, colors.HexColor("#1b1d2a"), bg=colors.white)
        y -= 22
    return d


def hitl_diagram():
    W, H = CONTENT_W, 150
    d = Drawing(W, H)
    box(d, 0, 70, 80, 34, "requested", "agent / user asks", fill=colors.white)
    box(d, 110, 70, 80, 34, "pending", "draft visible", fill=SOFT)
    box(d, 225, 112, 80, 30, "approved", "by underwriter", fill=OK_BG, stroke=OK)
    box(d, 225, 20, 80, 30, "rejected", "with reason", fill=colors.HexColor("#fdecec"),
        stroke=colors.HexColor("#d64545"))
    box(d, 345, 112, 80, 30, "sent", "effect committed", fill=OK_BG, stroke=OK)
    box(d, 345, 60, 80, 30, "failed", "retryable", fill=WARN_BG, stroke=WARN)
    red = colors.HexColor("#d64545")
    arrow(d, 80, 87, 110, 87, PRIMARY)
    text(d, 95, 91, "create", 6.4, anchor="middle")
    arrow(d, 190, 95, 225, 125, OK)
    text(d, 200, 116, "approve", 6.4, color=OK, anchor="end")
    arrow(d, 190, 80, 225, 38, red)
    text(d, 200, 52, "reject", 6.4, color=red, anchor="end")
    arrow(d, 305, 127, 345, 127, OK)
    text(d, 325, 131, "executed", 6.4, color=OK, anchor="middle")
    arrow(d, 305, 118, 345, 82, WARN)
    text(d, 330, 104, "error", 6.4, color=WARN)
    arrow(d, 400, 90, 400, 112, MUTED)
    text(d, 404, 98, "retry", 6.4)
    text(d, 40, 58, "PATCH /draft (edit) keeps it pending", 6.4)
    text(d, 0, 4, "Only the underwriter (web, Teams card or Outlook pane) can move an action out of 'pending'. "
                  "The LLM can only create drafts.", 6.5)
    return d


def add(st):
    # ------------------------------------------------------------------ 1
    st.h1("Introduction and scope",
          "This manual explains how to build the production backend for **Sense**, the multi-tenant AI workbench for "
          "commercial underwriters. The frontend already exists (Angular 17, `hackathon/Frontend`) and runs on dummy "
          "data behind typed API contracts. Everything in this document is designed so that the backend can be "
          "plugged in by flipping one flag in the frontend, without changing a single component.")
    st.h2("What the backend must deliver")
    st.table([
        ["Capability", "What it means in production", "Frontend screens that depend on it"],
        ["Outlook intake", "Every email that lands in a carrier's submissions mailbox is captured through Microsoft "
                           "Graph, stored, and pushed into the ingestion pipeline automatically.", "Inbox, Dashboard"],
        ["Ingestion pipeline", "Classify, extract (ACORD, SOV, loss runs, email body), enrich, check appetite, "
                               "score triage, detect missing information, route to an underwriter.",
         "Inbox pane, Submission workbench"],
        ["Submission workbench", "Read and edit the submission record: risk summary, appetite rules, triage factors, "
                                 "extracted fields with confidence and source, documents, locations, losses, timeline.",
         "Submissions list, Submission detail"],
        ["Sense agent", "Claude-powered chat that answers questions and prepares drafts, streaming its tool steps, "
                        "tokens and citations.", "Ask Sense page, Ctrl+K panel, Teams"],
        ["Human in the loop", "Every agent output is a pending action. Nothing is sent or committed until an "
                              "underwriter approves it in web, Teams or Outlook.", "Approvals, chat cards, Teams cards"],
        ["Proactive nudges", "Rules engine that detects SLA risk/breach, pending referrals, broker follow-ups, "
                             "renewals and status changes and pushes them to Teams, Outlook and the web app.",
         "Nudge center, bell, toasts"],
        ["Teams", "A Sense bot that delivers nudges and approval cards and answers questions.", "Teams preview"],
        ["Multi-tenant SaaS", "Many carriers and MGAs on one platform with strict data isolation and per-tenant "
                              "configuration (appetite, rules, SLA, branding, integrations).", "Settings"],
    ], [1.2, 3.2, 1.6])
    st.h2("How to read this manual")
    st.b([
        "**Chapters 2 to 8** are the foundation: architecture, stack, tenancy, authentication, gateway, database and "
        "the full API reference. Build these first.",
        "**Chapters 9 to 16** describe each product capability end to end: pipeline, Graph, Teams, agent, "
        "approvals, nudges, integrations and real-time delivery.",
        "**Chapters 17 to 22** cover security, operations, deployment, testing, wiring the frontend and a phased "
        "build plan with exit criteria.",
        "**Appendices** list environment variables, every endpoint, queue names, Redis keys and state tables.",
    ])
    st.h2("The contract is already written")
    st.p("The frontend defines the API contract in two places. Treat them as the specification for the backend:")
    st.table([
        ["File (frontend)", "What it defines"],
        ["`src/app/core/models/submission.model.ts`", "Submission, SubmissionListItem, SubmissionQuery, Paged, "
                                                     "triage, appetite, risk summary, extracted fields, missing info, "
                                                     "documents, locations, losses, coverages, timeline."],
        ["`src/app/core/models/platform.model.ts`", "MailMessage, PipelineEvent, Nudge, NudgeRule, AgentAction, "
                                                   "ChatMessage, Conversation, AgentStreamEvent, TeamsChat, "
                                                   "DashboardSummary, IntegrationStatus, AppetiteGuideline, CurrentUser."],
        ["`src/app/core/api/api.contracts.ts`", "Every endpoint (method + path + body) the UI calls."],
        ["`src/app/core/api/http/http-apis.ts`", "The real HTTP implementation that will call your backend."],
        ["`src/app/core/api/http/sse.ts`", "The Server-Sent Events client (POST + Authorization supported)."],
        ["`src/app/core/api/http/mappers.ts`", "Where to adapt backend JSON if it differs from the models."],
    ], [2.2, 3.8])
    st.note("Backend JSON must use the same camelCase field names and string enums as these TypeScript models "
            "(for example `status: 'awaiting_info'`, `appetite.fit: 'borderline'`, `triage.band: 'hot'`). If you "
            "prefer different names internally, convert at the API boundary (Pydantic aliases), not in the UI.")

    # ------------------------------------------------------------------ 2
    st.h1("Target architecture",
          "Sense is a cloud-native, event-driven system. Synchronous HTTPS handles user requests; a message bus "
          "decouples slow work (document extraction, LLM calls, email sending) so the UI stays fast and failures are "
          "retried safely. The reference deployment is on **Microsoft Azure**, because the product lives inside "
          "Microsoft 365 (Outlook, Teams, Entra ID) and the existing Sense client app already sits behind Azure API "
          "Management.")
    st.figure(architecture_diagram(), "Figure 2.1 - Sense production architecture (reference deployment on Azure)")
    st.h2("Components")
    st.table([
        ["Component", "Responsibility", "Scales on"],
        ["Azure Front Door + WAF", "Global entry point, TLS, OWASP rule set, bot protection, serves the SPA from "
                                   "Storage/CDN, forwards `/api/*` traffic to APIM.", "Managed"],
        ["Azure API Management", "API gateway: JWT validation, per-tenant rate limits, CORS, request size limits, "
                                 "routing to services, SSE pass-through, versioning, partner API products.", "Units"],
        ["sense-api", "Core REST API (FastAPI). Submissions, mailbox views, actions, nudges, dashboard, settings, "
                      "users. Owns all writes to the domain tables.", "CPU / RPS"],
        ["sense-agent", "Ask Sense. Runs the Claude tool loop and streams AgentStreamEvent over SSE. Stateless; "
                        "conversation state lives in PostgreSQL.", "Concurrent streams"],
        ["sense-bot", "Teams bot messaging endpoint (`/api/teams/messages`). Handles chat messages, Adaptive Card "
                      "`Action.Execute`, installs, and sends proactive messages.", "RPS"],
        ["sense-webhooks", "Receives Microsoft Graph change and lifecycle notifications, validates them and "
                           "enqueues work. Must answer within 3 seconds.", "RPS"],
        ["pipeline-worker", "Consumes `pipeline.*` queues and runs the 7 ingestion stages.", "Queue depth (KEDA)"],
        ["action-executor", "Executes approved actions exactly once (send email via Graph, create quote in rater, "
                            "update status, post to Teams).", "Queue depth"],
        ["nudge-engine", "Scheduled rule evaluation (every 5 min) plus event-driven rules; writes nudges and fans "
                         "out deliveries.", "Schedule"],
        ["graph-sync", "Renews Graph subscriptions, runs delta queries to catch missed notifications.", "Schedule"],
        ["PostgreSQL 16", "System of record. Row-Level Security per tenant. pgvector for document chunks.",
         "vCores / replicas"],
        ["Redis", "Pub/sub for SSE fan-out, caching, distributed locks, idempotency keys.", "Memory"],
        ["Service Bus", "Durable queues with retries, sessions and dead-letter queues.", "Messaging units"],
        ["Blob Storage", "Raw emails (.eml), attachments, OCR output, generated letters/quotes.", "Managed"],
        ["Key Vault", "Secrets, certificates, per-tenant integration credentials.", "Managed"],
    ], [1.4, 3.6, 1.0])
    st.h2("Start as a modular monolith")
    st.p("The boxes above are **deployables**, not separate codebases. Build one Python repository with clear "
         "internal modules (submissions, pipeline, agent, actions, nudges, graph, teams, tenancy) and ship it as a "
         "few container images that share the same code: `api` (sense-api + sense-agent + sense-webhooks routers), "
         "`bot`, `worker` (pipeline-worker + action-executor) and `scheduler` (nudge-engine + graph-sync). Split a "
         "module into its own service only when its scaling or release cadence really differs. This keeps the team "
         "fast while preserving the boundaries needed later.")
    st.h2("Key architectural decisions")
    st.table([
        ["Decision", "Choice", "Why"],
        ["Cloud", "Azure", "Same identity plane as Outlook/Teams (Entra ID), APIM already used by Sense, customers "
                           "are Microsoft 365 shops, Claude is also available inside Microsoft Foundry if a tenant "
                           "requires Azure-hosted inference."],
        ["Language", "Python 3.12 + FastAPI", "Best ecosystem for document AI (pypdf, openpyxl, pandas), the "
                                              "Anthropic SDK, MSAL and the Microsoft 365 Agents SDK; async I/O for SSE."],
        ["Database", "PostgreSQL 16", "Relational integrity for submissions, JSONB for flexible extraction "
                                      "payloads, Row-Level Security for tenant isolation, pgvector for retrieval."],
        ["Async work", "Service Bus + workers", "LLM and document work takes seconds to minutes; must be retried, "
                                                "throttled per tenant and observable."],
        ["Realtime", "SSE + Redis pub/sub", "The frontend already consumes SSE; works through APIM and proxies; "
                                            "one-way push is all the UI needs."],
        ["LLM", "Claude (Opus 5.5 default) via Messages API", "Strong document understanding (native PDF input), "
                                                              "structured outputs and tool use; model configurable per "
                                                              "pipeline stage."],
        ["Approvals", "Explicit state machine + outbox", "Guarantees nothing is sent before approval and nothing is "
                                                         "sent twice."],
    ], [1.1, 1.6, 3.3])

    # ------------------------------------------------------------------ 3
    st.h1("Technology stack and repository layout")
    st.h2("Stack")
    st.table([
        ["Concern", "Library / service", "Notes"],
        ["Web framework", "FastAPI, Uvicorn, Pydantic v2", "Pydantic models mirror the TypeScript models; "
                                                          "OpenAPI is generated automatically."],
        ["DB access", "SQLAlchemy 2 (async) + asyncpg, Alembic", "Alembic owns migrations; never edit the schema by hand."],
        ["Messaging", "azure-servicebus", "Use sessions (session id = tenant id) to keep per-tenant fairness."],
        ["Cache / pubsub", "redis-py (asyncio)", "Azure Cache for Redis, TLS, private endpoint."],
        ["Storage", "azure-storage-blob", "Managed identity auth; no account keys in config."],
        ["Identity", "PyJWT + JWKS, msal (Python)", "Token validation; client credentials and on-behalf-of flows."],
        ["Graph", "msgraph-sdk or plain httpx", "A thin typed client is often simpler; handle 429 and Retry-After."],
        ["Teams bot", "Microsoft 365 Agents SDK (Python)", "Successor to the Bot Framework SDK; Adaptive Cards."],
        ["LLM", "anthropic (official Python SDK)", "Async client, streaming, tool use, structured outputs."],
        ["Documents", "pypdf, pdfplumber, openpyxl, pandas, python-docx", "Deterministic parsing first, LLM second."],
        ["Embeddings", "Voyage AI (or Azure OpenAI embeddings) + pgvector", "For document retrieval by the agent."],
        ["Scheduling", "Container Apps Jobs (cron) or APScheduler + Redis lock", "Nudge rules, subscription renewal."],
        ["Observability", "OpenTelemetry SDK -> Azure Monitor / App Insights", "Traces, metrics, logs, LLM spans."],
        ["Testing", "pytest, pytest-asyncio, httpx, testcontainers, respx", "Real Postgres in tests via containers."],
        ["IaC / CI", "Bicep or Terraform, GitHub Actions / Azure DevOps", "One pipeline per deployable image."],
    ], [1.2, 2.2, 2.6])
    st.h2("Repository layout")
    st.code("""
sense-backend/
├── pyproject.toml                # uv / poetry, ruff, mypy, pytest config
├── alembic/                      # migrations (versions/*.py)
├── docker/                       # Dockerfile.api, Dockerfile.worker, Dockerfile.bot, Dockerfile.scheduler
├── infra/                        # bicep/ or terraform/ (APIM, ACA, PG, Redis, SB, KV, Storage)
├── apim/                         # API definitions + policies (XML) checked into git
├── src/sense/
│   ├── main_api.py               # FastAPI app: api + agent + webhooks routers
│   ├── main_bot.py               # Teams bot app
│   ├── main_worker.py            # Service Bus consumers (pipeline, actions)
│   ├── main_scheduler.py         # nudge engine + graph sync jobs
│   ├── core/                     # settings, logging, telemetry, errors, pagination, sse helpers
│   ├── auth/                     # jwt validation, principal, permissions, OBO token cache
│   ├── tenancy/                  # tenant resolution, RLS session setup, tenant config
│   ├── db/                       # engine, session, base models, repositories
│   ├── domain/                   # pure domain: enums, state machines, scoring, appetite rules
│   ├── submissions/              # router, schemas (Pydantic), service, repository
│   ├── mailbox/                  # mail views, pipeline run endpoints
│   ├── pipeline/                 # stages/: received.py classify.py extract.py enrich.py appetite.py
│   │                             #          triage.py route.py ; runner.py ; events.py
│   ├── extraction/               # document classifiers, parsers (acord, sov, loss_run), llm prompts
│   ├── agent/                    # router (SSE), loop.py, tools/, prompts/, context.py
│   ├── actions/                  # router, drafting (llm), executor/, state machine, outbox
│   ├── nudges/                   # router, rules/, engine.py, delivery/ (web, teams, outlook)
│   ├── graph/                    # client.py, subscriptions.py, webhooks router, delta sync
│   ├── teams/                    # bot handlers, cards/ (adaptive card templates), proactive.py
│   ├── integrations/             # adapters: rater/, pas/, cat/, geocode/, firmographics/
│   ├── dashboard/                # aggregate queries, materialized views refresh
│   └── settings_api/             # integrations, appetite guidelines, nudge rules, /me
└── tests/                        # unit/, integration/, contract/, evals/
""", "Recommended monorepo layout")
    st.h2("Coding conventions")
    st.b([
        "**Schemas mirror the frontend.** Each router returns Pydantic models whose JSON matches the TypeScript "
        "interfaces. Use `model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)` so Python "
        "code stays snake_case while JSON is camelCase.",
        "**Every DB session is tenant-scoped.** A request dependency opens the session and runs "
        "`SET LOCAL app.tenant_id = :tid` before any query (see chapter 4). No repository takes a tenant id "
        "parameter it could forget to filter on.",
        "**IDs:** use prefixed ULIDs as strings (`sub_01J...`, `act_01J...`, `nud_01J...`). They sort by time, are "
        "URL-safe and match the frontend's string ids.",
        "**Times:** store `timestamptz` in UTC; serialize ISO-8601 with `Z`. The UI formats relative times itself.",
        "**Money:** store as `numeric(14,2)` in the policy currency; send as JSON numbers (the UI expects numbers "
        "for `tiv`, `targetPremium`).",
        "**Errors:** return RFC 7807 `application/problem+json` with a stable `code` (see chapter 8).",
    ])

    # ------------------------------------------------------------------ 4
    st.h1("Multi-tenancy",
          "Sense is sold to many carriers and MGAs. A **tenant** is one customer organization. Isolation must hold "
          "at every layer: identity, API, database, storage, queues, LLM context and logs.")
    st.h2("Tenancy model")
    st.table([
        ["Layer", "Isolation mechanism"],
        ["Identity", "Each tenant maps to one (or more) Microsoft Entra directories. The token's `tid` claim "
                     "identifies the directory; the `tenant_directories` table maps it to the Sense tenant."],
        ["API", "Tenant comes from the validated token, never from user input. The frontend's `X-Tenant-Id` header "
                "is only a consistency check: reject with 403 if it disagrees with the token's tenant."],
        ["Database", "Shared database, shared schema, `tenant_id` on every row, PostgreSQL Row-Level Security "
                     "forced on all tenant tables. Optional dedicated database for enterprise tenants (same schema)."],
        ["Blob storage", "One container per tenant (`t-{tenantId}`), SAS tokens never leave the backend."],
        ["Queues", "Service Bus sessions keyed by tenant id so one tenant's burst cannot starve others."],
        ["LLM", "Prompts are built only from the current tenant's data; agent tools run under the caller's tenant "
                "session; no cross-tenant retrieval index (pgvector rows carry `tenant_id` and RLS)."],
        ["Config", "Appetite guidelines, nudge rules, SLA calendars, triage weights, routing rules, branding and "
                   "integration credentials are per tenant."],
        ["Observability", "`tenant_id` is a span/log attribute; logs never contain document contents."],
    ], [1.2, 4.8])
    st.h2("Tenant resolution (request pipeline)")
    st.steps([
        "APIM validates the JWT signature, audience and expiry (chapter 6).",
        "sense-api validates it again (defense in depth) and reads `tid` (directory), `oid` (user object id), "
        "`roles` and `scp`.",
        "Look up `tenant_directories` by `tid`. Unknown directory -> 403 `tenant_not_onboarded`.",
        "Look up or just-in-time provision the `users` row by (`tenant_id`, `oid`). Disabled user -> 403.",
        "If the `X-Tenant-Id` header is present and does not equal the tenant slug or id -> 403 `tenant_mismatch`.",
        "Open a DB transaction and execute `SET LOCAL app.tenant_id = '<uuid>'` and "
        "`SET LOCAL app.user_id = '<uuid>'`. RLS policies now filter every statement.",
    ])
    st.code("""
# src/sense/tenancy/deps.py
from fastapi import Depends, Header, HTTPException
from sqlalchemy import text
from sense.auth.jwt import Principal, get_principal
from sense.db.session import session_factory

async def tenant_session(principal: Principal = Depends(get_principal),
                         x_tenant_id: str | None = Header(default=None)):
    if x_tenant_id and x_tenant_id not in (principal.tenant_slug, str(principal.tenant_id)):
        raise HTTPException(403, detail="tenant_mismatch")
    async with session_factory() as session:
        async with session.begin():
            await session.execute(text("select set_config('app.tenant_id', :t, true)"),
                                  {"t": str(principal.tenant_id)})
            await session.execute(text("select set_config('app.user_id', :u, true)"),
                                  {"u": str(principal.user_id)})
            yield session          # commit on success, rollback on exception
""", "Tenant-scoped DB session dependency (FastAPI)")
    st.note("Background workers have no user token. They take the tenant id from the queue message (set by trusted "
            "code when the work was enqueued) and open the session the same way with `app.user_id` set to the "
            "system user `sense-agent` of that tenant.", "warn")
    st.h2("Tenant onboarding")
    st.steps([
        "Sales/ops creates the tenant via the internal admin API `POST /admin/tenants` (name, slug, region, plan).",
        "A tenant admin from the customer opens the Microsoft admin-consent URL for the Sense multi-tenant app: "
        "`https://login.microsoftonline.com/{customerTenantId}/adminconsent?client_id={senseApiClientId}&"
        "redirect_uri=https://app.sense.ai/onboarding/consent-callback`.",
        "The callback stores the customer's directory id in `tenant_directories` and marks the Outlook integration "
        "as consented.",
        "The customer's Exchange admin restricts the app to the submissions mailbox (RBAC for Applications / "
        "Application Access Policy, chapter 10).",
        "Sense creates the Graph subscription for the mailbox, installs the Teams app for the underwriter group, "
        "seeds default appetite guidelines, nudge rules, SLA calendar and triage weights for the tenant's lines of "
        "business.",
        "Users sign in; their `users` rows are provisioned just in time from token claims (name, email, app roles).",
    ])
