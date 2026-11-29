import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { DashboardApi, MailboxApi, SubmissionsApi } from '../../core/api/api.contracts';
import { DashboardKpi, DashboardSummary, MailMessage, SubmissionListItem } from '../../core/models';
import { ApprovalsStore } from '../../core/state/approvals.store';
import { ICONS, NudgeCenterStore } from '../../core/state/nudge-center.store';
import { SensePanelService, SessionStore } from '../../core/state/session.store';
import { ACTION_META, APPETITE_META, BAND_META } from '../../shared/meta';
import { AgoPipe, MoneyPipe } from '../../shared/pipes';
import { BADGES } from '../../shared/ui/badges.component';
import { CHARTS, DonutSegment } from '../../shared/ui/charts.component';

@Component({
  selector: 'sense-dashboard',
  standalone: true,
  imports: [NgClass, RouterLink, AgoPipe, MoneyPipe, ...BADGES, ...CHARTS],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  private dashboardApi = inject(DashboardApi);
  private submissionsApi = inject(SubmissionsApi);
  private mailboxApi = inject(MailboxApi);
  private router = inject(Router);
  session = inject(SessionStore);
  approvals = inject(ApprovalsStore);
  nudges = inject(NudgeCenterStore);
  panel = inject(SensePanelService);

  readonly icons = ICONS;
  readonly actionMeta = ACTION_META;
  range = signal<'7d' | '30d' | '90d'>('30d');
  summary = signal<DashboardSummary | null>(null);
  queue = signal<SubmissionListItem[]>([]);
  queueLoading = signal(true);
  mail = signal<MailMessage[]>([]);

  greeting = (() => {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  })();
  today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  firstName = computed(() => this.session.user()?.name.split(' ')[0] ?? '');
  queuedMail = computed(() => this.mail().filter((m) => m.pipeline.state === 'queued'));
  slaRisk = computed(() => this.queue().filter((s) => +new Date(s.slaDueAt) - Date.now() < 12 * 3600_000 && !['bound', 'declined', 'quoted'].includes(s.status)));
  breached = computed(() => this.queue().filter((s) => +new Date(s.slaDueAt) < Date.now() && !['bound', 'declined', 'quoted'].includes(s.status)));

  appetiteSegments = computed<DonutSegment[]>(() =>
    (this.summary()?.appetiteMix ?? []).map((a) => ({
      label: APPETITE_META[a.fit].label,
      value: a.count,
      color: a.fit === 'in' ? '#12a46b' : a.fit === 'borderline' ? '#f0a020' : '#e5484d',
    })),
  );
  triageSegments = computed<DonutSegment[]>(() =>
    (this.summary()?.triageMix ?? []).map((t) => ({ label: BAND_META[t.band].label, value: t.count, color: BAND_META[t.band].color })),
  );
  lobMax = computed(() => Math.max(1, ...(this.summary()?.byLob ?? []).map((l) => l.count)));

  ngOnInit(): void {
    this.load();
    this.submissionsApi
      .list({ assignedToMe: true, sort: { field: 'triageScore', dir: 'desc' }, pageSize: 50 })
      .subscribe((r) => {
        this.queue.set(r.items);
        this.queueLoading.set(false);
      });
    this.mailboxApi.list().subscribe((m) => this.mail.set(m));
  }

  load(): void {
    this.summary.set(null);
    this.dashboardApi.summary(this.range()).subscribe((s) => this.summary.set(s));
  }

  setRange(r: '7d' | '30d' | '90d'): void {
    this.range.set(r);
    this.load();
  }

  openQueue(): SubmissionListItem[] {
    return this.queue().filter((s) => !['bound', 'declined'].includes(s.status)).slice(0, 7);
  }

  open(id: string): void {
    this.router.navigate(['/app/submissions', id]);
  }

  formatKpi(k: DashboardKpi): string {
    switch (k.format) {
      case 'currency':
        return k.value >= 1e6 ? `$${(k.value / 1e6).toFixed(2)}M` : `$${Math.round(k.value / 1e3)}K`;
      case 'percent':
        return `${k.value.toFixed(1)}%`;
      case 'hours':
        return `${k.value.toFixed(1)}h`;
      default:
        return k.value.toLocaleString('en-US');
    }
  }

  isGood(k: DashboardKpi): boolean {
    return k.goodWhen === 'up' ? k.delta >= 0 : k.delta <= 0;
  }

  kpiIcon(id: string): string {
    return { received: 'bi-inboxes', quoted: 'bi-file-earmark-check', tat: 'bi-stopwatch', gwp: 'bi-cash-stack' }[id] ?? 'bi-graph-up';
  }
}
