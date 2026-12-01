import { ChangeDetectionStrategy, Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MailboxApi, SubmissionsApi } from '../../core/api/api.contracts';
import { ActionKind, AgentAction, MailMessage, PipelineEvent, Submission } from '../../core/models';
import { ApprovalsStore } from '../../core/state/approvals.store';
import { NudgeCenterStore } from '../../core/state/nudge-center.store';
import { SensePanelService } from '../../core/state/session.store';
import { ToastService } from '../../core/state/toast.service';
import { AgoPipe, MoneyPipe, PercentPipe } from '../../shared/pipes';
import { ActionReviewComponent } from '../../shared/ui/action-review.component';
import { BADGES } from '../../shared/ui/badges.component';
import { ScoreRingComponent } from '../../shared/ui/charts.component';
import { PipelineTrackerComponent } from '../../shared/ui/pipeline-tracker.component';
import { BAND_META } from '../../shared/meta';

type Filter = 'all' | 'queued' | 'completed' | 'followup' | 'other';

@Component({
  selector: 'sense-inbox',
  standalone: true,
  imports: [NgClass, RouterLink, AgoPipe, MoneyPipe, PercentPipe, PipelineTrackerComponent, ScoreRingComponent, ActionReviewComponent, ...BADGES],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './inbox.component.html',
  styleUrl: './inbox.component.scss',
})
export class InboxComponent implements OnInit {
  private mailApi = inject(MailboxApi);
  private submissionsApi = inject(SubmissionsApi);
  private approvals = inject(ApprovalsStore);
  private nudges = inject(NudgeCenterStore);
  private toast = inject(ToastService);
  private router = inject(Router);
  panel = inject(SensePanelService);

  /** Deep link: /app/inbox?id=msg_x */
  id = input<string | undefined>(undefined);

  readonly mailbox = environment.microsoft.submissionsMailbox;
  readonly bandMeta = BAND_META;
  readonly skippedEvents: PipelineEvent[] = [
    { stage: 'received', status: 'done', message: 'Picked up from your inbox', at: '' },
    { stage: 'classify', status: 'failed', message: 'Not a submission. Skipped', at: '' },
  ];
  messages = signal<MailMessage[]>([]);
  loading = signal(true);
  filter = signal<Filter>('all');
  selectedId = signal<string | null>(null);
  submission = signal<Submission | null>(null);
  runs = signal<Record<string, PipelineEvent[]>>({});
  running = signal<Set<string>>(new Set());
  draft = signal<AgentAction | null>(null);
  drafting = signal<ActionKind | null>(null);
  private subs = new Map<string, Subscription>();

  counts = computed(() => {
    const m = this.messages();
    return {
      all: m.length,
      queued: m.filter((x) => x.pipeline.state === 'queued').length,
      completed: m.filter((x) => x.pipeline.state === 'completed' && x.pipeline.classification !== 'Broker Follow-up').length,
      followup: m.filter((x) => x.pipeline.classification === 'Broker Follow-up').length,
      other: m.filter((x) => x.pipeline.state === 'not_submission').length,
    };
  });

  filtered = computed(() => {
    const f = this.filter();
    return this.messages().filter((m) => {
      if (f === 'queued') return m.pipeline.state === 'queued' || m.pipeline.state === 'processing';
      if (f === 'completed') return m.pipeline.state === 'completed' && m.pipeline.classification !== 'Broker Follow-up';
      if (f === 'followup') return m.pipeline.classification === 'Broker Follow-up';
      if (f === 'other') return m.pipeline.state === 'not_submission';
      return true;
    });
  });

  selected = computed(() => this.messages().find((m) => m.id === this.selectedId()) ?? null);
  events = computed(() => (this.selectedId() ? this.runs()[this.selectedId()!] ?? [] : []));
  isRunning = computed(() => !!this.selectedId() && this.running().has(this.selectedId()!));

  readonly filters: { id: Filter; label: string; icon: string }[] = [
    { id: 'all', label: 'All mail', icon: 'bi-inbox' },
    { id: 'queued', label: 'New submissions', icon: 'bi-hourglass-split' },
    { id: 'completed', label: 'Processed', icon: 'bi-check2-circle' },
    { id: 'followup', label: 'Broker follow-ups', icon: 'bi-reply' },
    { id: 'other', label: 'Not submissions', icon: 'bi-slash-circle' },
  ];

