import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TeamsApi } from '../../core/api/api.contracts';
import { TeamsCard, TeamsChat, TeamsMessage } from '../../core/models';
import { ApprovalsStore } from '../../core/state/approvals.store';
import { ToastService } from '../../core/state/toast.service';
import { AgoPipe } from '../../shared/pipes';
import { ActionReviewComponent } from '../../shared/ui/action-review.component';
import { ChatComponent } from '../../shared/ui/chat.component';

type CardAction = NonNullable<TeamsCard['actions']>[number];

/**
 * Teams view inside the Sense workspace: the user's Teams chats (via Graph) shown next to
 * Sense nudges and approval cards. Approvals are handled here, not in the Teams client.
 * In production: Graph /me/chats and /chats/{id}/messages (delegated).
 */
@Component({
  selector: 'sense-teams',
  standalone: true,
  imports: [NgClass, FormsModule, AgoPipe, ActionReviewComponent, ChatComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.scss',
})
export class TeamsComponent implements OnInit {
  private api = inject(TeamsApi);
  private router = inject(Router);
  private toast = inject(ToastService);
  approvals = inject(ApprovalsStore);

  readonly chats = signal<TeamsChat[]>([]);
  readonly loading = signal(true);
  readonly selectedId = signal<string>('tc_sense');
  readonly selected = computed(() => this.chats().find((c) => c.id === this.selectedId()));
  /** Approval ids created from card buttons, rendered as new bot cards per chat. */
  readonly createdActions = signal<Record<string, string[]>>({});
  readonly preparing = signal(false);
  text = '';

  readonly rail = [
    { icon: 'bi-bell', label: 'Activity' },
    { icon: 'bi-chat-dots-fill', label: 'Chat', active: true },
    { icon: 'bi-people', label: 'Teams' },
    { icon: 'bi-calendar3', label: 'Calendar' },
    { icon: 'bi-stars', label: 'Sense', app: true },
  ];

  ngOnInit(): void {
    this.api.chats().subscribe((c) => {
      this.chats.set(c);
      this.loading.set(false);
    });
  }

  select(id: string): void {
    this.selectedId.set(id);
    this.chats.update((list) => list.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  }

  initials(name: string): string {
    return name.split(' ').map((p) => p[0]).join('').slice(0, 2);
  }

  createdFor(chatId: string): string[] {
    return this.createdActions()[chatId] ?? [];
  }

  actionStatus(actionId: string): string | undefined {
    return this.approvals.byId(actionId)?.status;
  }

  onCardAction(btn: CardAction, chat: TeamsChat): void {
    if (btn.actionId) {
      const status = this.actionStatus(btn.actionId);
      if (status && status !== 'pending') return;
      this.approvals.approve(btn.actionId);
      return;
    }
    if (btn.route) {
      this.router.navigateByUrl(btn.route);
      return;
    }
    if (btn.label.includes('Prepare')) {
      this.preparing.set(true);
      this.approvals.request('quote', 'sub_northwind', 'teams').subscribe({
        next: (a) => {
          this.preparing.set(false);
          this.createdActions.update((m) => ({ ...m, [chat.id]: [...(m[chat.id] ?? []), a.id] }));
          this.toast.info('Sense prepared a draft', 'Review and approve it right in the chat.');
        },
        error: () => this.preparing.set(false),
      });
      return;
    }
    this.toast.info(`"${btn.label}" sent`, 'In production this calls the Sense API to carry out the action.');
  }

  send(chat: TeamsChat): void {
    const text = this.text.trim();
    if (!text) return;
    this.text = '';
    this.api.send(chat.id, text).subscribe((msg: TeamsMessage) => {
      this.chats.update((list) =>
        list.map((c) => (c.id === chat.id ? { ...c, preview: text, updatedAt: msg.at, messages: [...c.messages.filter((m) => m.id !== msg.id), msg] } : c)),
      );
    });
  }

  onKey(e: KeyboardEvent, chat: TeamsChat): void {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.send(chat);
    }
  }
}
