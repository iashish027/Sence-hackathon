import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, from, map, switchMap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../auth/auth.service';
import {
  ActionKind,
  ActionStatus,
  AgentAction,
  AgentContext,
  ChatAttachment,
  AgentStreamEvent,
  AppetiteGuideline,
  Channel,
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
} from '../../models';
import {
  ActionsApi,
  AgentApi,
  DashboardApi,
  MailboxApi,
  NudgesApi,
  SettingsApi,
  SubmissionsApi,
  TeamsApi,
} from '../api.contracts';
import { mapSubmission, mapSubmissionListItem } from './mappers';
import { sseStream } from './sse';

/*
 * Real backend implementations. Endpoints follow the contracts in api.contracts.ts.
 * If the backend uses different shapes, adapt them in ./mappers.ts. Components stay unchanged.
 */

const API = environment.apiBaseUrl;

@Injectable()
export class HttpSubmissionsApi extends SubmissionsApi {
  private http = inject(HttpClient);

  list(q: SubmissionQuery): Observable<Paged<SubmissionListItem>> {
    let params = new HttpParams();
    if (q.search) params = params.set('search', q.search);
    if (q.status && q.status !== 'all') params = params.set('status', q.status);
    if (q.lob && q.lob !== 'all') params = params.set('lob', q.lob);
    if (q.appetite && q.appetite !== 'all') params = params.set('appetite', q.appetite);
    if (q.assignedToMe) params = params.set('mine', 'true');
    if (q.sort) params = params.set('sort', `${String(q.sort.field)}:${q.sort.dir}`);
    params = params.set('page', q.page ?? 1).set('pageSize', q.pageSize ?? 50);
    return this.http
      .get<Paged<unknown>>(`${API}/submissions`, { params })
      .pipe(map((r) => ({ ...r, items: r.items.map(mapSubmissionListItem) })));
  }
  get(id: string): Observable<Submission> {
    return this.http.get<unknown>(`${API}/submissions/${id}`).pipe(map(mapSubmission));
  }
  updateStatus(id: string, status: SubmissionStatus, note?: string): Observable<Submission> {
    return this.http.patch<unknown>(`${API}/submissions/${id}/status`, { status, note }).pipe(map(mapSubmission));
  }
  updateField(id: string, key: string, value: string): Observable<Submission> {
    return this.http.patch<unknown>(`${API}/submissions/${id}/fields/${key}`, { value }).pipe(map(mapSubmission));
  }
  resolveMissingInfo(id: string, missingId: string): Observable<Submission> {
    return this.http.post<unknown>(`${API}/submissions/${id}/missing-info/${missingId}/resolve`, {}).pipe(map(mapSubmission));
  }
  addNote(id: string, text: string): Observable<Submission> {
    return this.http.post<unknown>(`${API}/submissions/${id}/notes`, { text }).pipe(map(mapSubmission));
  }
}

@Injectable()
export class HttpMailboxApi extends MailboxApi {
  private http = inject(HttpClient);
  private auth = inject(AuthService);

  list(): Observable<MailMessage[]> {
    return this.http.get<MailMessage[]>(`${API}/mailbox/messages`);
  }
  get(id: string): Observable<MailMessage> {
    return this.http.get<MailMessage>(`${API}/mailbox/messages/${id}`);
  }
  markRead(id: string, isRead: boolean): Observable<void> {
    return this.http.patch<void>(`${API}/mailbox/messages/${id}`, { isRead });
  }
  process(messageId: string): Observable<PipelineEvent> {
    return this.http.post<{ runId: string }>(`${API}/pipeline/runs`, { messageId }).pipe(
      switchMap(({ runId }) =>
        from(this.auth.getApiToken()).pipe(
          switchMap((t) => sseStream<PipelineEvent>(`${API}/pipeline/runs/${runId}/events`, { headers: t ? { Authorization: `Bearer ${t}` } : {} })),
        ),
      ),
    );
  }
}

@Injectable()
export class HttpNudgesApi extends NudgesApi {
  private http = inject(HttpClient);
  private auth = inject(AuthService);

  list(): Observable<Nudge[]> {
    return this.http.get<Nudge[]>(`${API}/nudges`);
  }
  stream(): Observable<Nudge> {
    return from(this.auth.getApiToken()).pipe(
      switchMap((t) => sseStream<Nudge>(`${API}/nudges/stream`, { headers: t ? { Authorization: `Bearer ${t}` } : {} })),
    );
  }
  markRead(id: string): Observable<void> {
    return this.http.post<void>(`${API}/nudges/${id}/read`, {});
  }
  markAllRead(): Observable<void> {
    return this.http.post<void>(`${API}/nudges/read-all`, {});
  }
  rules(): Observable<NudgeRule[]> {
    return this.http.get<NudgeRule[]>(`${API}/nudges/rules`);
  }
  updateRule(rule: NudgeRule): Observable<NudgeRule> {
    return this.http.put<NudgeRule>(`${API}/nudges/rules/${rule.id}`, rule);
  }
}

