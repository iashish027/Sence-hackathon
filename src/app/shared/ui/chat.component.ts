import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription, Observable, of, switchMap } from 'rxjs';
import { AgentApi } from '../../core/api/api.contracts';
import { SUGGESTED_PROMPTS } from '../../core/mock-data/conversations.data';
import { AgentContext, ChatMessage, Channel, Conversation } from '../../core/models';
import { ApprovalsStore } from '../../core/state/approvals.store';
import { ToastService } from '../../core/state/toast.service';
import { MarkdownPipe } from '../pipes';
import { ActionReviewComponent } from './action-review.component';

/**
 * Claude-style agent chat: streamed answers, visible tool steps, citations and
 * inline human-in-the-loop action cards. Reused by the Sense page, the global
 * side panel, the submission copilot and the Teams preview.
 */
@Component({
  selector: 'sense-chat',
  standalone: true,
  imports: [FormsModule, RouterLink, MarkdownPipe, ActionReviewComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
})
export class ChatComponent implements AfterViewChecked {
  private api = inject(AgentApi);
  private approvals = inject(ApprovalsStore);
  private toast = inject(ToastService);
  private destroyRef = inject(DestroyRef);

  conversationId = input<string | undefined>(undefined);
  submissionId = input<string | undefined>(undefined);
  submissionLabel = input<string | undefined>(undefined);
  channel = input<Channel>('web');
  compact = input(false);
  prefill = input<string | undefined>(undefined);
  placeholder = input('Ask Sense anything, or tell it what to do…');

  conversationCreated = output<Conversation>();
  messageSent = output<void>();

  readonly messages = signal<ChatMessage[]>([]);
  readonly streaming = signal(false);
  readonly loading = signal(false);
  readonly suggestions = SUGGESTED_PROMPTS;
  readonly empty = computed(() => !this.loading() && this.messages().length === 0);
  text = '';

  private convId: string | undefined;
  private sub?: Subscription;
  private scroller = viewChild<ElementRef<HTMLDivElement>>('scroller');
  private inputEl = viewChild<ElementRef<HTMLTextAreaElement>>('inputEl');
  private shouldScroll = false;

  constructor() {
    effect(() => {
      const id = this.conversationId();
      untracked(() => this.load(id));
    }, { allowSignalWrites: true });
    effect(() => {
      const p = this.prefill();
      if (p) untracked(() => {
        this.text = p;
        setTimeout(() => this.inputEl()?.nativeElement.focus());
      });
    }, { allowSignalWrites: true });
    this.destroyRef.onDestroy(() => this.sub?.unsubscribe());
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      const el = this.scroller()?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
      this.shouldScroll = false;
    }
  }

  action(id: string) {
    return this.approvals.byId(id);
  }

  /** When chatting in a submission's context, point the sample prompts at that submission. */
  promptFor(prompt: string): string {
    const label = this.submissionLabel();
    if (!label) return prompt;
    return prompt.replace(/Harborview Cold Storage|Bayou Petrochem|Meridian Tech Campus|Lakeshore Logistics/, label);
  }

  private load(id: string | undefined): void {
    if (id && id === this.convId) return; // conversation this chat just created
    this.sub?.unsubscribe();
    this.streaming.set(false);
    this.convId = id;
    if (!id) {
      this.messages.set([]);
      return;
    }
    this.loading.set(true);
    this.api.conversation(id).subscribe((c) => {
      this.messages.set(c?.messages ?? []);
      this.loading.set(false);
      this.shouldScroll = true;
    });
  }

  onKey(e: KeyboardEvent): void {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.send();
    }
  }

  send(prompt?: string): void {
    const text = (prompt ?? this.text).trim();
    if (!text || this.streaming()) return;
    this.text = '';
    const ctx: AgentContext = { channel: this.channel(), submissionId: this.submissionId() };
    const now = new Date().toISOString();
    const assistant: ChatMessage = { id: 'pending', role: 'assistant', content: '', at: now, steps: [], streaming: true, citations: [], actionIds: [] };
    this.messages.update((m) => [...m, { id: 'u' + Date.now(), role: 'user', content: text, at: now }, assistant]);
    this.streaming.set(true);
    this.shouldScroll = true;
    this.messageSent.emit();

    const conv$: Observable<string> = this.convId
      ? of(this.convId)
      : this.api.create(ctx).pipe(
          switchMap((c) => {
            this.convId = c.id;
            this.conversationCreated.emit(c);
            return of(c.id);
          }),
        );

    this.sub = conv$.pipe(switchMap((id) => this.api.send(id, text, ctx))).subscribe({
      next: (ev) => {
        this.patchLast((m) => {
          switch (ev.type) {
            case 'step': {
              const steps = [...(m.steps ?? [])];
              const i = steps.findIndex((s) => s.id === ev.step.id);
              if (i >= 0) steps[i] = ev.step;
              else steps.push(ev.step);
              return { ...m, steps };
            }
            case 'token':
              return { ...m, content: m.content + ev.text };
            case 'citation':
              return { ...m, citations: [...(m.citations ?? []), ev.citation] };
            case 'action':
              this.approvals.upsert(ev.action);
              return { ...m, actionIds: [...(m.actionIds ?? []), ev.action.id] };
            case 'done':
              return { ...m, id: ev.messageId, streaming: false };
          }
        });
        this.shouldScroll = true;
      },
      error: () => {
        this.patchLast((m) => ({ ...m, streaming: false, content: m.content || '_Sense could not complete this request._' }));
        this.streaming.set(false);
        this.toast.error('Agent error', 'The request failed. Please try again.');
      },
      complete: () => {
        this.patchLast((m) => ({ ...m, streaming: false }));
        this.streaming.set(false);
      },
    });
  }

  stop(): void {
    this.sub?.unsubscribe();
    this.patchLast((m) => ({ ...m, streaming: false }));
    this.streaming.set(false);
  }

  private patchLast(fn: (m: ChatMessage) => ChatMessage): void {
    this.messages.update((list) => {
      const copy = [...list];
      copy[copy.length - 1] = fn(copy[copy.length - 1]);
      return copy;
    });
  }
}
