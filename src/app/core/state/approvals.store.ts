import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ActionsApi } from '../api/api.contracts';
import { ActionKind, AgentAction, Channel } from '../models';
import { ToastService } from './toast.service';

const KIND_LABEL: Record<ActionKind, string> = {
  quote: 'Quote',
  referral_note: 'Referral note',
  decline_letter: 'Decline letter',
  broker_email: 'Broker email',
  info_request: 'Info request',
  status_update: 'Status update',
};

/** Human-in-the-loop queue: every agent draft lands here until approved or rejected. */
@Injectable({ providedIn: 'root' })
export class ApprovalsStore {
  private api = inject(ActionsApi);
  private toast = inject(ToastService);

  readonly actions = signal<AgentAction[]>([]);
  readonly loading = signal(true);
  readonly busyId = signal<string | null>(null);
  readonly pending = computed(() => this.actions().filter((a) => a.status === 'pending'));
  readonly pendingCount = computed(() => this.pending().length);

  readonly kindLabel = KIND_LABEL;

  refresh(): void {
    this.api.list().subscribe((list) => {
      this.actions.set(list);
      this.loading.set(false);
    });
  }

  byId(id: string): AgentAction | undefined {
    return this.actions().find((a) => a.id === id);
  }

  /** Register an action produced elsewhere (e.g. streamed from the agent). */
  upsert(action: AgentAction): void {
    this.actions.update((l) => [action, ...l.filter((a) => a.id !== action.id)]);
  }

  request(kind: ActionKind, submissionId: string, origin: Channel = 'web'): Observable<AgentAction> {
    return this.api.request(kind, submissionId, origin).pipe(tap((a) => this.upsert(a)));
  }

  approve(id: string): void {
    this.busyId.set(id);
    this.api.approve(id).subscribe({
      next: (a) => {
        this.upsert(a);
        this.busyId.set(null);
        this.toast.success(`${KIND_LABEL[a.kind]} approved & sent`, a.effect);
      },
      error: () => {
        this.busyId.set(null);
        this.toast.error('Approval failed', 'Nothing was sent. Please retry.');
      },
    });
  }

  reject(id: string, reason?: string): void {
    this.busyId.set(id);
    this.api.reject(id, reason).subscribe((a) => {
      this.upsert(a);
      this.busyId.set(null);
      this.toast.info('Draft rejected', 'Sense will learn from this decision.');
    });
  }

  saveDraft(id: string, draft: AgentAction['draft']): void {
    this.api.updateDraft(id, draft).subscribe((a) => {
      this.upsert(a);
      this.toast.success('Draft updated');
    });
  }
}
