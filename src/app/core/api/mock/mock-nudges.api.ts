import { Injectable, inject } from '@angular/core';
import { Observable, defer, interval, map, share, tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Nudge, NudgeRule } from '../../models';
import { LIVE_NUDGE_POOL } from '../../mock-data/nudges.data';
import { uid } from '../../mock-data/time';
import { NudgesApi } from '../api.contracts';
import { MockDb, respond } from './mock-db';

@Injectable()
export class MockNudgesApi extends NudgesApi {
  private db = inject(MockDb);
  private poolIndex = 0;

  /** Emits a "server push" every few seconds, cycling through a pool of realistic nudges. */
  private live$ = interval(environment.mock.nudgeIntervalMs).pipe(
    map(() => {
      const tpl = LIVE_NUDGE_POOL[this.poolIndex++ % LIVE_NUDGE_POOL.length];
      return { ...tpl, id: uid('n'), at: new Date().toISOString(), read: false } as Nudge;
    }),
    tap((n) => this.db.nudges.unshift(n)),
    share(),
  );

  list(): Observable<Nudge[]> {
    return defer(() => respond(this.db.nudges));
  }

  stream(): Observable<Nudge> {
    return this.live$;
  }

  markRead(id: string): Observable<void> {
    return defer(() => {
      const n = this.db.nudges.find((x) => x.id === id);
      if (n) n.read = true;
      return respond(undefined as void, 60);
    });
  }

  markAllRead(): Observable<void> {
    return defer(() => {
      this.db.nudges.forEach((n) => (n.read = true));
      return respond(undefined as void, 60);
    });
  }

  snooze(id: string, hours: number): Observable<void> {
    return defer(() => {
      const n = this.db.nudges.find((x) => x.id === id);
      if (n) {
        n.snoozedUntil = new Date(Date.now() + hours * 3600_000).toISOString();
        n.read = true;
      }
      return respond(undefined as void, 60);
    });
  }

  rules(): Observable<NudgeRule[]> {
    return defer(() => respond(this.db.nudgeRules));
  }

  updateRule(rule: NudgeRule): Observable<NudgeRule> {
    return defer(() => {
      const i = this.db.nudgeRules.findIndex((r) => r.id === rule.id);
      this.db.nudgeRules[i] = structuredClone(rule);
      return respond(rule, 120);
    });
  }
}
