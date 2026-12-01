def add(st):
    # ------------------------------------------------------------------ 17
    st.h1("Security, privacy and compliance",
          "Sense processes commercially sensitive submissions, loss histories and personal data of insured "
          "contacts. Carriers will run security reviews (SOC 2 Type II, ISO 27001 questionnaires, penetration "
          "test reports). Design for them from day one.")
    st.h2("Controls checklist")
    st.table([
        ["Area", "Control"],
        ["Network", "Front Door WAF (OWASP + bot rules); APIM in internal VNet; services, PostgreSQL, Redis, "
                    "Service Bus, Storage and Key Vault on private endpoints; no public IPs on data services."],
        ["Identity", "Entra ID only; MFA and Conditional Access enforced by the customer's tenant; managed "
                     "identities for services; no shared accounts; Sense staff access via PIM with approval."],
        ["Tenant isolation", "Token-derived tenant, RLS forced on all tables, per-tenant blob containers, "
                             "isolation tests in CI, optional dedicated DB for enterprise."],
        ["Encryption", "TLS 1.2+ everywhere; AES-256 at rest; customer-managed keys (Key Vault) for Storage and "
                       "PostgreSQL on enterprise plans."],
        ["Secrets", "Key Vault only; rotation every 90 days; certificates instead of client secrets for Entra apps."],
        ["App security", "Input validation (Pydantic), output encoding, HTML sanitisation of email bodies, "
                         "SSRF protection on any URL fetch, upload type/size checks and malware scanning "
                         "(Defender for Storage) on attachments."],
        ["LLM safety", "Prompt-injection defence: untrusted content isolated in tool results, no tool can send or "
                       "approve, outputs validated, actions always human-approved; refusal handling; "
                       "per-tenant rate and spend limits."],
        ["Data retention", "Per-tenant retention (for example 7 years for bound policies, 2 years for declined); "
                           "lifecycle rules on Storage; hard-delete job with audit; legal hold flag."],
        ["Privacy", "Data processing agreement per tenant; data residency by region (`tenants.region`); "
                    "sub-processor list (Microsoft, Anthropic or the chosen Claude platform, enrichment vendors)."],
        ["Logging", "No document contents or email bodies in logs; PII fields masked; audit log retained "
                    "per contract; logs exported to the customer's SIEM on request."],
        ["Vulnerability mgmt", "Dependabot/Renovate, container image scanning, SAST (Bandit, Semgrep), "
                               "annual third-party penetration test."],
    ], [1.3, 4.7])
    st.h2("LLM data handling")
    st.b([
        "Use the Claude API through an organisation account with the data-retention terms your customers need. "
        "For customers that require all processing inside their cloud agreement, Claude is also available through "
        "Microsoft Foundry (Azure), Amazon Bedrock and Google Vertex AI; keep the model client behind one "
        "`LlmClient` factory so the platform is configurable per tenant (feature availability differs by "
        "platform, so test each one you enable).",
        "Send the minimum data needed: the agent retrieves chunks, not whole document sets; risk summaries use "
        "normalised fields, not raw files.",
        "Never put secrets, tokens or other tenants' data in prompts. Tool handlers enforce tenant scope "
        "regardless of what the model asks for.",
        "Keep a record of model, prompt version and inputs (by reference) for every AI-generated artefact that "
        "influences a decision (explainability for regulators, for example NAIC model bulletin and EU AI Act "
        "obligations where they apply).",
    ])

    # ------------------------------------------------------------------ 18
    st.h1("Observability and operations")
    st.h2("Telemetry")
    st.b([
        "**OpenTelemetry** in every service (FastAPI, SQLAlchemy, httpx, Redis, Service Bus instrumentations) "
        "exporting to Azure Monitor / Application Insights. Propagate `traceparent` through Service Bus "
        "application properties so one trace spans webhook -> pipeline stages -> nudge -> SSE.",
        "**Standard attributes:** `tenant.id`, `user.id`, `submission.id`, `run.id`, `action.id`, `llm.model`, "
        "`llm.input_tokens`, `llm.output_tokens`.",
        "**Structured JSON logs** with the same ids; never log bodies.",
    ])
    st.h2("Key metrics and alerts")
    st.table([
        ["Metric", "Target / alert"],
        ["Email received -> submission routed (p95)", "< 3 minutes; alert > 10 minutes"],
        ["Pipeline failure rate per stage", "< 2%; alert > 5% over 15 minutes"],
        ["Graph subscription expiring < 24h without renewal", "alert immediately"],
        ["Dead-letter queue depth", "alert > 0"],
        ["Average extraction confidence per tenant", "dashboard; alert on 10-point drop week over week"],
        ["Field correction rate (edited fields / extracted)", "quality KPI; review prompts if rising"],
        ["Agent time to first token (p95)", "< 3 s"],
        ["Action execution failures", "alert > 0 for `sent` failures of decline/quote emails"],
        ["LLM spend per tenant per day", "alert at 80% of the tenant budget"],
        ["API 5xx rate / p95 latency", "< 0.5% / < 400 ms (non-streaming)"],
    ], [3.2, 2.8])
    st.h2("Runbooks to write")
    st.b([
        "Graph subscription lost or consent revoked for a tenant.",
        "Pipeline backlog (vendor outage, Claude rate limit): pause tenants, drain, replay DLQ.",
        "Action stuck in `approved` or `failed`: inspect `execution_result`, verify Sent Items, retry safely.",
        "Tenant data export and deletion requests.",
        "Rotating Entra certificates and Key Vault secrets without downtime.",
    ])

    # ------------------------------------------------------------------ 19
    st.h1("Infrastructure, deployment and CI/CD")
    st.h2("Azure resources per environment")
    st.table([
        ["Resource", "Dev", "Staging", "Production"],
        ["Container Apps environment (VNet)", "1, consumption", "1, workload profiles", "1-2 regions, workload profiles"],
        ["Apps: api, worker, scheduler jobs", "min 0-1 replicas", "min 1", "api min 3, worker KEDA 2-30"],
        ["API Management", "Developer", "Standard v2", "Premium v2 (or Standard v2 + Front Door)"],
        ["PostgreSQL Flexible Server", "Burstable B2s", "GP 4 vCore", "GP/MO 8+ vCore, zone-redundant HA, read replica"],
        ["Azure Cache for Redis", "Basic C0", "Standard C1", "Premium P1 (VNet, persistence)"],
        ["Service Bus", "Standard", "Standard", "Premium (VNet, larger messages)"],
        ["Storage (Blob)", "LRS", "ZRS", "GZRS + immutability for raw emails"],
        ["Key Vault, App Insights, Log Analytics", "yes", "yes", "yes"],
        ["Front Door + WAF", "optional", "Standard", "Premium (managed rules, Private Link to APIM)"],
    ], [2.3, 1.1, 1.2, 2.4])
    st.p("AKS is a valid alternative to Container Apps if the team already runs Kubernetes; the deployables and "
         "KEDA scaling rules are the same.")
    st.h2("Pipelines")
    st.steps([
        "**On pull request:** ruff, mypy, unit tests, integration tests with Testcontainers (PostgreSQL + "
        "pgvector, Redis, Azurite), contract tests against the frontend models, SAST, `alembic upgrade --sql` "
        "dry-run.",
        "**On merge to main:** build images (api, worker, scheduler), scan, push to Azure Container Registry "
        "with the git SHA tag, deploy to dev automatically.",
        "**Promote to staging:** run migrations (expand-only), deploy with a new revision, run smoke tests and the "
        "LLM evaluation suite, then shift traffic.",
        "**Promote to production:** manual approval; blue/green via Container Apps revisions (10% -> 50% -> "
        "100%); automatic rollback on error-rate alert.",
        "**APIM:** policies and OpenAPI definitions deployed from `apim/` via Bicep/APIOps in the same pipeline.",
        "**Database migrations** follow expand/contract: add columns and tables first, deploy code that writes "
        "both, backfill, then remove old columns in a later release.",
    ])
    st.h2("Frontend hosting")
    st.p("Build the Angular app with `npm run build` (production config already sets `useMockApi: false` and "
         "`apiBaseUrl: '/api/v1'`). Serve it from Azure Static Web Apps or Storage static website behind Front "
         "Door on `app.sense.ai`, with Front Door routing `/api/*` to APIM so the SPA and API share an origin "
         "(no CORS in production). A container with nginx, like the existing suw-web-ui Dockerfile, also works; "
         "add the SPA fallback (`try_files $uri /index.html`).")

    # ------------------------------------------------------------------ 20
    st.h1("Testing strategy")
    st.table([
        ["Layer", "What", "Tools"],
        ["Unit", "Domain logic: appetite predicates, triage scoring, SLA business-hours maths, state machines, "
                 "field merging and normalisation.", "pytest, hypothesis"],
        ["Integration", "Repositories with RLS, API routes with a real DB, outbox relay, SSE endpoints.",
         "pytest-asyncio, httpx AsyncClient, Testcontainers"],
        ["Tenant isolation", "Every route called as tenant A must never return tenant B data; repositories "
                             "without `app.tenant_id` return nothing.", "parametrised pytest suite"],
        ["Contract", "JSON responses validate against JSON Schemas generated from the frontend TypeScript models "
                     "(`ts-json-schema-generator`). Fails CI if backend drifts.", "jsonschema"],
        ["External APIs", "Graph (mail and Teams chats) and vendor APIs mocked at HTTP level; recorded fixtures "
                          "for notifications, attachments and web search results.", "respx, vcrpy"],
        ["Chat attachments", "Size and type limits, MIME sniffing, infected-file rejection, ownership checks "
                             "(another user's attachment id returns 400), orphan clean-up.", "pytest"],
        ["LLM evaluation", "Labelled set of 200+ real (anonymised) submissions per LOB: field-level precision/"
                           "recall for extraction, classification accuracy, risk summary faithfulness (grader "
                           "checks every claim against source), draft quality rubric. Run on every prompt or "
                           "model change; block regressions.", "pytest + eval harness, LLM-as-judge with rubric"],
        ["End to end", "Angular app with `useMockApi=false` against staging: inbox pipeline, approve from web, "
                       "Ask Sense with an attached PDF and with web search on, Teams view lists and sends a chat.",
         "Playwright"],
        ["Load", "500 emails burst per tenant, 2k concurrent SSE connections, agent concurrency.", "k6 / Locust"],
        ["Security", "OWASP ZAP baseline on staging, dependency and image scanning, yearly pen test.", "ZAP, Trivy"],
    ], [1.1, 3.6, 1.3])

    # ------------------------------------------------------------------ 21
    st.h1("Connecting the frontend",
          "The frontend was built for this moment. Follow these steps once the first backend endpoints exist.")
    st.steps([
        "Set `apiBaseUrl` in `src/environments/environment.base.ts` to the dev API (for example "
        "`https://dev-api.sense.ai/api/v1`) and keep `useMockApi: true` for now.",
        "Implement MSAL in `core/auth/auth.service.ts` (chapter 5) and set `microsoft.clientId`, `authority`, and "
        "the API scope.",
        "Migrate one API at a time in `core/api/api.providers.ts`, for example "
        "`{ provide: SubmissionsApi, useClass: HttpSubmissionsApi }` while the others stay mocked. Recommended "
        "order: Settings (/me) -> Submissions -> Dashboard -> Mailbox + pipeline -> Actions -> Nudges -> Agent "
        "-> Teams.",
        "If any backend JSON differs from the models, adapt it in `core/api/http/mappers.ts` (do not touch "
        "components).",
        "Add `X-Tenant-Id` (and keep `Authorization`) to the three SSE calls in `http-apis.ts`, because `fetch` "
        "bypasses the Angular interceptor. Add `Last-Event-ID` support to `sse.ts` for nudge reconnects "
        "(retry with backoff on network errors).",
        "Send an `Idempotency-Key` (crypto.randomUUID()) with approve requests in `HttpActionsApi.approve`.",
        "Handle `problem+json` errors globally (an interceptor that shows the `detail` in a toast and handles "
        "`consent_required` and `authority_exceeded` specially).",
        "Flip `useMockApi: false`, run the Playwright suite, then delete `core/api/mock` and `core/mock-data` "
        "from production builds.",
    ])
    st.note("The production configuration already uses `environment.production.ts` with `useMockApi: false` and "
            "`apiBaseUrl: '/api/v1'`, which works when Front Door serves the SPA and routes `/api/*` to APIM on "
            "the same origin.", "ok")

    # ------------------------------------------------------------------ 22
    st.h1("Step-by-step build plan",
          "A suggested sequence for a team of 4-6 engineers. Each phase ends with a demo against the real "
          "frontend. Durations are indicative.")
    plan = [
        ("Phase 0 - Foundations (2 weeks)",
         ["Repository, CI, Bicep/Terraform for dev (Container Apps, PostgreSQL, Redis, Service Bus, Storage, "
          "Key Vault, APIM, App Insights).",
          "FastAPI skeleton with settings, logging, OpenTelemetry, problem+json errors, health endpoints.",
          "Entra app registrations; JWT validation; tenant resolution; RLS session dependency; JIT user provisioning.",
          "Alembic baseline with platform, people and configuration tables; seed script for a demo tenant.",
          "**Exit:** frontend signs in with MSAL and `GET /me` returns the real user."]),
        ("Phase 1 - Submissions core (2-3 weeks)",
         ["Submission tables and repositories; `GET /submissions` with filters, search, sort, paging; "
          "`GET /submissions/{id}` assembling the full model.",
          "PATCH status (state machine), PATCH field, resolve missing info, notes, timeline.",
          "Dashboard summary queries and materialized view.",
          "Contract tests against the TypeScript models.",
          "**Exit:** Dashboard, Submissions list and Submission workbench run on real data loaded by a fixture."]),
        ("Phase 2 - Outlook intake and pipeline (4 weeks)",
         ["Graph app-only client, subscriptions, webhook, lifecycle, delta catch-up, renewal job.",
          "Mail tables, blob storage of MIME and attachments, mailbox endpoints for the Inbox screen.",
          "Pipeline runner, outbox relay, Service Bus, stage events, SSE run stream.",
          "Classify + extract (ACORD, SOV, loss runs, email) with Claude; merge/normalise; chunks + embeddings.",
          "Enrichment adapters (mock + one real geocoder), appetite predicates, triage scoring, missing info, "
          "risk summary, routing and SLA.",
          "Extraction evaluation set and baseline scores.",
          "**Exit:** an email sent to the dev mailbox appears in Sense as a triaged submission in under 3 minutes."]),
        ("Phase 3 - Approvals and actions (2-3 weeks)",
         ["Drafting service for all action kinds; `POST /actions`, list/get/patch/approve/reject.",
          "Authority checks, action_events audit, idempotency keys, executor with Graph send (shared mailbox and "
          "OBO), status side effects.",
          "**Exit:** decline letter drafted from the submission page, approved, received by a test broker mailbox "
          "in the same thread; status Declined; audit complete."]),
        ("Phase 4 - Sense agent (3 weeks)",
         ["Conversations and messages; streaming tool loop; tools; retrieval with citations; prepare_action.",
          "Chat attachments (upload, scan, parse, content blocks) and web search (tenant policy, url citations).",
          "Prompt caching, usage tracking, cancellation, refusal handling; agent evaluation set.",
          "**Exit:** Ask Sense answers portfolio and submission questions with citations and creates drafts "
          "that appear in Approvals."]),
        ("Phase 5 - Nudges and Teams view (2 weeks)",
         ["Nudge rules engine (scheduled + events), severity rules, dedupe, web SSE delivery.",
          "Teams view: delegated Graph chat list, messages and send; the Sense feed of nudges and approval cards.",
          "**Exit:** an SLA-risk nudge appears in the web app with the right severity; approving its card in the "
          "Teams view sends the email; the user's Teams chats are listed and a reply sent from Sense arrives in "
          "Teams."]),
        ("Phase 6 - Integrations and onboarding (2-3 weeks)",
         ["Rater and PAS adapters for the first design-partner carrier; renewal feed; CAT vendor adapter.",
          "Tenant onboarding flow (admin consent, mailbox restriction check, Teams chat consent, defaults).",
          "Settings endpoints: integrations connect/disconnect, guidelines with predicate authoring, nudge rules.",
          "**Exit:** a second tenant onboarded end to end without engineering help; isolation tests green."]),
        ("Phase 7 - Hardening and launch (2-3 weeks)",
         ["Load and failure testing, DR drill (restore PostgreSQL to point in time), runbooks, alerts.",
          "Security review, penetration test, data retention jobs, SOC 2 evidence collection.",
          "Production environment, blue/green release.",
          "**Exit:** go-live with the first carrier."]),
    ]
    for title, items in plan:
        st.h3(title)
        st.b(items)

    # ------------------------------------------------------------------ Appendices
    st.h1("Appendix A - Configuration reference")
    st.table([
        ["Variable", "Example", "Used by"],
        ["`SENSE_ENV`", "dev | staging | prod", "all"],
        ["`DATABASE_URL`", "postgresql+asyncpg://sense_app@pg-sense.postgres.database.azure.com/sense", "all"],
        ["`REDIS_URL`", "rediss://redis-sense.redis.cache.windows.net:6380", "api, worker, scheduler"],
        ["`SERVICEBUS_NAMESPACE`", "sb-sense-prod.servicebus.windows.net", "api, worker, scheduler, webhooks"],
        ["`BLOB_ACCOUNT_URL`", "https://stsenseprod.blob.core.windows.net", "api, worker"],
        ["`KEYVAULT_URL`", "https://kv-sense-prod.vault.azure.net", "all"],
        ["`AZURE_CLIENT_ID`", "managed identity client id", "all"],
        ["`ENTRA_API_CLIENT_ID`", "Sense API app id", "api, worker"],
        ["`ENTRA_API_CERT_NAME`", "Key Vault certificate name for Graph/OBO", "api, worker"],
        ["`GRAPH_NOTIFICATION_URL`", "https://api.sense.ai/api/graph/notifications", "scheduler"],
        ["`ANTHROPIC_API_KEY`", "from Key Vault, injected as secret", "api, worker"],
        ["`SENSE_MODEL_CLASSIFY` / `_EXTRACT` / `_SUMMARY` / `_AGENT`", "claude-opus-5-5", "worker, api"],
        ["`EMBEDDINGS_PROVIDER`, `EMBEDDINGS_MODEL`", "voyage / model name", "worker, api"],
        ["`AGENT_ATTACHMENT_MAX_MB`, `AGENT_ATTACHMENT_MAX_FILES`", "25, 10", "api"],
        ["`AGENT_WEB_SEARCH_DEFAULT_MAX_USES`", "5 (tenant setting can lower it)", "api"],
        ["`PIPELINE_TENANT_CONCURRENCY`", "5", "worker"],
        ["`NUDGE_SCHEDULE_CRON`", "*/5 * * * *", "scheduler"],
        ["`CORS_ORIGINS`", "https://app.sense.ai,http://localhost:4300", "api (dev only; APIM in prod)"],
        ["`APPLICATIONINSIGHTS_CONNECTION_STRING`", "InstrumentationKey=...", "all"],
    ], [2.4, 2.6, 1.0], font=7.6)

    st.h1("Appendix B - Queues, topics and domain events")
    st.table([
        ["Name", "Type", "Message", "Consumer"],
        ["`mail-received`", "queue (sessions)", "{tenantId, mailboxId, graphMessageId, trigger}", "pipeline-worker "
                                                                                                "(creates run, stage received)"],
        ["`pipeline-stages`", "queue (sessions)", "{tenantId, runId, stage, attempt}", "pipeline-worker"],
        ["`action-execute`", "queue (sessions)", "{tenantId, actionId}", "action-executor"],
        ["`domain-events`", "topic", "submission.created, submission.status_changed, submission.assigned, "
                                     "action.created, action.approved, action.sent, action.failed, "
                                     "missing_info.resolved, broker.replied", "nudge-engine, "
                                                                              "dashboard refresher, analytics"],
    ], [1.3, 1.1, 2.3, 1.3], font=7.8)
    st.code("""
{ "id": "evt_01JD...", "type": "submission.status_changed", "tenantId": "8f1c...",
  "occurredAt": "2026-11-28T10:42:11Z", "actor": {"type": "user", "id": "u_..."},
  "data": { "submissionId": "sub_01J...", "from": "in_review", "to": "declined", "actionId": "act_01J..." },
  "traceparent": "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01" }
""", "Domain event envelope")

    st.h1("Appendix C - State tables")
    st.h3("Submission status transitions")
    st.table([
        ["From", "Allowed to", "Typical trigger"],
        ["`processing`", "`new`, `declined`", "Pipeline route stage; auto-decline only if tenant enables it"],
        ["`new`", "`in_review`, `awaiting_info`, `referred`, `declined`", "Underwriter opens / acts"],
        ["`in_review`", "`awaiting_info`, `referred`, `quoted`, `declined`", "Approved actions or manual"],
        ["`awaiting_info`", "`in_review`, `declined`", "Broker reply detected (thread linking) or manual"],
        ["`referred`", "`in_review`, `quoted`, `declined`", "Referee decision"],
        ["`quoted`", "`bound`, `declined`, `in_review`", "PAS bind event, broker declines, re-quote"],
        ["`bound`", "-", "Terminal (endorsements create a new workflow)"],
        ["`declined`", "`in_review`", "Re-open with note (Manager+)"],
    ], [1.2, 2.6, 2.2])
    st.h3("Mail pipeline state")
    st.table([
        ["State", "Meaning"],
        ["`queued`", "Stored, run not started"],
        ["`processing`", "A pipeline run is active"],
        ["`completed`", "Submission created or updated; `submission_id` set"],
        ["`not_submission`", "Classified as Other (newsletter, auto-reply, internal)"],
        ["`failed`", "Run failed permanently; manual re-run available from the Inbox"],
    ], [1.5, 4.5])

    st.h1("Appendix D - Glossary")
    st.table([
        ["Term", "Meaning"],
        ["ACORD 125/126/140", "Standard commercial insurance application forms (general, GL, property)."],
        ["SOV", "Statement of values: list of locations with insured values and building characteristics."],
        ["Loss run", "Insurer report of historical claims for the insured."],
        ["TIV", "Total insured value across all locations."],
        ["Appetite", "The classes, sizes and risk features a carrier wants to write."],
        ["Triage", "Prioritising submissions by likelihood and value of binding."],
        ["Referral", "Sending a risk to a more senior underwriter when it exceeds authority or guidelines."],
        ["Authority limit", "Maximum premium/TIV an underwriter may quote or bind without referral."],
        ["MGA", "Managing general agent: underwrites on behalf of carriers."],
        ["PAS", "Policy administration system (quotes, binding, policies, renewals)."],
        ["HITL", "Human in the loop: a person approves before an AI-prepared action takes effect."],
        ["RLS", "PostgreSQL Row-Level Security."],
        ["OBO", "OAuth on-behalf-of flow: exchanging a user's API token for a downstream (Graph) token."],
        ["SSE", "Server-Sent Events: one-way HTTP streaming used for agent, pipeline and nudge updates."],
        ["Outbox", "Pattern that stores events in the same DB transaction as state changes, then publishes them."],
    ], [1.4, 4.6])
