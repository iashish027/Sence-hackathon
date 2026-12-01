import { ChangeDetectionStrategy, Component, ElementRef, OnInit, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { Location, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AgentApi } from '../../core/api/api.contracts';
import { Conversation } from '../../core/models';
import { CHANNEL_META } from '../../shared/meta';
import { AgoPipe } from '../../shared/pipes';
import { ChatComponent } from '../../shared/ui/chat.component';

const COLLAPSED_KEY = 'sense.askSense.sidebarCollapsed';

function readCollapsed(): boolean {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === '1';
  } catch {
    return false;
  }
}

@Component({
  selector: 'sense-agent',
  standalone: true,
  imports: [NgClass, FormsModule, RouterLink, AgoPipe, ChatComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="agent" [class.collapsed]="collapsed()">
      @if (mobileOpen()) { <div class="overlay mobile-only" (click)="mobileOpen.set(false)"></div> }
      <aside class="convs" [class.open]="mobileOpen()">
        <!-- Collapsed rail (desktop) -->
        <div class="rail">
          <button class="btn btn-ghost btn-icon" (click)="setCollapsed(false)" title="Show chats" aria-label="Show chats"><i class="bi bi-layout-sidebar"></i></button>
          <button class="btn btn-ghost btn-icon" (click)="newChat()" title="New chat" aria-label="New chat"><i class="bi bi-plus-lg"></i></button>
          <button class="btn btn-ghost btn-icon" (click)="openSearch()" title="Search chats" aria-label="Search chats"><i class="bi bi-search"></i></button>
        </div>

        <!-- Full sidebar -->
        <div class="full">
          <div class="convs-head">
            <div class="row">
              <button class="btn btn-primary grow" (click)="newChat()"><i class="bi bi-plus-lg"></i>New chat</button>
              <button class="btn btn-ghost btn-icon desktop-only" (click)="setCollapsed(true)" title="Hide chats" aria-label="Hide chats"><i class="bi bi-layout-sidebar-inset"></i></button>
              <button class="btn btn-ghost btn-icon mobile-only" (click)="mobileOpen.set(false)" title="Close" aria-label="Close chats"><i class="bi bi-x-lg"></i></button>
            </div>
            <div class="input-icon mt-12">
              <i class="bi bi-search"></i>
              <input #searchEl class="input" placeholder="Search chats" [ngModel]="filter()" (ngModelChange)="filter.set($event)" />
            </div>
          </div>
          <div class="list">
            <div class="eyebrow px">Recent</div>
            @for (c of filtered(); track c.id) {
              <a class="conv" [routerLink]="['/app/sense', c.id]" [class.active]="c.id === activeId()" (click)="mobileOpen.set(false)">
                <i class="bi" [ngClass]="channelMeta[c.channel].icon" [title]="'Started in ' + channelMeta[c.channel].label"></i>
                <span class="grow">
                  <span class="small d-block truncate">{{ c.title }}</span>
                  <span class="xs faint">{{ c.updatedAt | ago }} · {{ channelMeta[c.channel].label }}</span>
                </span>
                <button class="del" title="Delete" (click)="$event.preventDefault(); $event.stopPropagation(); remove(c.id)"><i class="bi bi-trash3"></i></button>
              </a>
            } @empty {
              <div class="xs faint px">No conversations</div>
            }
          </div>
        </div>
      </aside>

      <section class="main">
        <header class="chat-head">
          <button class="btn btn-ghost btn-icon mobile-only" (click)="mobileOpen.set(true)" title="Show chats" aria-label="Show chats"><i class="bi bi-layout-sidebar"></i></button>
          <span class="sense-mark" style="width: 30px; height: 30px"><i class="bi bi-stars"></i></span>
          <div class="grow">
            <div class="strong">{{ current()?.title ?? 'Ask Sense' }}</div>
            <div class="xs muted">Your underwriting assistant · works across submissions, guidelines, rating, Outlook &amp; Teams</div>
          </div>
          <a class="btn btn-sm" routerLink="/app/approvals"><i class="bi bi-shield-check"></i>Approvals</a>
        </header>
        <sense-chat class="chat" [conversationId]="activeId()" (conversationCreated)="onCreated($event)" (messageSent)="touch()" />
      </section>
    </div>
  `,
  styles: [
    `:host{display:block;height:100%}
     .agent{display:grid;grid-template-columns:280px 1fr;height:100%;transition:grid-template-columns .2s ease}
     .agent.collapsed{grid-template-columns:56px 1fr}
     .convs{border-right:1px solid var(--border);background:var(--surface);display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hidden}
     .full{display:flex;flex-direction:column;min-height:0;flex:1;width:280px}
     .rail{display:none;flex-direction:column;align-items:center;gap:6px;padding:14px 0}
     .agent.collapsed .full{display:none}
     .agent.collapsed .rail{display:flex}
     .mobile-only{display:none}
     .convs-head{padding:16px;border-bottom:1px solid var(--border)}
     .list{flex:1;overflow-y:auto;padding:12px 8px}
     .px{padding:0 8px 6px}
     .conv{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:9px;color:var(--text);text-decoration:none}
     .conv:hover{background:var(--surface-3);text-decoration:none}
     .conv.active{background:var(--primary-50)}
     .conv>.bi{color:var(--text-3)}
     .conv.active>.bi{color:var(--primary)}
     .d-block{display:block}
     .del{opacity:0;background:none;border:none;color:var(--text-3);cursor:pointer;padding:2px}
     .conv:hover .del{opacity:1}
     .del:hover{color:var(--danger)}
     .main{display:flex;flex-direction:column;min-height:0;background:var(--bg)}
     .chat-head{display:flex;align-items:center;gap:10px;padding:12px 20px;border-bottom:1px solid var(--border);background:var(--surface)}
     .chat{flex:1;min-height:0}
     @media (max-width:900px){
       .agent,.agent.collapsed{grid-template-columns:1fr}
       .convs{position:fixed;top:0;bottom:0;left:0;width:280px;z-index:1001;box-shadow:var(--shadow-lg);transform:translateX(-100%);transition:transform .2s ease}
       .convs.open{transform:none}
       .agent.collapsed .full{display:flex}
       .agent.collapsed .rail{display:none}
       .mobile-only{display:inline-flex}
       .overlay.mobile-only{display:block}
       .desktop-only{display:none}
     }`,
  ],
})
export class AgentComponent implements OnInit {
  private api = inject(AgentApi);
  private router = inject(Router);
  private location = inject(Location);

  /** Route param :conversationId */
  conversationId = input<string | undefined>(undefined);

  readonly channelMeta = CHANNEL_META;
  /** Active conversation: follows the route, but can be set locally without re-navigating. */
  activeId = signal<string | undefined>(undefined);
  conversations = signal<Conversation[]>([]);
  filter = signal('');
  filtered = computed(() => {
    const f = this.filter().toLowerCase();
    return this.conversations().filter((c) => !f || c.title.toLowerCase().includes(f));
  });
  current = computed(() => this.conversations().find((c) => c.id === this.activeId()));
  /** Desktop: chats sidebar collapsed to an icon rail (remembered per browser). */
  collapsed = signal(readCollapsed());
  /** Small screens: chats sidebar open as a drawer. */
  mobileOpen = signal(false);
  private searchEl = viewChild<ElementRef<HTMLInputElement>>('searchEl');

  constructor() {
    effect(() => this.activeId.set(this.conversationId()), { allowSignalWrites: true });
  }

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.api.conversations().subscribe((c) => this.conversations.set(c));
  }

  setCollapsed(value: boolean): void {
    this.collapsed.set(value);
    try {
      localStorage.setItem(COLLAPSED_KEY, value ? '1' : '0');
    } catch {
      /* storage unavailable: keep the in-memory state */
    }
  }

  openSearch(): void {
    this.setCollapsed(false);
    setTimeout(() => this.searchEl()?.nativeElement.focus());
  }

  newChat(): void {
    this.mobileOpen.set(false);
    this.activeId.set(undefined);
    this.router.navigate(['/app/sense']).then(() => this.location.replaceState('/app/sense'));
  }

  onCreated(c: Conversation): void {
    this.conversations.update((l) => [c, ...l]);
    // Keep the chat mounted (it is mid-stream): update the URL without a router navigation.
    this.activeId.set(c.id);
    this.location.replaceState(`/app/sense/${c.id}`);
  }

  touch(): void {
    setTimeout(() => this.refresh(), 600);
  }

  remove(id: string): void {
    this.api.remove(id).subscribe(() => {
      this.conversations.update((l) => l.filter((c) => c.id !== id));
      if (id === this.activeId()) this.newChat();
    });
  }
}