  ngOnInit(): void {
    this.mailApi.list().subscribe((list) => {
      this.messages.set(list);
      this.loading.set(false);
      const target = this.id() ?? list.find((m) => m.pipeline.state === 'queued')?.id ?? list[0]?.id;
      if (target) this.select(target);
    });
  }

  select(id: string): void {
    this.selectedId.set(id);
    this.submission.set(null);
    this.draft.set(null);
    const msg = this.messages().find((m) => m.id === id);
    if (!msg) return;
    if (!msg.isRead) {
      this.patch(id, { isRead: true });
      this.mailApi.markRead(id, true).subscribe();
    }
    if (msg.pipeline.state === 'completed' && msg.pipeline.submissionId) this.loadSubmission(msg.pipeline.submissionId);
  }

  run(id: string): void {
    if (this.running().has(id)) return;
    this.running.update((s) => new Set(s).add(id));
    this.runs.update((r) => ({ ...r, [id]: [] }));
    this.patchPipeline(id, { state: 'processing' });
    const sub = this.mailApi.process(id).subscribe({
      next: (e) => {
        this.runs.update((r) => ({ ...r, [id]: [...(r[id] ?? []), e] }));
        if (e.submissionId && e.stage === 'route') {
          this.patchPipeline(id, { state: 'completed', submissionId: e.submissionId });
        }
      },
      complete: () => {
        this.running.update((s) => {
          const n = new Set(s);
          n.delete(id);
          return n;
        });
        // re-sync message (classification, detected attachment types) from the API
        this.mailApi.get(id).subscribe((m) => {
          this.messages.update((l) => l.map((x) => (x.id === id ? m : x)));
          if (m.pipeline.submissionId) {
            if (this.selectedId() === id) this.loadSubmission(m.pipeline.submissionId);
            this.toast.show({
              kind: 'success', icon: 'bi-stars', title: 'Submission extracted & triaged',
              body: `${m.subject.slice(0, 60)} → ready for review. Posted to Teams.`, route: `/app/submissions/${m.pipeline.submissionId}`, channel: 'teams',
            });
            this.nudges.refresh();
          }
        });
      },
      error: () => {
        this.patchPipeline(id, { state: 'failed', error: 'Could not process this email' });
        this.toast.error('Could not process this email', 'Please try again.');
      },
    });
    this.subs.set(id, sub);
  }

  runAll(): void {
    this.messages().filter((m) => m.pipeline.state === 'queued').forEach((m, i) => setTimeout(() => this.run(m.id), i * 400));
  }

  prepare(kind: ActionKind): void {
    const s = this.submission();
    if (!s) return;
    this.drafting.set(kind);
    this.approvals.request(kind, s.id, 'outlook').subscribe((a) => {
      this.draft.set(a);
      this.drafting.set(null);
    });
  }

  openSubmission(): void {
    const s = this.submission();
    if (s) this.router.navigate(['/app/submissions', s.id]);
  }

  ask(): void {
    const s = this.submission();
    this.panel.show({ submissionId: s?.id, submissionLabel: s?.insuredName });
  }

  initials(name: string): string {
    return name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  }

  fileIcon(name: string): string {
    if (name.endsWith('.xlsx') || name.endsWith('.xls')) return 'bi-file-earmark-spreadsheet text-success';
    if (name.endsWith('.pdf')) return 'bi-file-earmark-pdf text-danger';
    return 'bi-file-earmark';
  }

  private loadSubmission(id: string): void {
    this.submissionsApi.get(id).subscribe((s) => {
      if (this.selected()?.pipeline.submissionId === id) this.submission.set(s);
    });
  }

  private patch(id: string, p: Partial<MailMessage>): void {
    this.messages.update((l) => l.map((m) => (m.id === id ? { ...m, ...p } : m)));
  }

  private patchPipeline(id: string, p: Partial<MailMessage['pipeline']>): void {
    this.messages.update((l) => l.map((m) => (m.id === id ? { ...m, pipeline: { ...m.pipeline, ...p } } : m)));
  }
}
