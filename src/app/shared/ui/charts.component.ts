import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/* Lightweight SVG charts — no chart library dependency. */

@Component({
  selector: 'sense-score-ring',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg [attr.width]="size()" [attr.height]="size()" [attr.viewBox]="'0 0 ' + size() + ' ' + size()" role="img" [attr.aria-label]="label() + ' ' + value()">
      <circle [attr.cx]="c()" [attr.cy]="c()" [attr.r]="r()" fill="none" stroke="var(--surface-3)" [attr.stroke-width]="stroke()" />
      <circle [attr.cx]="c()" [attr.cy]="c()" [attr.r]="r()" fill="none" [attr.stroke]="color()" [attr.stroke-width]="stroke()"
        stroke-linecap="round" [attr.stroke-dasharray]="dash()" [attr.transform]="'rotate(-90 ' + c() + ' ' + c() + ')'"
        style="transition: stroke-dasharray .6s ease" />
      <text [attr.x]="c()" [attr.y]="c() + (label() ? -1 : 4)" text-anchor="middle" [attr.font-size]="size() * 0.27" font-weight="700" fill="var(--text)">{{ value() }}</text>
      @if (label()) {
        <text [attr.x]="c()" [attr.y]="c() + size() * 0.19" text-anchor="middle" [attr.font-size]="size() * 0.12" fill="var(--text-3)" font-weight="600">{{ label() }}</text>
      }
    </svg>
  `,
  styles: [':host{display:inline-flex}'],
})
export class ScoreRingComponent {
  value = input.required<number>();
  size = input(64);
  color = input('var(--primary)');
  label = input<string>('');
  stroke = computed(() => Math.max(4, this.size() / 11));
  c = computed(() => this.size() / 2);
  r = computed(() => this.size() / 2 - this.stroke() / 2 - 1);
  dash = computed(() => {
    const circ = 2 * Math.PI * this.r();
    return `${(circ * Math.min(100, Math.max(0, this.value()))) / 100} ${circ}`;
  });
}

@Component({
  selector: 'sense-sparkline',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg [attr.width]="width()" [attr.height]="height()" [attr.viewBox]="'0 0 ' + width() + ' ' + height()" preserveAspectRatio="none">
      <defs>
        <linearGradient [attr.id]="gid" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" [attr.stop-color]="color()" stop-opacity="0.22" />
          <stop offset="100%" [attr.stop-color]="color()" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path [attr.d]="area()" [attr.fill]="'url(#' + gid + ')'" />
      <path [attr.d]="line()" fill="none" [attr.stroke]="color()" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
    </svg>
  `,
  styles: [':host{display:block}'],
})
export class SparklineComponent {
  data = input.required<number[]>();
  color = input('var(--primary)');
  width = input(120);
  height = input(36);
  gid = 'sg' + Math.random().toString(36).slice(2, 8);
  private pts = computed(() => {
    const d = this.data();
    const min = Math.min(...d), max = Math.max(...d);
    const span = max - min || 1;
    return d.map((v, i) => [(i / (d.length - 1)) * this.width(), this.height() - 3 - ((v - min) / span) * (this.height() - 6)]);
  });
  line = computed(() => this.pts().map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '));
  area = computed(() => `${this.line()} L${this.width()},${this.height()} L0,${this.height()} Z`);
}

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

@Component({
  selector: 'sense-donut',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="donut">
      <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--surface-3)" stroke-width="14" />
        @for (s of arcs(); track s.label) {
          <circle cx="50" cy="50" r="38" fill="none" [attr.stroke]="s.color" stroke-width="14"
            [attr.stroke-dasharray]="s.dash" [attr.stroke-dashoffset]="s.offset" transform="rotate(-90 50 50)">
            <title>{{ s.label }}: {{ s.value }}</title>
          </circle>
        }
        <text x="50" y="49" text-anchor="middle" font-size="17" font-weight="700" fill="var(--text)">{{ total() }}</text>
        <text x="50" y="62" text-anchor="middle" font-size="8" fill="var(--text-3)" font-weight="600">{{ centerLabel() }}</text>
      </svg>
      <ul class="legend">
        @for (s of arcs(); track s.label) {
          <li>
            <span class="sw" [style.background]="s.color"></span>
            <span class="grow">{{ s.label }}</span>
            <span class="strong num">{{ s.value }}</span>
            <span class="faint num pct">{{ s.pct }}%</span>
          </li>
        }
      </ul>
    </div>
  `,
  styles: [
    `.donut{display:flex;align-items:center;gap:20px}
     .legend{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;flex:1;min-width:0;font-size:13px}
     .legend li{display:flex;align-items:center;gap:8px}
     .sw{width:10px;height:10px;border-radius:3px;flex-shrink:0}
     .pct{width:36px;text-align:right;font-size:12px}`,
  ],
})
export class DonutComponent {
  segments = input.required<DonutSegment[]>();
  size = input(128);
  centerLabel = input('total');
  total = computed(() => this.segments().reduce((a, s) => a + s.value, 0));
  arcs = computed(() => {
    const circ = 2 * Math.PI * 38;
    const total = this.total() || 1;
    let acc = 0;
    return this.segments().map((s) => {
      const len = (s.value / total) * circ;
      const arc = { ...s, dash: `${Math.max(0, len - 1.5)} ${circ}`, offset: -acc, pct: Math.round((s.value / total) * 100) };
      acc += len;
      return arc;
    });
  });
}

@Component({
  selector: 'sense-bar-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="legend">
      @for (s of series(); track s.key) {
        <span><i [style.background]="s.color"></i>{{ s.label }}</span>
      }
    </div>
    <svg [attr.viewBox]="'0 0 ' + W + ' ' + H" class="chart" preserveAspectRatio="none">
      @for (g of gridLines(); track g.y) {
        <line x1="28" [attr.x2]="W" [attr.y1]="g.y" [attr.y2]="g.y" stroke="var(--border)" stroke-dasharray="3 3" />
        <text x="0" [attr.y]="g.y + 3" font-size="9" fill="var(--text-3)">{{ g.v }}</text>
      }
      @for (b of bars(); track $index) {
        <rect [attr.x]="b.x" [attr.y]="b.y" [attr.width]="b.w" [attr.height]="b.h" [attr.fill]="b.color" rx="3">
          <title>{{ b.title }}</title>
        </rect>
      }
      @for (l of labels(); track l.text) {
        <text [attr.x]="l.x" [attr.y]="H - 2" font-size="9.5" text-anchor="middle" fill="var(--text-3)">{{ l.text }}</text>
      }
    </svg>
  `,
  styles: [
    `:host{display:block}
     .chart{width:100%;height:200px;display:block}
     .legend{display:flex;gap:14px;font-size:12px;color:var(--text-2);margin-bottom:8px}
     .legend i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}`,
  ],
})
export class BarChartComponent {
  data = input.required<Record<string, number | string>[]>();
  series = input.required<{ key: string; label: string; color: string }[]>();
  labelKey = input('label');
  W = 520;
  H = 200;
  private max = computed(() => {
    const m = Math.max(...this.data().flatMap((d) => this.series().map((s) => Number(d[s.key]) || 0)));
    const step = Math.pow(10, Math.floor(Math.log10(m || 1)));
    return Math.ceil(m / step) * step || 1;
  });
  gridLines = computed(() => [0, 0.25, 0.5, 0.75, 1].map((f) => ({ y: 8 + (1 - f) * (this.H - 30), v: Math.round(this.max() * f) })));
  bars = computed(() => {
    const groups = this.data().length;
    const gw = (this.W - 36) / groups;
    const ns = this.series().length;
    const bw = Math.min(18, (gw - 10) / ns);
    const plotH = this.H - 30;
    return this.data().flatMap((d, gi) =>
      this.series().map((s, si) => {
        const v = Number(d[s.key]) || 0;
        const h = (v / this.max()) * plotH;
        return {
          x: 36 + gi * gw + (gw - bw * ns - (ns - 1) * 3) / 2 + si * (bw + 3),
          y: 8 + plotH - h, w: bw, h, color: s.color, title: `${d[this.labelKey()]} · ${s.label}: ${v}`,
        };
      }),
    );
  });
  labels = computed(() => {
    const gw = (this.W - 36) / this.data().length;
    return this.data().map((d, i) => ({ x: 36 + i * gw + gw / 2, text: String(d[this.labelKey()]) }));
  });
}

