import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';
import { Toast, ToastService } from '../core/state/toast.service';

@Component({
  selector: 'sense-toast-host',
  standalone: true,
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="host" aria-live="polite">
      @for (t of toasts.toasts(); track t.id) {
        <div class="toast fade-up" [ngClass]="t.kind" (click)="open(t)" [class.clickable]="!!t.route">
          <i class="bi ic" [ngClass]="t.icon ?? 'bi-bell'"></i>
          <div class="grow">
            <div class="row gap-4">
              <span class="strong small">{{ t.title }}</span>
              @if (t.channel === 'teams') { <span class="pill pill-teams xs ml-auto"><i class="bi bi-microsoft-teams"></i>Also in Teams</span> }
              @if (t.channel === 'outlook') { <span class="pill pill-outlook xs ml-auto"><i class="bi bi-microsoft"></i>Also in Outlook</span> }
            </div>
            @if (t.body) { <div class="xs muted mt-4">{{ t.body }}</div> }
          </div>
          <button class="x" (click)="$event.stopPropagation(); toasts.dismiss(t.id)" aria-label="Dismiss"><i class="bi bi-x"></i></button>
        </div>
      }
    </div>
  `,
  styles: [
    `.host{position:fixed;right:20px;bottom:20px;display:flex;flex-direction:column;gap:10px;z-index:2000;width:380px;max-width:calc(100vw - 40px)}
     .toast{display:flex;gap:10px;align-items:flex-start;background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--primary);border-radius:12px;box-shadow:var(--shadow-lg);padding:12px 12px 12px 14px}
     .toast.clickable{cursor:pointer}
     .toast.success{border-left-color:var(--success)} .toast.success .ic{color:var(--success)}
     .toast.error{border-left-color:var(--danger)} .toast.error .ic{color:var(--danger)}
     .toast.warning{border-left-color:var(--warning)} .toast.warning .ic{color:var(--warning)}
     .toast.nudge{border-left-color:var(--teams)} .toast.nudge .ic{color:var(--teams)}
     .ic{font-size:17px;color:var(--primary);margin-top:1px}
     .x{background:none;border:none;color:var(--text-3);cursor:pointer;font-size:18px;line-height:1;padding:0}`,
  ],
})
export class ToastHostComponent {
  toasts = inject(ToastService);
  private router = inject(Router);

  open(t: Toast): void {
    if (!t.route) return;
    this.router.navigateByUrl(t.route);
    this.toasts.dismiss(t.id);
  }
}
