import { ChangeDetectionStrategy, Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ApprovalsStore } from '../core/state/approvals.store';
import { ICONS, NudgeCenterStore } from '../core/state/nudge-center.store';
import { SensePanelService, SessionStore } from '../core/state/session.store';
import { AgoPipe } from '../shared/pipes';
import { ChatComponent } from '../shared/ui/chat.component';
import { DrawerComponent } from '../shared/ui/overlay.component';
import { ToastHostComponent } from './toast-host.component';
import { environment } from '../../environments/environment';

interface NavItem {
  path: string;
  label: string;
  icon: string;
  badge?: () => number;
}

@Component({
  selector: 'sense-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgClass, FormsModule, AgoPipe, ChatComponent, DrawerComponent, ToastHostComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent implements OnInit {
  session = inject(SessionStore);
  nudges = inject(NudgeCenterStore);
  approvals = inject(ApprovalsStore);
  panel = inject(SensePanelService);
  private router = inject(Router);

  readonly icons = ICONS;
  readonly tenant = environment.tenant;
  readonly mockMode = environment.useMockApi;
  collapsed = signal(false);
  bellOpen = signal(false);
  userOpen = signal(false);
  search = '';

  readonly nav: NavItem[] = [
    { path: '/app/dashboard', label: 'Dashboard', icon: 'bi-grid-1x2' },
    { path: '/app/inbox', label: 'Inbox', icon: 'bi-envelope-paper' },
    { path: '/app/submissions', label: 'Submissions', icon: 'bi-folder2-open' },
    { path: '/app/sense', label: 'Ask Sense', icon: 'bi-stars' },
    { path: '/app/approvals', label: 'Approvals', icon: 'bi-shield-check', badge: () => this.approvals.pendingCount() },
    { path: '/app/nudges', label: 'Nudges', icon: 'bi-bell', badge: () => this.nudges.unreadCount() },
    { path: '/app/teams', label: 'Teams', icon: 'bi-microsoft-teams' },
  ];

  latestNudges = computed(() => this.nudges.visible().slice(0, 6));

  ngOnInit(): void {
    this.session.load();
    this.nudges.start();
    this.approvals.refresh();
  }

  doSearch(): void {
    this.router.navigate(['/app/submissions'], { queryParams: { q: this.search || null } });
  }

  openNudge(id: string, submissionId?: string): void {
    this.nudges.markRead(id);
    this.bellOpen.set(false);
    this.router.navigateByUrl(submissionId ? `/app/submissions/${submissionId}` : '/app/nudges');
  }

  newPanelChat(): void {
    this.panel.show();
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.panel.open() ? this.panel.close() : this.panel.show();
    }
  }

  @HostListener('document:click')
  closeMenus(): void {
    this.bellOpen.set(false);
    this.userOpen.set(false);
  }
}
