import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: number;
  kind: 'success' | 'error' | 'info' | 'warning' | 'nudge';
  title: string;
  body?: string;
  icon?: string;
  route?: string;
  channel?: 'teams' | 'outlook' | 'web';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private seq = 0;
  readonly toasts = signal<Toast[]>([]);

  show(t: Omit<Toast, 'id'>, ttl = 5000): void {
    const toast = { ...t, id: ++this.seq };
    this.toasts.update((l) => [...l.slice(-3), toast]);
    setTimeout(() => this.dismiss(toast.id), ttl);
  }

  success(title: string, body?: string): void {
    this.show({ kind: 'success', title, body, icon: 'bi-check-circle-fill' });
  }

  error(title: string, body?: string): void {
    this.show({ kind: 'error', title, body, icon: 'bi-exclamation-octagon-fill' }, 7000);
  }

  info(title: string, body?: string): void {
    this.show({ kind: 'info', title, body, icon: 'bi-info-circle-fill' });
  }

  dismiss(id: number): void {
    this.toasts.update((l) => l.filter((t) => t.id !== id));
  }
}
