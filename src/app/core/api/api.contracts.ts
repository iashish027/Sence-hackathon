import { Observable } from 'rxjs';
import {
  ActionStatus,
  AgentAction,
  AgentContext,
  ChatAttachment,
  AgentStreamEvent,
  AppetiteGuideline,
  Conversation,
  CurrentUser,
  DashboardSummary,
  IntegrationStatus,
  MailMessage,
  Nudge,
  NudgeRule,
  Paged,
  PipelineEvent,
  Submission,
  SubmissionListItem,
  SubmissionQuery,
  SubmissionStatus,
  TeamsChat,
  TeamsMessage,
} from '../models';

/*
 * API contracts.
 *
 * Components and stores depend ONLY on these abstract classes (they double as DI tokens).
 * Two implementations exist for each:
 *   - core/api/mock/*  -> in-memory dummy data (default, environment.useMockApi = true)
 *   - core/api/http/*  -> real REST/SSE calls to the Sense backend
 * Wiring lives in core/api/api.providers.ts.
 *
 * The suggested REST endpoints are documented on each method.
 */

export abstract class SubmissionsApi {
  /** GET /submissions?search=&status=&lob=&appetite=&mine=&sort=&page=&pageSize= */
  abstract list(query: SubmissionQuery): Observable<Paged<SubmissionListItem>>;
  /** GET /submissions/{id} */
  abstract get(id: string): Observable<Submission>;
  /** PATCH /submissions/{id}/status  { status, note } */
  abstract updateStatus(id: string, status: SubmissionStatus, note?: string): Observable<Submission>;
  /** PATCH /submissions/{id}/fields/{key}  { value }  — underwriter correction of an extracted value */
  abstract updateField(id: string, key: string, value: string): Observable<Submission>;
  /** POST /submissions/{id}/missing-info/{missingId}/resolve */
  abstract resolveMissingInfo(id: string, missingId: string): Observable<Submission>;
  /** POST /submissions/{id}/notes  { text } */
  abstract addNote(id: string, text: string): Observable<Submission>;
}

export abstract class MailboxApi {
  /** GET /mailbox/messages?folder=inbox  (backend proxies Graph /users/{mailbox}/mailFolders/inbox/messages) */
  abstract list(): Observable<MailMessage[]>;
  /** GET /mailbox/messages/{id} */
  abstract get(id: string): Observable<MailMessage>;
  /** PATCH /mailbox/messages/{id}  { isRead } */
  abstract markRead(id: string, isRead: boolean): Observable<void>;
  /**
   * POST /pipeline/runs  { messageId }  then  GET /pipeline/runs/{runId}/events  (SSE)
   * In production the pipeline is triggered automatically by a Graph change-notification
   * webhook; this manual trigger is for re-runs and demos.
   */
  abstract process(messageId: string): Observable<PipelineEvent>;
}

export abstract class NudgesApi {
  /** GET /nudges */
  abstract list(): Observable<Nudge[]>;
  /** GET /nudges/stream  (SSE / SignalR) — server pushes new nudges in real time */
  abstract stream(): Observable<Nudge>;
  /** POST /nudges/{id}/read */
  abstract markRead(id: string): Observable<void>;
  /** POST /nudges/read-all */
  abstract markAllRead(): Observable<void>;
  /** GET /nudges/rules */
  abstract rules(): Observable<NudgeRule[]>;
  /** PUT /nudges/rules/{id} */
  abstract updateRule(rule: NudgeRule): Observable<NudgeRule>;
}

export abstract class ActionsApi {
  /** GET /actions?status= */
  abstract list(status?: ActionStatus): Observable<AgentAction[]>;
  /** GET /actions/{id} */
  abstract get(id: string): Observable<AgentAction>;
  /** PATCH /actions/{id}/draft — underwriter edits the draft before approving */
  abstract updateDraft(id: string, draft: AgentAction['draft']): Observable<AgentAction>;
  /** POST /actions/{id}/approve — executes the side effect (send email / create quote / update status) */
  abstract approve(id: string): Observable<AgentAction>;
  /** POST /actions/{id}/reject  { reason } */
  abstract reject(id: string, reason?: string): Observable<AgentAction>;
  /** POST /actions  { kind, submissionId, origin } — ask the agent to prepare a draft directly */
  abstract request(kind: AgentAction['kind'], submissionId: string, origin: AgentContext['channel']): Observable<AgentAction>;
}

export abstract class AgentApi {
  /** GET /agent/conversations */
  abstract conversations(): Observable<Conversation[]>;
  /** GET /agent/conversations/{id} */
  abstract conversation(id: string): Observable<Conversation>;
  /** POST /agent/conversations  { title, submissionId, channel } */
  abstract create(context: AgentContext, title?: string): Observable<Conversation>;
  /** DELETE /agent/conversations/{id} */
  abstract remove(id: string): Observable<void>;
  /**
   * POST /agent/attachments  (multipart/form-data, field "file")  -> ChatAttachment
   * Files are uploaded as soon as they are attached; send() then passes their ids in context.attachmentIds.
   */
  abstract upload(file: File): Observable<ChatAttachment>;
  /**
   * POST /agent/conversations/{id}/messages  { text, context }  -> text/event-stream of AgentStreamEvent
   * context.webSearch lets the agent search the public web; web sources come back as citations with a url.
   * The stream completes after the `done` event.
   */
  abstract send(conversationId: string, text: string, context: AgentContext): Observable<AgentStreamEvent>;
}

export abstract class TeamsApi {
  /** GET /teams/chats  (backend proxies Graph /me/chats via OBO + adds the Sense feed of nudges and approval cards) */
  abstract chats(): Observable<TeamsChat[]>;
  /** POST /teams/chats/{id}/messages  { text } */
  abstract send(chatId: string, text: string): Observable<TeamsMessage>;
}

export abstract class DashboardApi {
  /** GET /dashboard/summary?range=30d */
  abstract summary(range: '7d' | '30d' | '90d'): Observable<DashboardSummary>;
}

export abstract class SettingsApi {
  /** GET /me */
  abstract currentUser(): Observable<CurrentUser>;
  /** GET /integrations */
  abstract integrations(): Observable<IntegrationStatus[]>;
  /** POST /integrations/{id}/connect  -> returns OAuth consent URL in real impl */
  abstract connect(id: IntegrationStatus['id']): Observable<IntegrationStatus>;
  /** POST /integrations/{id}/disconnect */
  abstract disconnect(id: IntegrationStatus['id']): Observable<IntegrationStatus>;
  /** GET /appetite/guidelines */
  abstract guidelines(): Observable<AppetiteGuideline[]>;
  /** PUT /appetite/guidelines/{id} */
  abstract updateGuideline(g: AppetiteGuideline): Observable<AppetiteGuideline>;
}
