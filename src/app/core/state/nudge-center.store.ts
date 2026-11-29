import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NudgesApi } from '../api/api.contracts';
import { Nudge } from '../models';
import { ToastService } from './toast.service';

/**
 * App-wide nudge state. Loads the backlog once, then listens to the realtime
 * stream (SSE in production, interval in mock) and raises a toast per push.
 */
@Injectable({ providedIn: 'root' })
export class NudgeCenterStore {
  private api = inject(NudgesApi);
  private toast = inject(ToastService);
  private destroyRef = inject(DestroyRef);
  private started = false;

  readonly nudges = signal<Nudge[]>([]);
  readonly loading = signal(true);
  readonly visible = computed(() => this.nudges().filter((n) => !n.snoozedUntil || +new Date(n.snoozedUntil) < Date.now()));
  readonly unreadCount = computed(() => this.visible().filter((n) => !n.read).length);

  start(): void {
    if (this.started) return;
    this.started = true;
    this.refresh();
    this.api
      .stream()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((n) => {
        this.nudges.update((list) => [n, ...list.filter((x) => x.id !== n.id)]);
        this.toast.show(
          {
            kind: 'nudge', title: n.title, body: n.body, icon: ICONS[n.type] ?? 'bi-bell',
            route: n.submissionId ? `/app/submissions/${n.submissionId}` : '/app/nudges',
            channel: n.deliveredVia.includes('teams') ? 'teams' : n.deliveredVia.includes('outlook') ? 'outlook' : 'web',
          },
          8000,
        );
      });
  }

  refresh(): void {
    this.api.list().subscribe((list) => {
      this.nudges.set(list);
      this.loading.set(false);
    });
  }

  markRead(id: string): void {
    this.nudges.update((l) => l.map((n) => (n.id === id ? { ...n, read: true } : n)));
    this.api.markRead(id).subscribe();
  }

  markAllRead(): void {
    this.nudges.update((l) => l.map((n) => ({ ...n, read: true })));
    this.api.markAllRead().subscribe();
  }

  snooze(id: string, hours: number): void {
    const until = new Date(Date.now() + hours * 3600_000).toISOString();
    this.nudges.update((l) => l.map((n) => (n.id === id ? { ...n, read: true, snoozedUntil: until } : n)));
    this.api.snooze(id, hours).subscribe();
  }
}

export const ICONS: Record<string, string> = {
  sla_breach: 'bi-alarm-fill',
  sla_risk: 'bi-hourglass-split',
  pending_referral: 'bi-person-up',
  broker_follow_up: 'bi-reply-fill',
  renewal_reminder: 'bi-arrow-repeat',
  status_change: 'bi-check2-circle',
  new_submission: 'bi-envelope-paper-fill',
  approval_needed: 'bi-shield-check',
};
