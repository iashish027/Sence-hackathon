import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { NudgesApi } from '../../core/api/api.contracts';
import { Channel, Nudge, NudgeRule, NudgeType } from '../../core/models';
import { ApprovalsStore } from '../../core/state/approvals.store';
import { ICONS, NudgeCenterStore } from '../../core/state/nudge-center.store';
import { ToastService } from '../../core/state/toast.service';
import { AgoPipe } from '../../shared/pipes';
import { ChannelPillComponent } from '../../shared/ui/badges.component';

interface Filter {
  id: string;
  label: string;
  types: NudgeType[] | null;
}

const FILTERS: Filter[] = [
  { id: 'all', label: 'All', types: null },
  { id: 'sla', label: 'SLA', types: ['sla_breach', 'sla_risk'] },
  { id: 'referral', label: 'Referrals', types: ['pending_referral'] },
  { id: 'broker', label: 'Broker follow-ups', types: ['broker_follow_up'] },
  { id: 'renewal', label: 'Renewals', types: ['renewal_reminder'] },
  { id: 'status', label: 'Status changes', types: ['status_change', 'approval_needed'] },
  { id: 'new', label: 'New submissions', types: ['new_submission'] },
];

@Component({
  selector: 'sense-nudges',
  standalone: true,
  imports: [NgClass, RouterLink, AgoPipe, ChannelPillComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './nudges.component.html',
  styleUrl: './nudges.component.scss',
})
export class NudgesComponent implements OnInit {
  store = inject(NudgeCenterStore);
  private api = inject(NudgesApi);
  private approvals = inject(ApprovalsStore);
  private toast = inject(ToastService);
  private router = inject(Router);

  readonly icons = ICONS;
  readonly filters = FILTERS;
  readonly channels: { id: Channel; label: string; icon: string }[] = [
    { id: 'teams', label: 'Teams', icon: 'bi-microsoft-teams' },
    { id: 'outlook', label: 'Outlook', icon: 'bi-microsoft' },
    { id: 'web', label: 'Sense', icon: 'bi-window' },
  ];

  readonly active = signal<string>('all');
  readonly unreadOnly = signal(false);
  readonly rules = signal<NudgeRule[]>([]);
  readonly busyId = signal<string | null>(null);

  readonly counts = computed(() => {
    const list = this.store.visible();
    const out: Record<string, number> = {};
    for (const f of FILTERS) out[f.id] = f.types ? list.filter((n) => f.types!.includes(n.type)).length : list.length;
    return out;
  });

  readonly items = computed(() => {
    const f = FILTERS.find((x) => x.id === this.active())!;
    return this.store
      .visible()
      .filter((n) => !f.types || f.types.includes(n.type))
      .filter((n) => !this.unreadOnly() || !n.read);
  });

  readonly criticalCount = computed(() => this.store.visible().filter((n) => n.severity === 'critical' && !n.read).length);

  ngOnInit(): void {
    this.api.rules().subscribe((r) => this.rules.set(r));
  }

  runSuggested(n: Nudge): void {
    const sa = n.suggestedAction;
    if (!sa) return;
    this.store.markRead(n.id);
    if (sa.kind === 'open') {
      if (n.submissionId) this.router.navigate(['/app/submissions', n.submissionId]);
      else if (n.type === 'approval_needed') this.router.navigateByUrl('/app/approvals');
      else if (n.type === 'new_submission') this.router.navigateByUrl('/app/inbox');
      else this.router.navigateByUrl('/app/dashboard');
      return;
    }
    if (!n.submissionId) return;
    this.busyId.set(n.id);
    this.approvals.request(sa.kind, n.submissionId, 'web').subscribe({
      next: (a) => {
        this.busyId.set(null);
        this.toast.success('Draft ready for approval', `${a.title}: review it in Approvals.`);
        this.router.navigateByUrl('/app/approvals');
      },
      error: () => {
        this.busyId.set(null);
        this.toast.error('Sense could not prepare the draft');
      },
    });
  }

  toggleRule(rule: NudgeRule): void {
    this.saveRule({ ...rule, enabled: !rule.enabled });
  }

  toggleChannel(rule: NudgeRule, ch: Channel): void {
    const channels = rule.channels.includes(ch) ? rule.channels.filter((c) => c !== ch) : [...rule.channels, ch];
    this.saveRule({ ...rule, channels });
  }

  private saveRule(rule: NudgeRule): void {
    this.rules.update((l) => l.map((r) => (r.id === rule.id ? rule : r)));
    this.api.updateRule(rule).subscribe();
  }
}
