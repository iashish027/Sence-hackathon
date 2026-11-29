import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SubmissionsApi } from '../../core/api/api.contracts';
import { ActionKind, AgentAction, ExtractedField, Submission, SubmissionStatus } from '../../core/models';
import { ApprovalsStore } from '../../core/state/approvals.store';
import { SensePanelService } from '../../core/state/session.store';
import { ToastService } from '../../core/state/toast.service';
import { ACTION_META, APPETITE_META, BAND_META, CHANNEL_META, STATUS_META } from '../../shared/meta';
import { AgoPipe, MoneyPipe, PercentPipe } from '../../shared/pipes';
import { ActionReviewComponent } from '../../shared/ui/action-review.component';
import { BADGES } from '../../shared/ui/badges.component';
import { ScoreRingComponent } from '../../shared/ui/charts.component';
import { ModalComponent } from '../../shared/ui/overlay.component';

type Tab = 'overview' | 'extracted' | 'documents' | 'locations' | 'losses' | 'activity' | 'actions';

@Component({
  selector: 'sense-submission-detail',
  standalone: true,
  imports: [NgClass, FormsModule, RouterLink, AgoPipe, MoneyPipe, PercentPipe, ScoreRingComponent, ActionReviewComponent, ModalComponent, ...BADGES],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './submission-detail.component.html',
  styleUrl: './submission-detail.component.scss',
})
export class SubmissionDetailComponent {
  private api = inject(SubmissionsApi);
  private toast = inject(ToastService);
  approvals = inject(ApprovalsStore);
  panel = inject(SensePanelService);

  /** Route param :id (component input binding) */
  id = input.required<string>();

  readonly Math = Math;
  readonly bandMeta = BAND_META;
  readonly appetiteMeta = APPETITE_META;
  readonly actionMeta = ACTION_META;
  readonly channelMeta = CHANNEL_META;
  readonly statusMeta = STATUS_META;

  s = signal<Submission | null>(null);
  tab = signal<Tab>('overview');
  drafting = signal<ActionKind | null>(null);
  modalAction = signal<AgentAction | null>(null);
  editingKey = signal<string | null>(null);
  editValue = '';
  note = '';
  statusMenu = signal(false);

  actions = computed(() => this.approvals.actions().filter((a) => a.submissionId === this.id()));
  pendingActions = computed(() => this.actions().filter((a) => a.status === 'pending'));
  openMissing = computed(() => this.s()?.missingInfo.filter((m) => !m.resolved) ?? []);
  fieldGroups = computed(() => {
    const groups = new Map<string, ExtractedField[]>();
    (this.s()?.extraction.fields ?? []).forEach((f) => groups.set(f.group, [...(groups.get(f.group) ?? []), f]));
    return [...groups.entries()].map(([group, fields]) => ({ group, fields }));
  });
  lossTotals = computed(() => {
    const l = this.s()?.lossHistory ?? [];
    return {
      claims: l.reduce((a, x) => a + x.claims, 0),
      incurred: l.reduce((a, x) => a + x.incurred, 0),
      paid: l.reduce((a, x) => a + x.paid, 0),
      largest: Math.max(0, ...l.map((x) => x.largestLoss)),
    };
  });
  lossRatio = computed(() => {
    const s = this.s();
    if (!s) return 0;
    const premium5y = (s.expiringPremium ?? s.targetPremium) * 5;
    return this.lossTotals().incurred / premium5y;
  });
  factorMax = computed(() => Math.max(1, ...(this.s()?.triage.factors ?? []).map((f) => Math.abs(f.impact))));
  sortedTimeline = computed(() => [...(this.s()?.timeline ?? [])].sort((a, b) => +new Date(b.at) - +new Date(a.at)));

  readonly agentKinds: ActionKind[] = ['quote', 'info_request', 'referral_note', 'decline_letter', 'broker_email'];
  readonly statusOptions: SubmissionStatus[] = ['in_review', 'awaiting_info', 'referred', 'quoted', 'bound', 'declined'];

  constructor() {
    effect(() => {
      const id = this.id();
      untracked(() => this.load(id));
    }, { allowSignalWrites: true });

    // When a draft for this submission gets approved anywhere (modal, Teams, approvals page) refresh the submission.
    let lastSent = -1;
    effect(() => {
      const sent = this.actions().filter((a) => a.status === 'sent').length;
      if (lastSent >= 0 && sent !== lastSent) untracked(() => this.load(this.id(), true));
      lastSent = sent;
    }, { allowSignalWrites: true });
  }

  load(id: string, silent = false): void {
    if (!silent) this.s.set(null);
    this.api.get(id).subscribe({
      next: (s) => this.s.set(s),
      error: () => this.toast.error('Submission not found'),
    });
  }

  prepare(kind: ActionKind): void {
    const s = this.s();
    if (!s) return;
    this.drafting.set(kind);
    this.approvals.request(kind, s.id, 'web').subscribe({
      next: (a) => {
        this.drafting.set(null);
        this.modalAction.set(a);
      },
      error: () => this.drafting.set(null),
    });
  }

  ask(prompt?: string): void {
    const s = this.s();
    this.panel.show({ submissionId: s?.id, submissionLabel: s?.insuredName, prompt });
  }

  setStatus(status: SubmissionStatus): void {
    this.statusMenu.set(false);
    this.api.updateStatus(this.id(), status).subscribe((s) => {
      this.s.set(s);
      this.toast.success(`Status set to ${STATUS_META[status].label}`);
    });
  }

  startEdit(f: ExtractedField): void {
    this.editingKey.set(f.key);
    this.editValue = f.value;
  }

  saveEdit(key: string): void {
    this.api.updateField(this.id(), key, this.editValue).subscribe((s) => {
      this.s.set(s);
      this.editingKey.set(null);
      this.toast.success('Field corrected', 'Sense will use your correction for future extractions.');
    });
  }

  resolve(missingId: string): void {
    this.api.resolveMissingInfo(this.id(), missingId).subscribe((s) => this.s.set(s));
  }

  addNote(): void {
    const text = this.note.trim();
    if (!text) return;
    this.api.addNote(this.id(), text).subscribe((s) => {
      this.s.set(s);
      this.note = '';
    });
  }

  confClass(c: number): string {
    return c >= 0.92 ? 'hi' : c >= 0.85 ? 'mid' : 'lo';
  }

  docIcon(type: string): string {
    if (type === 'SOV') return 'bi-file-earmark-spreadsheet';
    if (type === 'Broker Email') return 'bi-envelope';
    if (type === 'Loss Run') return 'bi-graph-down';
    return 'bi-file-earmark-pdf';
  }

  catClass(level: string): string {
    return { Low: 'pill-success', Moderate: 'pill-info', High: 'pill-warning', Severe: 'pill-danger' }[level] ?? 'pill-neutral';
  }

  timelineIcon(kind: string): string {
    return (
      { email: 'bi-envelope', pipeline: 'bi-cpu', status: 'bi-arrow-left-right', note: 'bi-sticky', agent: 'bi-stars', approval: 'bi-shield-check', nudge: 'bi-bell' } as Record<string, string>
    )[kind] ?? 'bi-dot';
  }
}