@Injectable()
export class HttpActionsApi extends ActionsApi {
  private http = inject(HttpClient);

  list(status?: ActionStatus): Observable<AgentAction[]> {
    return this.http.get<AgentAction[]>(`${API}/actions`, { params: status ? { status } : {} });
  }
  get(id: string): Observable<AgentAction> {
    return this.http.get<AgentAction>(`${API}/actions/${id}`);
  }
  updateDraft(id: string, draft: AgentAction['draft']): Observable<AgentAction> {
    return this.http.patch<AgentAction>(`${API}/actions/${id}/draft`, draft);
  }
  approve(id: string): Observable<AgentAction> {
    return this.http.post<AgentAction>(`${API}/actions/${id}/approve`, {});
  }
  reject(id: string, reason?: string): Observable<AgentAction> {
    return this.http.post<AgentAction>(`${API}/actions/${id}/reject`, { reason });
  }
  request(kind: ActionKind, submissionId: string, origin: Channel): Observable<AgentAction> {
    return this.http.post<AgentAction>(`${API}/actions`, { kind, submissionId, origin });
  }
}

@Injectable()
export class HttpAgentApi extends AgentApi {
  private http = inject(HttpClient);
  private auth = inject(AuthService);

  conversations(): Observable<Conversation[]> {
    return this.http.get<Conversation[]>(`${API}/agent/conversations`);
  }
  conversation(id: string): Observable<Conversation> {
    return this.http.get<Conversation>(`${API}/agent/conversations/${id}`);
  }
  create(context: AgentContext, title?: string): Observable<Conversation> {
    return this.http.post<Conversation>(`${API}/agent/conversations`, { title, ...context });
  }
  remove(id: string): Observable<void> {
    return this.http.delete<void>(`${API}/agent/conversations/${id}`);
  }
  upload(file: File): Observable<ChatAttachment> {
    const form = new FormData();
    form.append('file', file, file.name);
    return this.http.post<ChatAttachment>(`${API}/agent/attachments`, form);
  }
  send(conversationId: string, text: string, context: AgentContext): Observable<AgentStreamEvent> {
    return from(this.auth.getApiToken()).pipe(
      switchMap((t) =>
        sseStream<AgentStreamEvent>(`${API}/agent/conversations/${conversationId}/messages`, {
          method: 'POST',
          body: { text, context },
          headers: t ? { Authorization: `Bearer ${t}` } : {},
        }),
      ),
    );
  }
}

@Injectable()
export class HttpTeamsApi extends TeamsApi {
  private http = inject(HttpClient);
  chats(): Observable<TeamsChat[]> {
    return this.http.get<TeamsChat[]>(`${API}/teams/chats`);
  }
  send(chatId: string, text: string): Observable<TeamsMessage> {
    return this.http.post<TeamsMessage>(`${API}/teams/chats/${chatId}/messages`, { text });
  }
}

@Injectable()
export class HttpDashboardApi extends DashboardApi {
  private http = inject(HttpClient);
  summary(range: '7d' | '30d' | '90d'): Observable<DashboardSummary> {
    return this.http.get<DashboardSummary>(`${API}/dashboard/summary`, { params: { range } });
  }
}

@Injectable()
export class HttpSettingsApi extends SettingsApi {
  private http = inject(HttpClient);
  currentUser(): Observable<CurrentUser> {
    return this.http.get<CurrentUser>(`${API}/me`);
  }
  integrations(): Observable<IntegrationStatus[]> {
    return this.http.get<IntegrationStatus[]>(`${API}/integrations`);
  }
  connect(id: IntegrationStatus['id']): Observable<IntegrationStatus> {
    return this.http.post<IntegrationStatus>(`${API}/integrations/${id}/connect`, {});
  }
  disconnect(id: IntegrationStatus['id']): Observable<IntegrationStatus> {
    return this.http.post<IntegrationStatus>(`${API}/integrations/${id}/disconnect`, {});
  }
  guidelines(): Observable<AppetiteGuideline[]> {
    return this.http.get<AppetiteGuideline[]>(`${API}/appetite/guidelines`);
  }
  updateGuideline(g: AppetiteGuideline): Observable<AppetiteGuideline> {
    return this.http.put<AppetiteGuideline>(`${API}/appetite/guidelines/${g.id}`, g);
  }
}
