import { Injectable } from '@angular/core';
import { MonoTypeOperatorFunction, Observable, delay, of } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  AgentAction,
  AppetiteGuideline,
  Conversation,
  IntegrationStatus,
  MailMessage,
  Nudge,
  NudgeRule,
  Submission,
  SubmissionListItem,
  TeamsChat,
} from '../../models';
import { AGENT_ACTIONS } from '../../mock-data/actions.data';
import { CONVERSATIONS } from '../../mock-data/conversations.data';
import { MAIL_MESSAGES } from '../../mock-data/mailbox.data';
import { NUDGES, NUDGE_RULES } from '../../mock-data/nudges.data';
import { APPETITE_GUIDELINES, INTEGRATIONS } from '../../mock-data/settings.data';
import { buildSubmission } from '../../mock-data/submission.factory';
import { SUBMISSION_SEEDS } from '../../mock-data/submissions.data';
import { TEAMS_CHATS } from '../../mock-data/teams.data';

const clone = <T>(v: T): T => structuredClone(v);

/**
 * Single in-memory database shared by all mock API implementations so that
 * side effects propagate (approving a decline updates the submission, running
 * the pipeline creates a submission, etc.). Delete this folder once the backend is live.
 */
@Injectable({ providedIn: 'root' })
export class MockDb {
  submissions: Submission[] = SUBMISSION_SEEDS.map(buildSubmission);
  mail: MailMessage[] = clone(MAIL_MESSAGES);
  nudges: Nudge[] = clone(NUDGES);
  nudgeRules: NudgeRule[] = clone(NUDGE_RULES);
  actions: AgentAction[] = clone(AGENT_ACTIONS);
  conversations: Conversation[] = clone(CONVERSATIONS);
  teams: TeamsChat[] = clone(TEAMS_CHATS);
  integrations: IntegrationStatus[] = clone(INTEGRATIONS);
  guidelines: AppetiteGuideline[] = clone(APPETITE_GUIDELINES);

  private static readonly KEY = 'sense.mockdb.v1';
  private static readonly TABLES = ['submissions', 'mail', 'nudges', 'nudgeRules', 'actions', 'conversations', 'teams', 'integrations', 'guidelines'] as const;

  constructor() {
    // Demo convenience: keep mock state across page refreshes for this browser tab.
    try {
      const raw = sessionStorage.getItem(MockDb.KEY);
      if (raw) Object.assign(this, JSON.parse(raw));
    } catch {
      /* storage unavailable: start fresh */
    }
    window.addEventListener('beforeunload', () => this.persist());
  }

  private resetting = false;

  persist(): void {
    if (this.resetting) return;
    try {
      const snap = Object.fromEntries(MockDb.TABLES.map((t) => [t, this[t]]));
      sessionStorage.setItem(MockDb.KEY, JSON.stringify(snap));
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }

  /** Reset demo data (Settings › Workspace can call this). */
  reset(): void {
    this.resetting = true;
    try {
      sessionStorage.removeItem(MockDb.KEY);
    } catch {
      /* ignore */
    }
    window.location.reload();
  }

  submission(id: string): Submission {
    const s = this.submissions.find((x) => x.id === id);
    if (!s) throw new Error(`Submission ${id} not found`);
    return s;
  }

  findSubmissionByText(text: string): Submission | undefined {
    const t = text.toLowerCase();
    return this.submissions.find(
      (s) =>
        t.includes(s.reference.toLowerCase()) ||
        t.includes(s.insuredName.toLowerCase()) ||
        t.includes(s.insuredName.split(' ')[0].toLowerCase()),
    );
  }

  toListItem(s: Submission): SubmissionListItem {
    return {
      id: s.id, reference: s.reference, insuredName: s.insuredName, lob: s.lob, status: s.status,
      priority: s.priority, isRenewal: s.isRenewal, broker: s.broker, underwriter: s.underwriter,
      receivedAt: s.receivedAt, effectiveDate: s.effectiveDate, slaDueAt: s.slaDueAt, state: s.state,
      tiv: s.tiv, targetPremium: s.targetPremium, tags: s.tags,
      triageScore: s.triage.score, triageBand: s.triage.band, appetiteFit: s.appetite.fit,
      missingCount: s.missingInfo.filter((m) => !m.resolved).length,
    };
  }
}

/** Returns a deep copy after simulated network latency. */
export function respond<T>(value: T, ms = environment.mock.latencyMs): Observable<T> {
  return of(clone(value)).pipe(latency(ms));
}

export function latency<T>(ms = environment.mock.latencyMs): MonoTypeOperatorFunction<T> {
  return delay(ms * (0.6 + Math.random() * 0.8));
}
