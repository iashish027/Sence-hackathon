import { ChangeDetectionStrategy, Component, OnInit, computed, effect, inject, input, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ActionKind, ActionStatus } from '../../core/models';
import { ApprovalsStore } from '../../core/state/approvals.store';
import { ACTION_META } from '../../shared/meta';
import { AgoPipe } from '../../shared/pipes';
import { ActionReviewComponent } from '../../shared/ui/action-review.component';
import { ChannelPillComponent } from '../../shared/ui/badges.component';

@Component({
  selector: 'sense-approvals',
  standalone: true,
  imports: [NgClass, RouterLink, AgoPipe, ActionReviewComponent, ChannelPillComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h1>Approvals</h1>
          <p class="subtitle">Drafts prepared by Sense agents from Outlook, Teams and the workbench. Nothing is sent or committed until you approve.</p>
        </div>
        <div class="hitl"><i class="bi bi-shield-lock"></i><span><b>Human in the loop</b><br /><span class="xs muted">Every send / status change is approved and audited</span></span></div>
      </div>

      <div class="row-between wrap mb-12">
        <div class="tabs">
          @for (t of statusTabs; track t.id) {
            <button [class.active]="status() === t.id" (click)="status.set(t.id)">{{ t.label }} <span class="count">{{ counts()[t.id] }}</span></button>
          }
        </div>
        <div class="row wrap">
          <button class="chip" [class.active]="kind() === 'all'" (click)="kind.set('all')">All types</button>
          @for (k of kinds; track k) {
            <button class="chip" [class.active]="kind() === k" (click)="kind.set(k)"><i class="bi" [ngClass]="meta[k].icon"></i>{{ meta[k].label }}</button>
          }
        </div>
      </div>

      <div class="layout">
        <div class="list">
          @if (store.loading()) {
            @for (i of [1, 2, 3]; track i) { <div class="skeleton" style="height: 86px; margin-bottom: 8px"></div> }
          }
          @for (a of filtered(); track a.id) {
            <button class="item" [class.active]="a.id === selectedId()" (click)="selectedId.set(a.id)">
              <span class="kind" [ngClass]="meta[a.kind].pill"><i class="bi" [ngClass]="meta[a.kind].icon"></i></span>
              <span class="grow">
                <span class="row-between">
                  <span class="small strong truncate">{{ a.insuredName }}</span>
                  <span class="xs faint nowrap">{{ a.createdAt | ago }}</span>
                </span>
                <span class="xs muted d-block">{{ meta[a.kind].label }} · {{ a.submissionRef }}</span>
                <span class="row gap-4 mt-4">
                  <sense-channel [channel]="a.origin" />
                  @switch (a.status) {
                    @case ('pending') { <span class="pill pill-warning">Pending</span> }
                    @case ('sent') { <span class="pill pill-success">Sent</span> }
                    @case ('rejected') { <span class="pill pill-neutral">Rejected</span> }
                  }
                  <span class="xs faint ml-auto">{{ (a.confidence * 100).toFixed(0) }}%</span>
                </span>
              </span>
            </button>
          } @empty {
            @if (!store.loading()) {
              <div class="empty card"><i class="bi bi-check2-all"></i>Nothing here</div>
            }
          }
        </div>

        <div class="detail">
          @if (selected(); as a) {
            <div class="row-between mb-12">
              <a class="small" [routerLink]="['/app/submissions', a.submissionId]"><i class="bi bi-box-arrow-up-right"></i> Open {{ a.insuredName }}</a>
              <span class="xs faint">Created {{ a.createdAt | ago }} by {{ a.createdBy }}</span>
            </div>
            <sense-action-review [action]="a" />
          } @else {
            <div class="card empty"><i class="bi bi-hand-index"></i>Select a draft to review</div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [
    `.hitl{display:flex;gap:10px;align-items:center;padding:10px 14px;border-radius:12px;background:var(--success-50);font-size:13px}
     .hitl>.bi{font-size:22px;color:var(--success)}
     .tabs{border-bottom:none}
     .layout{display:grid;grid-template-columns:360px minmax(0,1fr);gap:16px;align-items:start}
     .list{display:flex;flex-direction:column;gap:8px;position:sticky;top:0}
     .item{display:flex;gap:10px;text-align:left;padding:12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);cursor:pointer;transition:border-color .15s,box-shadow .15s}
     .item:hover{border-color:var(--primary-200)}
     .item.active{border-color:var(--primary);box-shadow:0 0 0 3px var(--primary-50)}
     .kind{width:34px;height:34px;border-radius:10px;padding:0;justify-content:center;font-size:15px;flex-shrink:0}
     .d-block{display:block}.nowrap{white-space:nowrap}
     @media (max-width:1000px){.layout{grid-template-columns:1fr}.list{position:static}}`,
  ],
})
export class ApprovalsComponent implements OnInit {
  store = inject(ApprovalsStore);

  /** ?id= deep link */
  id = input<string | undefined>(undefined);

  readonly meta = ACTION_META;
  readonly kinds: ActionKind[] = ['quote', 'referral_note', 'decline_letter', 'info_request', 'broker_email'];
  readonly statusTabs: { id: ActionStatus | 'all'; label: string }[] = [
    { id: 'pending', label: 'Waiting for you' },
    { id: 'sent', label: 'Approved & sent' },
    { id: 'rejected', label: 'Rejected' },
    { id: 'all', label: 'All' },
  ];

  status = signal<ActionStatus | 'all'>('pending');
  kind = signal<ActionKind | 'all'>('all');
  selectedId = signal<string | null>(null);

  counts = computed(() => {
    const a = this.store.actions();
    return {
      pending: a.filter((x) => x.status === 'pending').length,
      sent: a.filter((x) => x.status === 'sent').length,
      rejected: a.filter((x) => x.status === 'rejected').length,
      all: a.length,
    } as Record<string, number>;
  });

  filtered = computed(() =>
    this.store
      .actions()
      .filter((a) => this.status() === 'all' || a.status === this.status())
      .filter((a) => this.kind() === 'all' || a.kind === this.kind()),
  );

  selected = computed(() => this.store.byId(this.selectedId() ?? '') ?? null);

  constructor() {
    // Deep link first; otherwise keep a valid selection. After approving, this auto-advances
    // to the next pending draft ("inbox zero" flow). The last one stays visible with its sent state.
    effect(() => {
      const deep = this.id();
      const list = this.filtered();
      const sel = this.selectedId();
      const deepAction = deep ? this.store.byId(deep) : undefined;
      if (deepAction && !sel) {
        this.selectedId.set(deep!);
        if (deepAction.status !== 'pending') this.status.set(deepAction.status);
      } else if (list.length && (!sel || !list.some((a) => a.id === sel))) {
        this.selectedId.set(list[0].id);
      }
    }, { allowSignalWrites: true });
  }

  ngOnInit(): void {
    if (!this.store.actions().length) this.store.refresh();
  }
}
