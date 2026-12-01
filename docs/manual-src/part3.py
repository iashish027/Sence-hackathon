def add(st):
    # ------------------------------------------------------------------ 7
    st.h1("Database design (PostgreSQL)",
          "PostgreSQL 16 (Azure Database for PostgreSQL Flexible Server, zone-redundant HA) is the system of "
          "record. The schema below covers every field the frontend needs, plus the operational tables the backend "
          "needs (pipeline runs, outbox, idempotency, audit, LLM usage). Enumerations use `text` + `CHECK` "
          "constraints instead of PostgreSQL enum types, because adding a value to a CHECK constraint is a simple "
          "migration.")
    st.h2("Entity overview")
    st.table([
        ["Group", "Tables"],
        ["Platform (no RLS)", "`tenants`, `tenant_directories`"],
        ["People", "`users`, `user_lobs`, `brokers`"],
        ["Mail intake", "`mailboxes`, `graph_subscriptions`, `mail_messages`, `mail_attachments`"],
        ["Submission core", "`submissions`, `submission_triage`, `submission_appetite`, `submission_risk_summary`, "
                            "`extracted_fields`, `missing_info`, `documents`, `document_chunks`, `locations`, "
                            "`loss_history`, `coverages`, `timeline_events`"],
        ["Pipeline", "`pipeline_runs`, `pipeline_stage_events`"],
        ["Tenant configuration", "`appetite_guidelines`, `triage_config`, `sla_policies`, `routing_rules`, "
                                 "`nudge_rules`, `integrations`, `required_fields`"],
        ["Agent and approvals", "`conversations`, `chat_messages`, `chat_attachments`, `agent_actions`, "
                                "`action_events`"],
        ["Nudges", "`nudges` (Teams chats are read live from Graph and not stored)"],
        ["Reliability and audit", "`outbox`, `idempotency_keys`, `audit_log`, `llm_usage`"],
    ], [1.5, 4.5])
    st.h2("Extensions and conventions")
    st.code("""
create extension if not exists pgcrypto;      -- gen_random_uuid()
create extension if not exists vector;        -- pgvector for document_chunks.embedding
create extension if not exists pg_trgm;       -- fuzzy search on insured / broker names

-- every tenant table has: tenant_id uuid not null references tenants(id)
-- ids: text primary keys with a type prefix + ULID, generated in the application (sub_01J..., act_01J...)
-- timestamps: timestamptz, UTC
""")
    st.h2("Platform tables")
    st.code("""
create table tenants (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,                    -- 'northbridge'; matches frontend environment.tenant.id
  name          text not null,                           -- 'Northbridge Specialty'
  region        text not null default 'eastus2',         -- data residency
  plan          text not null default 'standard',
  status        text not null default 'active' check (status in ('onboarding','active','suspended')),
  branding      jsonb not null default '{}',             -- logo url, primary colour
  settings      jsonb not null default '{}',             -- timezone, currency, business hours
  created_at    timestamptz not null default now()
);

create table tenant_directories (                         -- Entra tenant(s) that belong to a Sense tenant
  directory_id  uuid primary key,                         -- token 'tid'
  tenant_id     uuid not null references tenants(id),
  is_primary    boolean not null default true,
  consented_at  timestamptz
);
""")
    st.h2("People")
    st.code("""
create table users (
  id               uuid primary key default gen_random_uuid(),
  tenant_id        uuid not null references tenants(id),
  entra_oid        uuid not null,                          -- token 'oid'
  email            text not null,
  name             text not null,
  initials         text not null,
  title            text,
  authority_limit  numeric(16,2) not null default 0,       -- CurrentUser.authorityLimit
  roles            text[] not null default '{}',           -- cached from token, refreshed at sign-in
  status           text not null default 'active' check (status in ('active','disabled')),
  preferences      jsonb not null default '{}',            -- UI and notification preferences
  last_seen_at     timestamptz,
  unique (tenant_id, entra_oid)
);

create table user_lobs (
  tenant_id uuid not null references tenants(id),
  user_id   uuid not null references users(id) on delete cascade,
  lob       text not null check (lob in ('Commercial Property','General Liability','Workers Compensation',
                                         'Commercial Auto','Cyber','Inland Marine','Umbrella')),
  primary key (user_id, lob)
);

create table brokers (
  id         text primary key,                             -- brk_...
  tenant_id  uuid not null references tenants(id),
  name       text not null,
  agency     text not null,
  email      text not null,
  phone      text,
  tier       text not null default 'New' check (tier in ('Platinum','Gold','Silver','New')),
  hit_ratio  numeric(5,4) not null default 0,              -- recomputed nightly: bound / quoted
  unique (tenant_id, email)
);
""")
    st.h2("Mail intake")
    st.code("""
create table mailboxes (
  id             text primary key,                         -- mbx_...
  tenant_id      uuid not null references tenants(id),
  address        text not null,                            -- submissions@carrier.com
  graph_user_id  text not null,                            -- Graph id of the mailbox owner object
  purpose        text not null default 'submissions',
  status         text not null default 'active',
  delta_link     text,                                     -- last Graph delta token for catch-up
  unique (tenant_id, address)
);

create table graph_subscriptions (
  id                 text primary key,                     -- Graph subscription id
  tenant_id          uuid not null references tenants(id),
  mailbox_id         text not null references mailboxes(id),
  resource           text not null,                        -- users/{id}/mailFolders('Inbox')/messages
  client_state_hash  text not null,                        -- sha256 of the secret clientState
  expires_at         timestamptz not null,
  status             text not null default 'active' check (status in ('active','expired','removed'))
);

create table mail_messages (
  id                text primary key,                      -- mail_...  (MailMessage.id in the UI)
  tenant_id         uuid not null references tenants(id),
  mailbox_id        text not null references mailboxes(id),
  graph_message_id  text not null,                         -- request with Prefer: IdType="ImmutableId"
  internet_message_id text not null,                       -- RFC 5322 Message-ID, used for de-duplication
  conversation_id   text not null,
  from_name         text, from_address text not null,
  to_addresses      text[] not null default '{}',
  cc_addresses      text[] not null default '{}',
  subject           text not null default '',
  preview           text not null default '',
  body_html         text,                                  -- sanitised (no scripts, remote images proxied)
  received_at       timestamptz not null,
  is_read           boolean not null default false,
  importance        text not null default 'normal' check (importance in ('low','normal','high')),
  categories        text[] not null default '{}',
  has_attachments   boolean not null default false,
  raw_blob_path     text,                                  -- t-{tenant}/mail/{id}.eml
  pipeline_state    text not null default 'queued'
                    check (pipeline_state in ('queued','processing','completed','failed','not_submission')),
  classification    text check (classification in ('New Business','Renewal','Endorsement',
                                                   'Broker Follow-up','Other')),
  classification_confidence numeric(4,3),
  pipeline_error    text,
  submission_id     text,                                  -- fk added after submissions is created
  unique (tenant_id, internet_message_id)
);
create index on mail_messages (tenant_id, received_at desc);
create index on mail_messages (tenant_id, conversation_id);

create table mail_attachments (
  id                   text primary key,                   -- att_...
  tenant_id            uuid not null references tenants(id),
  message_id           text not null references mail_messages(id) on delete cascade,
  graph_attachment_id  text not null,
  name                 text not null,
  content_type         text not null,
  size_bytes           bigint not null,
  sha256               text not null,
  blob_path            text not null,
  detected_type        text                                -- 'SOV', 'Loss Run', 'ACORD 125', ...
);
""")
    st.h2("Submission core")
    st.code("""
create table submissions (
  id                 text primary key,                     -- sub_...
  tenant_id          uuid not null references tenants(id),
  reference          text not null,                        -- 'SUB-2026-01482', per-tenant sequence
  insured_name       text not null,
  lob                text not null,                        -- same CHECK list as user_lobs.lob
  status             text not null default 'processing'
                     check (status in ('new','processing','in_review','awaiting_info','referred',
                                       'quoted','bound','declined')),
  priority           text not null default 'medium' check (priority in ('high','medium','low')),
  is_renewal         boolean not null default false,
  prior_policy_number text,
  broker_id          text references brokers(id),
  underwriter_id     uuid references users(id),
  received_at        timestamptz not null,
  effective_date     date,
  sla_due_at         timestamptz,
  industry text, naics text, state char(2),
  annual_revenue     numeric(16,2), employees int, years_in_business int,
  tiv                numeric(16,2) not null default 0,
  locations_count    int not null default 0,
  requested_limit    text,
  target_premium     numeric(14,2), expiring_premium numeric(14,2), indicated_premium numeric(14,2),
  extraction_confidence numeric(4,3),
  source_email_id    text references mail_messages(id),
  tags               text[] not null default '{}',
  version            int not null default 1,               -- optimistic locking for PATCHes
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  search             tsvector generated always as (
                       to_tsvector('simple', coalesce(reference,'') || ' ' || coalesce(insured_name,''))) stored,
  unique (tenant_id, reference)
);
create index on submissions (tenant_id, status, sla_due_at);
create index on submissions (tenant_id, underwriter_id, status);
create index on submissions using gin (search);
create index on submissions using gin (insured_name gin_trgm_ops);
alter table mail_messages add foreign key (submission_id) references submissions(id);

create table submission_triage (                          -- Submission.triage
  submission_id  text primary key references submissions(id) on delete cascade,
  tenant_id      uuid not null references tenants(id),
  score          int not null check (score between 0 and 100),
  band           text not null check (band in ('hot','warm','cold')),
  factors        jsonb not null,                          -- [{label, impact, detail}]
  recommendation text not null,
  config_version int not null,                            -- which triage_config produced it
  computed_at    timestamptz not null default now()
);

create table submission_appetite (                        -- Submission.appetite
  submission_id  text primary key references submissions(id) on delete cascade,
  tenant_id      uuid not null references tenants(id),
  fit            text not null check (fit in ('in','borderline','out')),
  score          int not null,
  rules          jsonb not null,                          -- [{id, rule, result, detail, guidelineRef}]
  summary        text not null,
  computed_at    timestamptz not null default now()
);

create table submission_risk_summary (                    -- Submission.riskSummary
  submission_id  text primary key references submissions(id) on delete cascade,
  tenant_id      uuid not null references tenants(id),
  headline       text not null,
  narrative      text not null,
  strengths      text[] not null default '{}',
  concerns       text[] not null default '{}',
  cat_exposure   jsonb not null default '[]',             -- [{peril, level}]
  model          text not null,
  generated_at   timestamptz not null default now()
);
""")
    st.code("""
create table documents (                                  -- Submission.documents
  id               text primary key,                      -- doc_...
  tenant_id        uuid not null references tenants(id),
  submission_id    text not null references submissions(id) on delete cascade,
  attachment_id    text references mail_attachments(id),
  name             text not null,
  doc_type         text not null,                         -- 'ACORD 125','ACORD 140','SOV','Loss Run',...
  pages            int not null default 1,
  size_bytes       bigint not null,
  blob_path        text not null,
  parsed_blob_path text,                                  -- normalised JSON / text per page
  confidence       numeric(4,3),
  extracted_fields int not null default 0,
  received_at      timestamptz not null
);

create table extracted_fields (                           -- Submission.extraction.fields
  id                 text primary key,
  tenant_id          uuid not null references tenants(id),
  submission_id      text not null references submissions(id) on delete cascade,
  key                text not null,                       -- 'insured.fein', 'exposure.tiv', ...
  label              text not null,
  grp                text not null check (grp in ('Insured','Coverage','Exposure','Broker','Financials')),
  value              text not null,
  normalized         jsonb,                               -- typed value: number, date, address parts
  confidence         numeric(4,3) not null,
  source_document_id text references documents(id),
  page               int,
  edited             boolean not null default false,
  original_value     text,                                -- value before the underwriter's correction
  edited_by          uuid references users(id),
  edited_at          timestamptz,
  unique (submission_id, key)
);

create table missing_info (                               -- Submission.missingInfo
  id             text primary key,
  tenant_id      uuid not null references tenants(id),
  submission_id  text not null references submissions(id) on delete cascade,
  field          text not null,
  importance     text not null check (importance in ('required','recommended')),
  reason         text not null,
  requested_at   timestamptz,
  resolved       boolean not null default false,
  resolved_at    timestamptz,
  resolved_by    uuid references users(id)
);

create table locations (                                  -- Submission.locations
  id text primary key, tenant_id uuid not null references tenants(id),
  submission_id text not null references submissions(id) on delete cascade,
  address text not null, city text, state char(2), postal_code text, country char(2) default 'US',
  lat double precision, lon double precision,
  tiv numeric(16,2) not null default 0,
  occupancy text, construction text, year_built int, sprinklered boolean,
  flood_zone text, distance_to_coast_mi numeric(8,2),
  cat_scores jsonb not null default '{}'                  -- vendor scores by peril
);

create table loss_history (                               -- Submission.lossHistory
  id text primary key, tenant_id uuid not null references tenants(id),
  submission_id text not null references submissions(id) on delete cascade,
  year int not null, claims int not null, incurred numeric(14,2) not null, paid numeric(14,2) not null,
  largest_loss numeric(14,2) not null default 0, description text
);

create table coverages (                                  -- Submission.coverages
  id text primary key, tenant_id uuid not null references tenants(id),
  submission_id text not null references submissions(id) on delete cascade,
  name text not null, limit_text text not null, deductible_text text not null, sort int not null default 0
);

create table timeline_events (                            -- Submission.timeline
  id text primary key, tenant_id uuid not null references tenants(id),
  submission_id text not null references submissions(id) on delete cascade,
  at timestamptz not null default now(),
  channel text not null check (channel in ('outlook','teams','web','system')),
  actor text not null,
  text text not null,
  kind text not null check (kind in ('email','pipeline','status','note','agent','approval','nudge')),
  ref jsonb                                               -- {actionId}, {messageId}, ...
);
create index on timeline_events (submission_id, at desc);

create table document_chunks (                            -- retrieval for the agent
  id bigserial primary key, tenant_id uuid not null references tenants(id),
  submission_id text not null references submissions(id) on delete cascade,
  document_id text not null references documents(id) on delete cascade,
  page int, chunk_index int not null, content text not null,
  embedding vector(1024)                                  -- dimension of the chosen embedding model
);
create index on document_chunks using hnsw (embedding vector_cosine_ops);
""")
    st.h2("Pipeline")
    st.code("""
create table pipeline_runs (
  id            text primary key,                         -- run_...  (returned by POST /pipeline/runs)
  tenant_id     uuid not null references tenants(id),
  message_id    text not null references mail_messages(id),
  submission_id text references submissions(id),
  trigger       text not null check (trigger in ('webhook','delta','manual','retry')),
  state         text not null default 'queued' check (state in ('queued','running','completed','failed','skipped')),
  current_stage text,
  attempt       int not null default 1,
  error         text,
  started_at    timestamptz, finished_at timestamptz
);
create index on pipeline_runs (tenant_id, message_id);

create table pipeline_stage_events (                      -- persisted PipelineEvent stream (replay on reconnect)
  id        bigserial primary key,
  tenant_id uuid not null references tenants(id),
  run_id    text not null references pipeline_runs(id) on delete cascade,
  stage     text not null check (stage in ('received','classify','extract','enrich','appetite','triage','route')),
  status    text not null check (status in ('running','done','failed')),
  message   text not null,
  detail    jsonb,
  at        timestamptz not null default now()
);
""")
    st.h2("Tenant configuration")
    st.code("""
create table appetite_guidelines (                        -- AppetiteGuideline
  id          text primary key, tenant_id uuid not null references tenants(id),
  lob         text not null,
  rule        text not null,                              -- human text shown in Settings
  type        text not null check (type in ('hard','soft')),
  enabled     boolean not null default true,
  predicate   jsonb,                                      -- machine form (JSON Logic), see chapter 9
  version     int not null default 1,
  updated_by  uuid references users(id), updated_at timestamptz not null default now()
);

create table required_fields (                            -- drives missing-info detection per LOB
  tenant_id uuid not null references tenants(id), lob text not null, field_key text not null,
  importance text not null check (importance in ('required','recommended')), reason text not null,
  primary key (tenant_id, lob, field_key)
);

create table triage_config (
  tenant_id uuid primary key references tenants(id),
  version   int not null default 1,
  weights   jsonb not null,                               -- {"appetite":0.3,"brokerTier":0.15,...}
  bands     jsonb not null default '{"hot":75,"warm":50}'
);

create table sla_policies (
  id text primary key, tenant_id uuid not null references tenants(id),
  lob text, priority text, hours int not null,            -- business hours to first decision
  calendar jsonb not null default '{}'                    -- working days, hours, holidays, timezone
);

create table routing_rules (
  id text primary key, tenant_id uuid not null references tenants(id),
  sort int not null, enabled boolean not null default true,
  conditions jsonb not null,                              -- {"lob":["Cyber"],"state":["CA","NV"],"tivMax":5e7}
  assign_to_user uuid references users(id),
  assign_to_pool text[]                                   -- round-robin / least-loaded among these users
);

create table nudge_rules (                                -- NudgeRule
  id text primary key, tenant_id uuid not null references tenants(id),
  type text not null, name text not null, description text not null,
  enabled boolean not null default true,
  channels text[] not null default '{web}',              -- only 'web' is used today (kept for the UI contract)
  threshold text,                                         -- display text e.g. '4h before SLA'
  params jsonb not null default '{}'                      -- machine form e.g. {"hoursBefore":4}
                                                          -- optional {"severity":"warning"} override (chapter 14)
);

create table integrations (                               -- IntegrationStatus
  id text not null check (id in ('outlook','teams','policy_admin','rater','cat_model','data_enrichment')),
  tenant_id uuid not null references tenants(id),
  name text not null, description text not null,
  connected boolean not null default false,
  account text, scopes text[], health text not null default 'disconnected',
  last_sync_at timestamptz,
  config jsonb not null default '{}',
  secret_ref text,                                        -- Key Vault secret name, never the secret itself
  primary key (tenant_id, id)
);
""")
    st.h2("Agent, approvals, nudges and Teams")
    st.code("""
create table conversations (                              -- Conversation
  id text primary key, tenant_id uuid not null references tenants(id),
  user_id uuid not null references users(id),
  title text not null, submission_id text references submissions(id),
  channel text not null, created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(), deleted_at timestamptz
);

create table chat_messages (                              -- ChatMessage
  id text primary key, tenant_id uuid not null references tenants(id),
  conversation_id text not null references conversations(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null,                                  -- markdown shown in UI
  at timestamptz not null default now(),
  steps jsonb, action_ids text[],
  citations jsonb,                                        -- [{label, submissionId?, doc?, url?}]; url = web source
  attachment_ids text[] not null default '{}',            -- user messages: files attached to this message
  web_search boolean not null default false,              -- user messages: web search was on for this message
  llm_content jsonb,                                      -- raw Claude content blocks (tool_use/results) for replay
  usage jsonb                                             -- tokens, model, latency
);

create table chat_attachments (                           -- ChatAttachment (POST /agent/attachments)
  id text primary key, tenant_id uuid not null references tenants(id),
  user_id uuid not null references users(id),             -- only the uploader may use it
  conversation_id text references conversations(id) on delete cascade,  -- set when first sent
  name text not null, content_type text not null, size_bytes bigint not null,
  sha256 text not null, blob_path text not null,
  scan_status text not null default 'pending' check (scan_status in ('pending','clean','infected','failed')),
  text_extract_path text,                                 -- parsed text for Word/Excel/CSV/email files
  anthropic_file_id text,                                 -- Files API id, reused on later turns (optional)
  created_at timestamptz not null default now(), linked_at timestamptz
);
create index on chat_attachments (tenant_id, user_id, created_at desc);

create table agent_actions (                              -- AgentAction
  id text primary key, tenant_id uuid not null references tenants(id),
  kind text not null check (kind in ('quote','referral_note','decline_letter','broker_email',
                                     'info_request','status_update')),
  title text not null,
  submission_id text not null references submissions(id),
  origin text not null check (origin in ('outlook','teams','web','system')),
  status text not null default 'pending' check (status in ('pending','approved','rejected','sent','failed')),
  effect text not null,                                   -- 'Email broker and set status to Declined'
  draft jsonb not null,                                   -- {to,cc,subject,body,attachments,fields}
  reasoning jsonb not null default '[]',
  confidence numeric(4,3) not null,
  requested_by uuid references users(id),
  conversation_id text references conversations(id),
  decided_at timestamptz, decided_by uuid references users(id), reject_reason text,
  execution_result jsonb,                                 -- graph message id, quote id, error
  version int not null default 1,
  created_at timestamptz not null default now()
);
create index on agent_actions (tenant_id, status, created_at desc);

create table action_events (                              -- append-only audit of every decision
  id bigserial primary key, tenant_id uuid not null references tenants(id),
  action_id text not null references agent_actions(id),
  at timestamptz not null default now(),
  actor uuid, actor_channel text,
  event text not null check (event in ('created','edited','approved','rejected','executing','sent','failed')),
  draft_sha256 text not null,                             -- proves exactly which draft was approved
  detail jsonb
);

create table nudges (                                     -- Nudge
  id text primary key, tenant_id uuid not null references tenants(id),
  user_id uuid not null references users(id),
  type text not null, severity text not null check (severity in ('critical','warning','info','success')),
  title text not null, body text not null,
  at timestamptz not null default now(),
  read boolean not null default false,
  submission_id text references submissions(id),
  suggested_action jsonb,
  delivered_via text[] not null default '{web}',          -- always {web} today (no Teams/Outlook delivery)
  dedupe_key text not null,                               -- e.g. 'sla_risk:sub_123:2026-11-28'
  unique (tenant_id, user_id, dedupe_key)
);
create index on nudges (tenant_id, user_id, read, at desc);

""")
    st.h2("Reliability, audit and cost tables")
    st.code("""
create table outbox (                                     -- transactional outbox (chapter 13)
  id bigserial primary key, tenant_id uuid not null,
  topic text not null, payload jsonb not null,
  created_at timestamptz not null default now(), published_at timestamptz
);
create index on outbox (published_at) where published_at is null;

create table idempotency_keys (
  tenant_id uuid not null, key text not null, request_hash text not null,
  status_code int, response jsonb, created_at timestamptz not null default now(),
  primary key (tenant_id, key)
);

create table audit_log (
  id bigserial primary key, tenant_id uuid not null, at timestamptz not null default now(),
  actor_user_id uuid, actor_type text not null,            -- user | agent | system
  action text not null, entity text not null, entity_id text, ip inet, detail jsonb
);

create table llm_usage (
  id bigserial primary key, tenant_id uuid not null, at timestamptz not null default now(),
  feature text not null,                                  -- classify | extract | risk_summary | agent | draft
  model text not null, input_tokens int, output_tokens int,
  cache_read_tokens int, cache_write_tokens int, request_id text, submission_id text
);
""")
    st.h2("Row-Level Security")
    st.code("""
-- application role: no superuser, no BYPASSRLS
create role sense_app login;

do $$
declare t text;
begin
  for t in select unnest(array[
    'users','user_lobs','brokers','mailboxes','graph_subscriptions','mail_messages','mail_attachments',
    'submissions','submission_triage','submission_appetite','submission_risk_summary','documents',
    'extracted_fields','missing_info','locations','loss_history','coverages','timeline_events',
    'document_chunks','pipeline_runs','pipeline_stage_events','appetite_guidelines','required_fields',
    'triage_config','sla_policies','routing_rules','nudge_rules','integrations','conversations',
    'chat_messages','chat_attachments','agent_actions','action_events','nudges',
    'outbox','idempotency_keys','audit_log','llm_usage'])
  loop
    execute format('alter table %I enable row level security', t);
    execute format('alter table %I force row level security', t);
    execute format($p$create policy tenant_isolation on %I
                      using (tenant_id = current_setting('app.tenant_id', true)::uuid)
                      with check (tenant_id = current_setting('app.tenant_id', true)::uuid)$p$, t);
    execute format('grant select, insert, update, delete on %I to sense_app', t);
  end loop;
end $$;

-- conversations are private to their owner as well
create policy owner_only on conversations as restrictive
  using (user_id = current_setting('app.user_id', true)::uuid);
""", "Enable RLS on every tenant table")
    st.note("`current_setting('app.tenant_id', true)` returns NULL when the setting is missing, so a forgotten "
            "`SET LOCAL` returns **zero rows** instead of leaking data. Add an integration test that runs every "
            "repository method without the setting and asserts empty results.", "ok")
    st.h2("Assembling the Submission response")
    st.p("`GET /submissions/{id}` returns one nested `Submission` object. Load it with one query for the "
         "submission row (joined with broker, underwriter, triage, appetite, risk summary) plus one query per "
         "child collection (fields, missing info, documents, locations, losses, coverages, last 200 timeline "
         "events). With `selectinload` in SQLAlchemy that is 8 round trips and well under 50 ms. Cache nothing at "
         "this level; submissions change often.")
    st.table([
        ["Submission field (UI)", "Source"],
        ["`broker {name, agency, email, phone, tier, hitRatio}`", "`brokers` via `submissions.broker_id`"],
        ["`underwriter {id, name, initials, email, title}`", "`users` via `submissions.underwriter_id`"],
        ["`triage`, `appetite`, `riskSummary`", "`submission_triage`, `submission_appetite`, `submission_risk_summary`"],
        ["`extraction {overallConfidence, fields[]}`", "`submissions.extraction_confidence` + `extracted_fields`"],
        ["`missingInfo[]`, `documents[]`, `locations[]`, `lossHistory[]`, `coverages[]`, `timeline[]`",
         "child tables ordered by sort / date"],
        ["`sourceEmailId`", "`submissions.source_email_id`"],
        ["List view `triageScore`, `triageBand`, `appetiteFit`, `missingCount`",
         "joins + `count(*) filter (where not resolved)` from `missing_info`"],
    ], [2.8, 3.2])
    st.h2("Dashboard queries")
    st.p("`DashboardSummary` is computed per user and range. Use a materialized view refreshed every 5 minutes "
         "(`refresh materialized view concurrently`) for weekly volume and LOB aggregates, and live queries for "
         "small counts like `slaAtRisk`. Example:")
    st.code("""
-- statusCounts + slaAtRisk for the caller's book (RLS already restricts tenant)
select status, count(*) from submissions
 where underwriter_id = :me and received_at >= now() - :range::interval group by status;

select count(*) from submissions
 where underwriter_id = :me and status in ('new','in_review','awaiting_info','referred')
   and sla_due_at between now() and now() + interval '8 hours';

-- weeklyVolume: received vs quoted per ISO week
select to_char(date_trunc('week', received_at), 'Mon DD') as label,
       count(*) as received,
       count(*) filter (where status in ('quoted','bound')) as quoted
  from submissions where received_at >= now() - interval '8 weeks'
 group by 1, date_trunc('week', received_at) order by date_trunc('week', received_at);
""")
    st.h2("Redis and Blob Storage layout")
    st.table([
        ["Key / path", "Purpose", "TTL"],
        ["`sse:pipeline:{runId}`", "Pub/sub channel for PipelineEvent", "-"],
        ["`sse:nudges:{tenantId}:{userId}`", "Pub/sub channel for Nudge", "-"],
        ["`sse:actions:{tenantId}`", "Action status changes (to refresh open approval views)", "-"],
        ["`lock:subscription-renewal`, `lock:nudge-engine`", "Distributed locks for schedulers", "lease 5 min"],
        ["`cache:tenant-dir:{tid}`", "Directory -> tenant lookup", "10 min"],
        ["`ratelimit:graph:{mailbox}`", "Client-side throttle for Graph mailbox concurrency", "sliding"],
        ["`t-{tenantId}/mail/{mailId}.eml`", "Raw MIME of every ingested email (immutable)", "retention policy"],
        ["`t-{tenantId}/docs/{submissionId}/{docId}/original.{ext}`", "Attachment as received", "retention policy"],
        ["`t-{tenantId}/docs/{submissionId}/{docId}/parsed.json`", "Per-page text, tables, form fields", "same"],
        ["`t-{tenantId}/generated/{actionId}/...`", "Generated quote letters, decline letters (PDF)", "same"],
        ["`t-{tenantId}/chat/{userId}/{attachmentId}/original.{ext}`", "File attached in Ask Sense", "with conversation"],
        ["`cache:teams:{tenantId}:{userId}:chats`", "Short cache of the user's Graph chat list (Teams view)", "60 s"],
    ], [2.6, 2.6, 0.8])
