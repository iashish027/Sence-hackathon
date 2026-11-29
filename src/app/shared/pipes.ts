import { Pipe, PipeTransform } from '@angular/core';
import { renderMarkdown } from './markdown';

/** "5m ago", "3h ago", "in 4h", "2d ago". */
@Pipe({ name: 'ago', standalone: true, pure: false })
export class AgoPipe implements PipeTransform {
  transform(iso: string | undefined | null): string {
    if (!iso) return '—';
    const diff = Date.now() - new Date(iso).getTime();
    const future = diff < 0;
    const abs = Math.abs(diff);
    const m = Math.round(abs / 60000);
    let s: string;
    if (m < 1) return 'just now';
    if (m < 60) s = `${m}m`;
    else if (m < 60 * 24) s = `${Math.round(m / 60)}h`;
    else if (m < 60 * 24 * 30) s = `${Math.round(m / 1440)}d`;
    else return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return future ? `in ${s}` : `${s} ago`;
  }
}

/** money:'compact' -> $48.2M ; money -> $48,200,000 */
@Pipe({ name: 'money', standalone: true })
export class MoneyPipe implements PipeTransform {
  transform(v: number | undefined | null, mode: 'full' | 'compact' = 'full'): string {
    if (v === undefined || v === null || isNaN(v)) return '—';
    if (mode === 'compact') {
      if (Math.abs(v) >= 1e9) return `$${(v / 1e9).toFixed(1)}B`;
      if (Math.abs(v) >= 1e6) return `$${(v / 1e6).toFixed(1)}M`;
      if (Math.abs(v) >= 1e3) return `$${Math.round(v / 1e3)}K`;
    }
    return '$' + Math.round(v).toLocaleString('en-US');
  }
}

/** Hours until an ISO date (negative when overdue). */
@Pipe({ name: 'hoursUntil', standalone: true, pure: false })
export class HoursUntilPipe implements PipeTransform {
  transform(iso: string): number {
    return Math.round((new Date(iso).getTime() - Date.now()) / 3600_000);
  }
}

@Pipe({ name: 'md', standalone: true })
export class MarkdownPipe implements PipeTransform {
  transform(src: string | undefined | null): string {
    return renderMarkdown(src ?? '');
  }
}

@Pipe({ name: 'pct', standalone: true })
export class PercentPipe implements PipeTransform {
  transform(v: number | undefined | null, digits = 0): string {
    if (v === undefined || v === null) return '—';
    return `${(v * 100).toFixed(digits)}%`;
  }
}

export const SHARED_PIPES = [AgoPipe, MoneyPipe, HoursUntilPipe, MarkdownPipe, PercentPipe] as const;
