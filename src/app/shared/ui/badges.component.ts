import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgClass } from '@angular/common';
import { AppetiteFit, Channel, SubmissionStatus, TriageBand } from '../../core/models';
import { APPETITE_META, BAND_META, CHANNEL_META, STATUS_META } from '../meta';

@Component({
  selector: 'sense-status',
  standalone: true,
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="pill" [ngClass]="m().pill"><i class="bi" [ngClass]="m().icon"></i>{{ m().label }}</span>`,
})
export class StatusPillComponent {
  status = input.required<SubmissionStatus>();
  m = computed(() => STATUS_META[this.status()]);
}

@Component({
  selector: 'sense-appetite',
  standalone: true,
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="pill" [ngClass]="m().pill"><i class="bi" [ngClass]="m().icon"></i>{{ m().label }}</span>`,
})
export class AppetitePillComponent {
  fit = input.required<AppetiteFit>();
  m = computed(() => APPETITE_META[this.fit()]);
}

@Component({
  selector: 'sense-triage',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="tri" [title]="m().label + ' — triage score ' + score()">
      <span class="bar"><span [style.width.%]="score()" [style.background]="m().color"></span></span>
      <span class="num strong">{{ score() }}</span>
    </span>
  `,
  styles: [
    `.tri{display:inline-flex;align-items:center;gap:8px}
     .bar{width:44px;height:6px;border-radius:99px;background:var(--surface-3);overflow:hidden;display:block}
     .bar span{display:block;height:100%;border-radius:99px}
     .num{font-size:13px;min-width:20px}`,
  ],
})
export class TriageBadgeComponent {
  score = input.required<number>();
  band = input.required<TriageBand>();
  m = computed(() => BAND_META[this.band()]);
}

@Component({
  selector: 'sense-sla',
  standalone: true,
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (closed()) {
      <span class="faint small">—</span>
    } @else {
      <span class="pill" [ngClass]="cls()"><i class="bi" [ngClass]="hours() < 0 ? 'bi-alarm-fill' : 'bi-clock'"></i>{{ text() }}</span>
    }
  `,
})
export class SlaBadgeComponent {
  dueAt = input.required<string>();
  closed = input(false);
  hours = computed(() => Math.round((new Date(this.dueAt()).getTime() - Date.now()) / 3600_000));
  cls = computed(() => (this.hours() < 0 ? 'pill-danger' : this.hours() <= 12 ? 'pill-warning' : 'pill-neutral'));
  text = computed(() => {
    const h = this.hours();
    if (h < 0) return `Breached ${-h}h`;
    if (h < 48) return `${h}h left`;
    return `${Math.round(h / 24)}d left`;
  });
}

@Component({
  selector: 'sense-channel',
  standalone: true,
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="pill" [ngClass]="m().pill" [title]="'Via ' + m().label"><i class="bi" [ngClass]="m().icon"></i>@if (!iconOnly()) { <span>{{ m().label }}</span> }</span>`,
})
export class ChannelPillComponent {
  channel = input.required<Channel>();
  iconOnly = input(false);
  m = computed(() => CHANNEL_META[this.channel()]);
}

export const BADGES = [StatusPillComponent, AppetitePillComponent, TriageBadgeComponent, SlaBadgeComponent, ChannelPillComponent] as const;
