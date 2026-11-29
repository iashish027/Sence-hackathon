import { ChangeDetectionStrategy, Component, OnInit, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Subject, debounceTime } from 'rxjs';
import { SubmissionsApi } from '../../core/api/api.contracts';
import { AppetiteFit, LineOfBusiness, SubmissionListItem, SubmissionQuery, SubmissionStatus } from '../../core/models';
import { STATUS_META } from '../../shared/meta';
import { AgoPipe, MoneyPipe } from '../../shared/pipes';
import { BADGES } from '../../shared/ui/badges.component';

type SortField = 'insuredName' | 'triageScore' | 'tiv' | 'targetPremium' | 'receivedAt' | 'slaDueAt';

@Component({
  selector: 'sense-submission-list',
  standalone: true,
  imports: [FormsModule, RouterLink, AgoPipe, MoneyPipe, ...BADGES],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './submission-list.component.html',
  styleUrl: './submission-list.component.scss',
})
export class SubmissionListComponent implements OnInit {
  private api = inject(SubmissionsApi);
  private router = inject(Router);

  /** ?q= from the global search box */
  q = input<string | undefined>(undefined);

  readonly statuses: (SubmissionStatus | 'all')[] = ['all', 'new', 'in_review', 'awaiting_info', 'referred', 'quoted', 'bound', 'declined'];
  readonly lobs: (LineOfBusiness | 'all')[] = ['all', 'Commercial Property', 'General Liability', 'Commercial Auto', 'Cyber', 'Umbrella', 'Workers Compensation', 'Inland Marine'];
  readonly statusMeta = STATUS_META;

  search = signal('');
  status = signal<SubmissionStatus | 'all'>('all');
  lob = signal<LineOfBusiness | 'all'>('all');
  appetite = signal<AppetiteFit | 'all'>('all');
  mine = signal(false);
  sort = signal<{ field: SortField; dir: 'asc' | 'desc' }>({ field: 'receivedAt', dir: 'desc' });

  items = signal<SubmissionListItem[]>([]);
  all = signal<SubmissionListItem[]>([]);
  total = signal(0);
  loading = signal(true);
  private search$ = new Subject<void>();

  statusCounts = computed(() => {
    const counts: Record<string, number> = { all: this.all().length };
    this.all().forEach((s) => (counts[s.status] = (counts[s.status] ?? 0) + 1));
    return counts;
  });
  totals = computed(() => ({
    tiv: this.items().reduce((a, s) => a + s.tiv, 0),
    premium: this.items().reduce((a, s) => a + s.targetPremium, 0),
    hot: this.items().filter((s) => s.triageBand === 'hot').length,
    missing: this.items().filter((s) => s.missingCount > 0).length,
  }));

  constructor() {
    effect(() => {
      const q = this.q();
      untracked(() => {
        this.search.set(q ?? '');
        this.load();
      });
    }, { allowSignalWrites: true });
    this.search$.pipe(debounceTime(250)).subscribe(() => this.load());
  }

  ngOnInit(): void {
    this.api.list({ pageSize: 500 }).subscribe((r) => this.all.set(r.items));
  }

  load(): void {
    this.loading.set(true);
    const query: SubmissionQuery = {
      search: this.search(), status: this.status(), lob: this.lob(), appetite: this.appetite(),
      assignedToMe: this.mine(), sort: this.sort(), pageSize: 100,
    };
    this.api.list(query).subscribe((r) => {
      this.items.set(r.items);
      this.total.set(r.total);
      this.loading.set(false);
    });
  }

  onSearch(v: string): void {
    this.search.set(v);
    this.search$.next();
  }

  set<T>(sig: { set: (v: T) => void }, v: T): void {
    sig.set(v);
    this.load();
  }

  sortBy(field: SortField): void {
    const cur = this.sort();
    this.sort.set({ field, dir: cur.field === field && cur.dir === 'desc' ? 'asc' : 'desc' });
    this.load();
  }

  sortIcon(field: SortField): string {
    const s = this.sort();
    return s.field !== field ? 'bi-arrow-down-up faint' : s.dir === 'asc' ? 'bi-sort-up' : 'bi-sort-down';
  }

  open(id: string): void {
    this.router.navigate(['/app/submissions', id]);
  }

  exportCsv(): void {
    const head = ['Reference', 'Insured', 'LOB', 'State', 'Status', 'Triage', 'Appetite', 'TIV', 'Target premium', 'Broker', 'Received', 'SLA due'];
    const rows = this.items().map((s) => [
      s.reference, s.insuredName, s.lob, s.state, s.status, s.triageScore, s.appetiteFit, s.tiv, s.targetPremium,
      `${s.broker.name} (${s.broker.agency})`, s.receivedAt, s.slaDueAt,
    ]);
    const csv = [head, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `sense-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
