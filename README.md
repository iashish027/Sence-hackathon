# Sense: AI workbench for underwriters

Multi-tenant product UI (Angular 17, standalone components + signals) for commercial underwriters.
It runs fully on **dummy data**, and every screen sits behind typed API contracts, so moving to the real backend
means changing **one flag**. Components do not change.

```bash
npm install
npm start            # http://localhost:4300  (mock data, no backend needed)
npm run build        # production build -> uses the real HTTP APIs (environment.production.ts)
```

## What's inside

| Route | Screen | Highlights |
|---|---|---|
| `/` | Product home page | Marketing landing page (hero product mock, platform, how it works, Outlook/Teams, agents, security) |
| `/app/dashboard` | Dashboard | Sense briefing, KPIs, priority queue, nudges, volume, funnel, appetite/triage mix, approvals |
| `/app/inbox` | Outlook inbox | Shared mailbox via Graph, **Run Sense pipeline** (received → classify → extract → enrich → appetite → triage → route), Outlook add-in pane with extracted result and agent actions |
| `/app/submissions` | Submissions | Filter, search, sort, CSV export |
| `/app/submissions/:id` | Submission workbench | Risk summary, appetite rules, triage factors, missing info, extracted fields (editable, with confidence and source), documents, SOV, loss runs, activity, agent actions |
| `/app/sense` | Ask Sense | Claude-style agent chat: streamed answers, visible tool steps, citations, inline approval cards |
| `/app/approvals` | Approvals (human in the loop) | Quotes, referral notes, decline letters, info requests and broker emails: review, edit, approve & send, or reject |
| `/app/nudges` | Nudge center | SLA breaches, pending referrals, broker follow-ups, renewals, status changes; per-rule delivery channels |
| `/app/teams` | Teams | The user's Teams chats inside Sense, next to nudges, approval cards and Q&A |
| `/app/settings` | Settings | Integrations (Outlook, Teams, rater, CAT, PAS), appetite guidelines, workspace |

`Ctrl/⌘ + K` opens the **Ask Sense** side panel from any screen. New nudges are "pushed" every ~75s in mock mode, so you can watch the toasts arrive.

## Architecture

```
src/app
├── core
│   ├── models/              Domain types: the UI ⇄ backend contract
│   ├── api/
│   │   ├── api.contracts.ts Abstract classes (= DI tokens) with the suggested REST endpoint on every method
│   │   ├── api.providers.ts THE switch: mock vs. http, per API
│   │   ├── mock/            In-memory implementations + MockDb (shared state, so side effects propagate)
│   │   └── http/            Real implementations (HttpClient + fetch-based SSE) + DTO mappers
│   ├── mock-data/           Dummy submissions, emails, nudges, drafts, Teams chats (dates relative to "now")
│   ├── integrations/graph/  Microsoft Graph client (mail, attachments, reply, sendMail, chats)
│   ├── auth/                AuthService (MSAL placeholder) + interceptor (bearer + X-Tenant-Id)
│   └── state/               App-wide signal stores: approvals, nudges (+ realtime stream), toasts, session, Ask Sense panel
├── layout/                  Shell: sidebar, top bar, notification bell, toasts, global Ask Sense drawer
├── shared/                  Pipes, label metadata, markdown renderer, SVG charts, badges, modal/drawer,
│                            chat (agent), action-review (HITL card), pipeline tracker
└── features/                landing, dashboard, inbox, submissions, agent, approvals, nudges, teams, settings
```

Components depend only on the **abstract API classes** (`SubmissionsApi`, `MailboxApi`, `NudgesApi`, `ActionsApi`,
`AgentApi`, `TeamsApi`, `DashboardApi`, `SettingsApi`). They never import mock data.

## Moving to the real backend

The full backend build guide (architecture, auth, gateway, DB schemas, endpoints, pipeline, Graph/Teams,
agent, approvals, nudges, deployment, phased plan) is in
[`docs/Sense_Backend_Implementation_Manual.pdf`](docs/Sense_Backend_Implementation_Manual.pdf).
Regenerate it with `python docs/manual-src/build.py docs/Sense_Backend_Implementation_Manual.pdf` (needs `reportlab`).

1. **Flip the flag** in `src/environments/environment.base.ts` (`useMockApi: false`) and set `apiBaseUrl`.
   Production builds already do this (`environment.production.ts`).
2. **Migrate one API at a time** if you like: in `core/api/api.providers.ts`, hard-code e.g.
   `{ provide: SubmissionsApi, useClass: HttpSubmissionsApi }` while the agent stays mocked.
3. **Implement the endpoints** listed in `core/api/api.contracts.ts`. If the backend's JSON differs from the
   domain models, adapt it in `core/api/http/mappers.ts`.
4. **Streaming** (agent replies, pipeline progress, nudges) uses Server-Sent Events. Each `data:` frame is one
   JSON event:
   - Agent: `POST /agent/conversations/{id}/messages` → `AgentStreamEvent` (`step` | `token` | `citation` | `action` | `done`).
     Files attached in chat are uploaded first with `POST /agent/attachments` (multipart, field `file`) and passed as
     `context.attachmentIds`; `context.webSearch: true` lets the agent search the web, returning web sources as citations with a `url`.
   - Pipeline: `POST /pipeline/runs` → `GET /pipeline/runs/{runId}/events` → `PipelineEvent`
   - Nudges: `GET /nudges/stream` → `Nudge`
5. **Auth**: replace the body of `core/auth/auth.service.ts` with `@azure/msal-browser`
   (`acquireTokenSilent`). The interceptor already attaches tokens to API and Graph calls.
6. Delete `core/api/mock` and `core/mock-data` once nothing references them.

## Microsoft 365 integration (recommended design)

- **Outlook intake (server side, app permissions):** create a Graph subscription on
  `users/{submissionsMailbox}/mailFolders('inbox')/messages` (`changeType: created`). The webhook fetches the
  message and attachments, runs the extraction pipeline, stores the submission and pushes `PipelineEvent`s and
  `Nudge`s to the UI over SSE.
- **Teams:** Sense reads and sends the user's Teams chats through Graph (`/me/chats`,
  `/chats/{id}/messages`) and shows them inside the workspace. There is no Teams bot: nudges and approvals
  live in Sense, and every approval goes through `POST /actions/{id}/approve` in one human-in-the-loop queue.
- **Browser (delegated):** `GraphClient` covers user-scoped calls such as replying in the broker's thread
  or sending from the underwriter's own mailbox.

Scopes: `Mail.Read`, `Mail.ReadWrite`, `Mail.Send`, `Chat.ReadWrite`, `ChannelMessage.Send`, `User.Read`.

## Human in the loop

Every agent output is an `AgentAction` (`pending` → `sent` / `rejected`) with the draft, the exact effect on
approval, the agent's reasoning and its confidence. Nothing is sent or committed until the underwriter approves.
In the UI this is `<sense-action-review>`, used in chat, Approvals, the submission page, the Outlook pane and Teams.

## Multi-tenant

Tenant id, name and branding come from `environment.tenant`. The interceptor sends `X-Tenant-Id` on every API call.
Appetite guidelines, nudge rules and integrations are per-tenant settings (Settings screen).