@Component({
  selector: 'sense-funnel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (s of rows(); track s.stage; let i = $index) {
      <div class="row-f">
        <div class="lbl">{{ s.stage }}</div>
        <div class="bar-wrap">
          <div class="bar" [style.width.%]="s.pct" [style.opacity]="1 - i * 0.16"><span>{{ s.count }}</span></div>
        </div>
        <div class="conv faint">{{ i === 0 ? '' : s.conv + '%' }}</div>
      </div>
    }
  `,
  styles: [
    `:host{display:flex;flex-direction:column;gap:10px}
     .row-f{display:grid;grid-template-columns:90px 1fr 44px;align-items:center;gap:10px;font-size:13px}
     .lbl{color:var(--text-2)}
     .bar-wrap{background:var(--surface-3);border-radius:8px;height:28px}
     .bar{height:100%;border-radius:8px;background:linear-gradient(90deg,var(--primary),#7c6ff7);display:flex;align-items:center;justify-content:flex-end;padding-right:10px;color:#fff;font-weight:650;font-size:12px;min-width:34px;transition:width .5s}
     .conv{text-align:right;font-size:12px}`,
  ],
})
export class FunnelComponent {
  data = input.required<{ stage: string; count: number }[]>();
  rows = computed(() => {
    const d = this.data();
    const max = d[0]?.count || 1;
    return d.map((s, i) => ({ ...s, pct: (s.count / max) * 100, conv: i ? Math.round((s.count / (d[i - 1].count || 1)) * 100) : 100 }));
  });
}

export const CHARTS = [ScoreRingComponent, SparklineComponent, DonutComponent, BarChartComponent, FunnelComponent] as const;
