import { ChangeDetectionStrategy, Component, HostListener, input, output } from '@angular/core';

@Component({
  selector: 'sense-modal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="overlay" (click)="closed.emit()"></div>
    <div class="modal" role="dialog" aria-modal="true" [style.width.px]="width()">
      <header>
        <div class="grow">
          <h2>{{ title() }}</h2>
          @if (subtitle()) { <p class="muted small mt-4">{{ subtitle() }}</p> }
        </div>
        <button class="btn btn-ghost btn-icon" (click)="closed.emit()" aria-label="Close"><i class="bi bi-x-lg"></i></button>
      </header>
      <div class="content"><ng-content /></div>
      <ng-content select="[modal-footer]" />
    </div>
  `,
  styles: [
    `.modal{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);max-width:calc(100vw - 32px);max-height:calc(100vh - 48px);display:flex;flex-direction:column;background:var(--surface);border-radius:var(--radius-lg);box-shadow:var(--shadow-lg);z-index:1001;animation:modalIn .22s ease both}
     @keyframes modalIn{from{opacity:0;transform:translate(-50%,calc(-50% + 8px))}to{opacity:1;transform:translate(-50%,-50%)}}
     header{display:flex;align-items:flex-start;gap:12px;padding:18px 20px 12px}
     .content{padding:4px 20px 20px;overflow:auto}`,
  ],
})
export class ModalComponent {
  title = input('');
  subtitle = input('');
  width = input(560);
  closed = output<void>();
  @HostListener('document:keydown.escape') esc() {
    this.closed.emit();
  }
}

@Component({
  selector: 'sense-drawer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (backdrop()) { <div class="overlay" (click)="closed.emit()"></div> }
    <aside class="drawer" [style.width.px]="width()">
      <ng-content />
    </aside>
  `,
  styles: [
    `.drawer{position:fixed;top:0;right:0;bottom:0;max-width:100vw;background:var(--surface);border-left:1px solid var(--border);box-shadow:var(--shadow-lg);z-index:1001;display:flex;flex-direction:column;animation:slideIn .22s ease}
     @keyframes slideIn{from{transform:translateX(24px);opacity:0}to{transform:none;opacity:1}}`,
  ],
})
export class DrawerComponent {
  width = input(460);
  backdrop = input(true);
  closed = output<void>();
  @HostListener('document:keydown.escape') esc() {
    this.closed.emit();
  }
}
