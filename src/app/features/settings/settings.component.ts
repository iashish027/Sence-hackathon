import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';
import { SettingsApi } from '../../core/api/api.contracts';
import { AppetiteGuideline, IntegrationStatus, LineOfBusiness } from '../../core/models';
import { SessionStore } from '../../core/state/session.store';
import { ToastService } from '../../core/state/toast.service';
import { MockDb } from '../../core/api/mock/mock-db';
import { AgoPipe, MoneyPipe } from '../../shared/pipes';

type Tab = 'integrations' | 'guidelines' | 'workspace';

const INTEGRATION_ICONS: Record<IntegrationStatus['id'], string> = {
  outlook: 'bi-microsoft',
  teams: 'bi-microsoft-teams',
  policy_admin: 'bi-journal-check',
  rater: 'bi-calculator',
  cat_model: 'bi-tornado',
  data_enrichment: 'bi-globe2',
};

const LOBS: LineOfBusiness[] = [
  'Commercial Property',
  'General Liability',
  'Workers Compensation',
  'Commercial Auto',
  'Cyber',
  'Inland Marine',
  'Umbrella',
];

@Component({
  selector: 'sense-settings',
  standalone: true,
  imports: [NgClass, FormsModule, AgoPipe, MoneyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent implements OnInit {
  private api = inject(SettingsApi);
  private toast = inject(ToastService);
  private mockDb = inject(MockDb);
  session = inject(SessionStore);

  readonly env = environment;
  readonly icons = INTEGRATION_ICONS;
  readonly lobs = LOBS;

  readonly tab = signal<Tab>('integrations');
  readonly integrations = signal<IntegrationStatus[]>([]);
  readonly guidelines = signal<AppetiteGuideline[]>([]);
  readonly loadingIntegrations = signal(true);
  readonly busy = signal<string | null>(null);
  readonly lobFilter = signal<LineOfBusiness | 'all'>('all');

  readonly connectedCount = computed(() => this.integrations().filter((i) => i.connected).length);

  readonly guidelineGroups = computed(() => {
    const f = this.lobFilter();
    const list = this.guidelines().filter((g) => f === 'all' || g.lob === f);
    const groups = new Map<LineOfBusiness, AppetiteGuideline[]>();
    list.forEach((g) => groups.set(g.lob, [...(groups.get(g.lob) ?? []), g]));
    return [...groups.entries()].map(([lob, items]) => ({ lob, items }));
  });

  newRule: { lob: LineOfBusiness; rule: string; type: 'hard' | 'soft' } = { lob: 'Commercial Property', rule: '', type: 'soft' };

  ngOnInit(): void {
    this.session.load();
    this.api.integrations().subscribe((list) => {
      this.integrations.set(list);
      this.loadingIntegrations.set(false);
    });
    this.api.guidelines().subscribe((g) => this.guidelines.set(g));
  }

  toggleConnection(i: IntegrationStatus): void {
    this.busy.set(i.id);
    const call = i.connected ? this.api.disconnect(i.id) : this.api.connect(i.id);
    call.subscribe({
      next: (updated) => {
        this.integrations.update((l) => l.map((x) => (x.id === updated.id ? updated : x)));
        this.busy.set(null);
        if (updated.connected) this.toast.success(`${updated.name} connected`, 'In production this opens the Microsoft / vendor consent flow.');
        else this.toast.info(`${updated.name} disconnected`);
      },
      error: () => {
        this.busy.set(null);
        this.toast.error(`Could not update ${i.name}`);
      },
    });
  }

  toggleGuideline(g: AppetiteGuideline): void {
    const updated = { ...g, enabled: !g.enabled };
    this.guidelines.update((l) => l.map((x) => (x.id === g.id ? updated : x)));
    this.api.updateGuideline(updated).subscribe();
  }

  addRule(): void {
    const rule = this.newRule.rule.trim();
    if (!rule) return;
    const g: AppetiteGuideline = { id: 'g_' + Date.now().toString(36), lob: this.newRule.lob, rule, type: this.newRule.type, enabled: true };
    this.api.updateGuideline(g).subscribe((saved) => {
      this.guidelines.update((l) => [...l, saved]);
      this.toast.success('Guideline added', 'Sense will apply it to new submissions in the appetite check.');
    });
    this.newRule = { ...this.newRule, rule: '' };
  }

  /** Mock mode only: clears the session snapshot and reloads seeded dummy data. */
  resetDemo(): void {
    this.mockDb.reset();
  }
}
