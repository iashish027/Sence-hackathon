import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../environments/environment';

/**
 * Thin Microsoft Graph client for user-scoped (delegated) calls from the browser.
 *
 * ── Recommended production architecture ─────────────────────────────────────
 *  1. Ingestion (server-side, app permissions):
 *     POST /subscriptions  { changeType: 'created',
 *                            resource: "users/{submissionsMailbox}/mailFolders('inbox')/messages",
 *                            notificationUrl: 'https://<sense-api>/webhooks/graph' }
 *     -> webhook fires on new mail -> backend fetches message + attachments
 *     -> runs the extraction pipeline -> pushes PipelineEvents / Nudges to the UI (SSE).
 *  2. Teams: read and send the user's chats (/me/chats, /chats/{id}/messages) and show
 *     them inside Sense. No Teams bot; nudges and approvals are handled in the workspace.
 *  3. Browser (this client, delegated): optional direct calls such as "send from my
 *     mailbox" or "open this thread in Outlook". The authInterceptor adds the Graph token.
 * ─────────────────────────────────────────────────────────────────────────────
 */
@Injectable({ providedIn: 'root' })
export class GraphClient {
  private http = inject(HttpClient);
  private base = environment.microsoft.graphBaseUrl;

  /** GET /users/{mailbox}/mailFolders/inbox/messages */
  listInbox(mailbox = environment.microsoft.submissionsMailbox, top = 25): Observable<GraphMessage[]> {
    return this.http
      .get<{ value: GraphMessage[] }>(`${this.base}/users/${encodeURIComponent(mailbox)}/mailFolders/inbox/messages`, {
        params: {
          $top: top,
          $orderby: 'receivedDateTime desc',
          $select: 'id,conversationId,subject,bodyPreview,from,toRecipients,receivedDateTime,isRead,hasAttachments,importance,categories,webLink',
        },
      })
      .pipe(map((r) => r.value));
  }

  /** GET /users/{mailbox}/messages/{id}/attachments */
  listAttachments(messageId: string, mailbox = environment.microsoft.submissionsMailbox): Observable<GraphAttachment[]> {
    return this.http
      .get<{ value: GraphAttachment[] }>(`${this.base}/users/${encodeURIComponent(mailbox)}/messages/${messageId}/attachments`, {
        params: { $select: 'id,name,contentType,size' },
      })
      .pipe(map((r) => r.value));
  }

  /** POST /me/messages/{id}/reply  (keeps the broker thread intact) */
  reply(messageId: string, html: string): Observable<void> {
    return this.http.post<void>(`${this.base}/me/messages/${messageId}/reply`, { comment: html });
  }

  /** POST /me/sendMail */
  sendMail(to: string[], subject: string, html: string, cc: string[] = []): Observable<void> {
    return this.http.post<void>(`${this.base}/me/sendMail`, {
      message: {
        subject,
        body: { contentType: 'HTML', content: html },
        toRecipients: to.map((address) => ({ emailAddress: { address } })),
        ccRecipients: cc.map((address) => ({ emailAddress: { address } })),
      },
      saveToSentItems: true,
    });
  }

  /** GET /me/chats */
  listChats(): Observable<{ id: string; topic: string | null; chatType: string }[]> {
    return this.http.get<{ value: { id: string; topic: string | null; chatType: string }[] }>(`${this.base}/me/chats`).pipe(map((r) => r.value));
  }

  /** POST /chats/{id}/messages with an Adaptive Card attachment */
  sendAdaptiveCard(chatId: string, card: object): Observable<void> {
    const attachmentId = crypto.randomUUID();
    return this.http.post<void>(`${this.base}/chats/${chatId}/messages`, {
      body: { contentType: 'html', content: `<attachment id="${attachmentId}"></attachment>` },
      attachments: [{ id: attachmentId, contentType: 'application/vnd.microsoft.card.adaptive', content: JSON.stringify(card) }],
    });
  }
}

export interface GraphMessage {
  id: string;
  conversationId: string;
  subject: string;
  bodyPreview: string;
  from: { emailAddress: { name: string; address: string } };
  toRecipients: { emailAddress: { name: string; address: string } }[];
  receivedDateTime: string;
  isRead: boolean;
  hasAttachments: boolean;
  importance: 'low' | 'normal' | 'high';
  categories: string[];
  webLink: string;
}

export interface GraphAttachment {
  id: string;
  name: string;
  contentType: string;
  size: number;
}
