import { Injectable, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { SettingsApi } from '../api/api.contracts';
import { CurrentUser } from '../models';

@Injectable({ providedIn: 'root' })
export class SessionStore {
  private api = inject(SettingsApi);
  readonly user = signal<CurrentUser | null>(null);
  readonly tenant = environment.tenant;

  load(): void {
    if (!this.user()) this.api.currentUser().subscribe((u) => this.user.set(u));
  }
}

/** Opens the global "Ask Sense" side panel from anywhere, optionally with context. */
@Injectable({ providedIn: 'root' })
export class SensePanelService {
  readonly open = signal(false);
  readonly submissionId = signal<string | undefined>(undefined);
  readonly submissionLabel = signal<string | undefined>(undefined);
  readonly prefill = signal<string | undefined>(undefined);
  /** Bumped on every show() so the panel starts a fresh conversation. */
  readonly session = signal(0);

  show(opts: { submissionId?: string; submissionLabel?: string; prompt?: string } = {}): void {
    this.submissionId.set(opts.submissionId);
    this.submissionLabel.set(opts.submissionLabel);
    this.prefill.set(opts.prompt);
    this.session.update((n) => n + 1);
    this.open.set(true);
  }

  close(): void {
    this.open.set(false);
  }
}
