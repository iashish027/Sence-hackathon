import { Injectable, inject } from '@angular/core';
import { Observable, defer } from 'rxjs';
import { ActionKind, ActionStatus, AgentAction, Channel, SubmissionStatus } from '../../models';
import { CURRENT_USER } from '../../mock-data/people.data';
import { uid } from '../../mock-data/time';
import { ActionsApi } from '../api.contracts';
import { buildActionDraft } from './draft-builder';
import { MockDb, respond } from './mock-db';

const STATUS_ON_APPROVE: Partial<Record<ActionKind, SubmissionStatus>> = {
  quote: 'quoted',
  decline_letter: 'declined',
  referral_note: 'referred',
  info_request: 'awaiting_info',
};

@Injectable()
export class MockActionsApi extends ActionsApi {
  private db = inject(MockDb);

  list(status?: ActionStatus): Observable<AgentAction[]> {
    return defer(() => {
      const items = status ? this.db.actions.filter((a) => a.status === status) : this.db.actions;
      return respond([...items].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)));
    });
  }

  get(id: string): Observable<AgentAction> {
    return defer(() => respond(this.find(id)));
  }

  updateDraft(id: string, draft: AgentAction['draft']): Observable<AgentAction> {
    return defer(() => {
      const a = this.find(id);
      a.draft = structuredClone(draft);
      return respond(a, 150);
    });
  }

  approve(id: string): Observable<AgentAction> {
    return defer(() => {
      const a = this.find(id);
      a.status = 'sent';
      a.decidedAt = new Date().toISOString();
      a.decidedBy = CURRENT_USER.name;

      const s = this.db.submissions.find((x) => x.id === a.submissionId);
      if (s) {
        const next = STATUS_ON_APPROVE[a.kind];
        if (next) s.status = next;
        if (a.kind === 'info_request') s.missingInfo.forEach((m) => (m.requestedAt ??= new Date().toISOString()));
        const premium = a.draft.fields?.find((f) => f.label === 'Premium')?.value;
        if (a.kind === 'quote' && premium) s.indicatedPremium = Number(premium.replace(/[^0-9]/g, ''));
        s.timeline.unshift({
          id: uid('t'), at: a.decidedAt, channel: a.origin, actor: CURRENT_USER.name, kind: 'approval',
          text: `Approved: ${a.title}. ${a.effect}`,
        });
      }
      this.db.nudges.unshift({
        id: uid('n'), type: 'status_change', severity: 'success', at: a.decidedAt, read: true,
        title: `Sent – ${a.title}`, body: a.effect, submissionId: a.submissionId, submissionRef: a.submissionRef,
        deliveredVia: ['web'],
      });
      return respond(a, 700);
    });
  }

  reject(id: string, reason?: string): Observable<AgentAction> {
    return defer(() => {
      const a = this.find(id);
      a.status = 'rejected';
      a.decidedAt = new Date().toISOString();
      a.decidedBy = CURRENT_USER.name;
      if (reason) a.reasoning = [...a.reasoning, `Rejected: ${reason}`];
      return respond(a, 250);
    });
  }

  request(kind: ActionKind, submissionId: string, origin: Channel): Observable<AgentAction> {
    return defer(() => {
      const action = buildActionDraft(kind, this.db.submission(submissionId), origin);
      this.db.actions.unshift(action);
      return respond(action, 1200);
    });
  }

  private find(id: string): AgentAction {
    const a = this.db.actions.find((x) => x.id === id);
    if (!a) throw new Error(`Action ${id} not found`);
    return a;
  }
}
