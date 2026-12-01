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
import { AgentContext, ChatAttachment, ChatMessage, Channel, Conversation } from '../../core/models';

/** A file in the composer: uploading, or uploaded and ready to send. */
interface PendingFile {
  key: string;
  name: string;
  size: number;
  contentType: string;
  status: 'uploading' | 'ready';
  id?: string;
}

const MAX_FILES = 10;
const MAX_FILE_BYTES = 25 * 1024 * 1024;
import { ApprovalsStore } from '../../core/state/approvals.store';
import { ToastService } from '../../core/state/toast.service';
import { MarkdownPipe } from '../pipes';
import { ActionReviewComponent } from './action-review.component';

/**
 * Claude-style agent chat: streamed answers, visible tool steps, citations and
 * inline human-in-the-loop action cards. Reused by the Sense page, the global
 * side panel, the submission copilot and the Teams view.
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
  readonly files = signal<PendingFile[]>([]);
  readonly uploading = computed(() => this.files().some((f) => f.status === 'uploading'));
  readonly webSearch = signal(false);
  readonly dragging = signal(false);
  readonly accept = '.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.eml,.msg,.png,.jpg,.jpeg';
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

  /* ------------------------------------------------------------ attachments */

  onFilePicked(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files) this.addFiles(input.files);
    input.value = ''; // allow picking the same file again
  }

  onDragOver(e: DragEvent): void {
    if (!e.dataTransfer?.types.includes('Files') || this.streaming()) return;
    e.preventDefault();
    this.dragging.set(true);
  }

  onDragLeave(e: DragEvent): void {
    // dragleave also fires when moving onto a child element; only clear when leaving the box itself
    const box = e.currentTarget as HTMLElement;
    if (!box.contains(e.relatedTarget as Node | null)) this.dragging.set(false);
  }

  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.dragging.set(false);
    if (e.dataTransfer?.files.length && !this.streaming()) this.addFiles(e.dataTransfer.files);
  }

  addFiles(list: FileList): void {
    const room = MAX_FILES - this.files().length;
    const picked = Array.from(list);
    if (picked.length > room) this.toast.error('Too many files', `You can attach up to ${MAX_FILES} files per message.`);
    for (const file of picked.slice(0, Math.max(room, 0))) {
      if (file.size > MAX_FILE_BYTES) {
        this.toast.error('File too large', `${file.name} is over 25 MB.`);
        continue;
      }
      const key = `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 8)}`;
      this.files.update((f) => [...f, { key, name: file.name, size: file.size, contentType: file.type, status: 'uploading' }]);
      this.api.upload(file).subscribe({
        next: (att) =>
          this.files.update((f) => f.map((p) => (p.key === key ? { ...p, id: att.id, contentType: att.contentType, status: 'ready' } : p))),
        error: () => {
          this.removeFile(key);
          this.toast.error('Upload failed', `${file.name} could not be uploaded. Please try again.`);
        },
      });
    }
  }

  removeFile(key: string): void {
    this.files.update((f) => f.filter((p) => p.key !== key));
  }

  canSend(): boolean {
    return !this.streaming() && !this.uploading() && (!!this.text.trim() || this.files().length > 0);
  }

  fileIcon(name: string): string {
    const ext = name.split('.').pop()?.toLowerCase() ?? '';
    if (ext === 'pdf') return 'bi-file-earmark-pdf';
    if (['xls', 'xlsx', 'csv'].includes(ext)) return 'bi-file-earmark-spreadsheet';
    if (['doc', 'docx'].includes(ext)) return 'bi-file-earmark-word';
    if (['png', 'jpg', 'jpeg'].includes(ext)) return 'bi-file-earmark-image';
    if (['eml', 'msg'].includes(ext)) return 'bi-envelope';
    return 'bi-file-earmark-text';
  }

  fileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  }

  /* ------------------------------------------------------------------- send */

  send(prompt?: string): void {
    if (this.streaming() || this.uploading()) return;
    const ready = this.files().filter((f) => f.status === 'ready' && f.id);
    const attachments: ChatAttachment[] = ready.map((f) => ({ id: f.id!, name: f.name, size: f.size, contentType: f.contentType }));
    const text = (prompt ?? this.text).trim() || (attachments.length ? `Review the attached file${attachments.length > 1 ? 's' : ''}.` : '');
    if (!text) return;
    this.text = '';
    this.files.set([]);
    const webSearch = this.webSearch();
    const ctx: AgentContext = {
      channel: this.channel(),
      submissionId: this.submissionId(),
      attachmentIds: attachments.length ? attachments.map((a) => a.id) : undefined,
      webSearch: webSearch || undefined,
    };
    const now = new Date().toISOString();
    const assistant: ChatMessage = { id: 'pending', role: 'assistant', content: '', at: now, steps: [], streaming: true, citations: [], actionIds: [] };
    const user: ChatMessage = {
      id: 'u' + Date.now(), role: 'user', content: text, at: now,
      attachments: attachments.length ? attachments : undefined, webSearch: webSearch || undefined,
    };
    this.messages.update((m) => [...m, user, assistant]);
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
