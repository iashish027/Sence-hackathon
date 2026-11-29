import { Injectable, inject } from '@angular/core';
import { Observable, defer } from 'rxjs';
import {
  AppetiteGuideline,
  CurrentUser,
  DashboardSummary,
  IntegrationStatus,
  LineOfBusiness,
  SubmissionStatus,
  TeamsChat,
  TeamsMessage,
} from '../../models';
import { CURRENT_USER } from '../../mock-data/people.data';
import { minutesAgo, uid } from '../../mock-data/time';
import { DashboardApi, SettingsApi, TeamsApi } from '../api.contracts';
import { MockDb, respond } from './mock-db';

@Injectable()
export class MockDashboardApi extends DashboardApi {
  private db = inject(MockDb);

  summary(range: '7d' | '30d' | '90d'): Observable<DashboardSummary> {
    return defer(() => {
      const subs = this.db.submissions;
      const m = range === '7d' ? 0.3 : range === '30d' ? 1 : 2.8;
      const count = (st: SubmissionStatus[]) => subs.filter((s) => st.includes(s.status)).length;
      const statusCounts: Partial<Record<SubmissionStatus, number>> = {};
      subs.forEach((s) => (statusCounts[s.status] = (statusCounts[s.status] ?? 0) + 1));

      const byLobMap = new Map<LineOfBusiness, { count: number; premium: number }>();
      subs.forEach((s) => {
        const cur = byLobMap.get(s.lob) ?? { count: 0, premium: 0 };
        byLobMap.set(s.lob, { count: cur.count + 1, premium: cur.premium + s.targetPremium });
      });

      const open = subs.filter((s) => !['bound', 'declined'].includes(s.status));
      const slaAtRisk = open.filter((s) => +new Date(s.slaDueAt) - Date.now() < 12 * 3600_000).length;
      const scale = (n: number) => Math.round(n * m);

      const summary: DashboardSummary = {
        kpis: [
          { id: 'received', label: 'Submissions received', value: scale(142) + subs.length, format: 'number', delta: 12.4, trend: [18, 22, 19, 27, 24, 31, 29, 34], goodWhen: 'up' },
          { id: 'quoted', label: 'Quote ratio', value: 41.6, format: 'percent', delta: 5.2, trend: [33, 35, 34, 38, 37, 40, 39, 41.6], goodWhen: 'up' },
          { id: 'tat', label: 'Avg. time to quote', value: 19.4, format: 'hours', delta: -38.1, trend: [42, 38, 33, 30, 27, 24, 21, 19.4], goodWhen: 'down' },
          { id: 'gwp', label: 'Bound premium', value: scale(4_820_000), format: 'currency', delta: 18.9, trend: [2.1, 2.6, 2.4, 3.1, 3.5, 3.9, 4.3, 4.8], goodWhen: 'up' },
        ],
        funnel: [
          { stage: 'Received', count: scale(142) + subs.length },
          { stage: 'In appetite', count: scale(98) + count(['in_review', 'quoted', 'bound', 'referred']) },
          { stage: 'Quoted', count: scale(59) + count(['quoted', 'bound']) },
          { stage: 'Bound', count: scale(21) + count(['bound']) },
        ],
        byLob: [...byLobMap.entries()].map(([lob, v]) => ({ lob, count: scale(v.count * 9), premium: v.premium * 9 * m })).sort((a, b) => b.count - a.count),
        appetiteMix: (['in', 'borderline', 'out'] as const).map((fit) => ({ fit, count: scale(subs.filter((s) => s.appetite.fit === fit).length * 10) })),
        triageMix: (['hot', 'warm', 'cold'] as const).map((band) => ({ band, count: scale(subs.filter((s) => s.triage.band === band).length * 10) })),
        weeklyVolume: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'].map((label, i) => ({
          label, received: Math.round((26 + i * 2.4 + Math.sin(i) * 5) * m), quoted: Math.round((10 + i * 1.6 + Math.cos(i) * 3) * m),
        })),
        statusCounts,
        slaAtRisk,
        automation: { autoExtracted: 96, avgExtractionConfidence: 0.93, hoursSaved: scale(186) },
      };
      return respond(summary, 450);
    });
  }
}

@Injectable()
export class MockTeamsApi extends TeamsApi {
  private db = inject(MockDb);

  chats(): Observable<TeamsChat[]> {
    return defer(() => respond(this.db.teams));
  }

  send(chatId: string, text: string): Observable<TeamsMessage> {
    return defer(() => {
      const msg: TeamsMessage = { id: uid('tm'), from: { name: CURRENT_USER.name, initials: CURRENT_USER.initials }, at: new Date().toISOString(), text };
      const chat = this.db.teams.find((c) => c.id === chatId);
      chat?.messages.push(msg);
      if (chat) {
        chat.preview = text;
        chat.updatedAt = msg.at;
      }
      return respond(msg, 120);
    });
  }
}

@Injectable()
export class MockSettingsApi extends SettingsApi {
  private db = inject(MockDb);

  currentUser(): Observable<CurrentUser> {
    return respond(CURRENT_USER, 50);
  }

  integrations(): Observable<IntegrationStatus[]> {
    return defer(() => respond(this.db.integrations));
  }

  connect(id: IntegrationStatus['id']): Observable<IntegrationStatus> {
    return defer(() => {
      const i = this.db.integrations.find((x) => x.id === id)!;
      Object.assign(i, { connected: true, health: 'healthy', lastSyncAt: minutesAgo(0), account: i.account ?? 'Connected account' });
      return respond(i, 900);
    });
  }

  disconnect(id: IntegrationStatus['id']): Observable<IntegrationStatus> {
    return defer(() => {
      const i = this.db.integrations.find((x) => x.id === id)!;
      Object.assign(i, { connected: false, health: 'disconnected' });
      return respond(i, 400);
    });
  }

  guidelines(): Observable<AppetiteGuideline[]> {
    return defer(() => respond(this.db.guidelines));
  }

  updateGuideline(g: AppetiteGuideline): Observable<AppetiteGuideline> {
    return defer(() => {
      const i = this.db.guidelines.findIndex((x) => x.id === g.id);
      if (i >= 0) this.db.guidelines[i] = structuredClone(g);
      else this.db.guidelines.push(structuredClone(g));
      return respond(g, 150);
    });
  }
}
