import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgClass } from '@angular/common';
import { PIPELINE_STAGES, PipelineEvent } from '../../core/models';

/** Visualises the email -> submission ingestion pipeline. */
@Component({
  selector: 'sense-pipeline',
  standalone: true,
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="pl" [class.horizontal]="horizontal()">
      @for (s of stages(); track s.id) {
        <li [ngClass]="s.state">
          <span class="node">
            @switch (s.state) {
              @case ('done') { <i class="bi bi-check-lg"></i> }
              @case ('running') { <i class="bi bi-arrow-repeat spin"></i> }
              @case ('failed') { <i class="bi bi-x-lg"></i> }
              @default { <span class="dot"></span> }
            }
          </span>
          <div class="txt">
            <div class="strong small">{{ s.label }}</div>
            @if (!horizontal()) {
              <div class="xs" [class.muted]="s.state !== 'pending'" [class.faint]="s.state === 'pending'">{{ s.message || s.description }}</div>
            }
          </div>
        </li>
      }
    </ol>
  `,
  styles: [
    `.pl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:0}
     .pl li{display:flex;gap:12px;position:relative;padding-bottom:14px}
     .pl li:not(:last-child)::before{content:'';position:absolute;left:11px;top:24px;bottom:2px;width:2px;background:var(--border)}
     .pl li.done:not(:last-child)::before{background:var(--success)}
     .node{width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;background:var(--surface-3);color:var(--text-3);font-size:12px;border:2px solid var(--surface)}
     .dot{width:6px;height:6px;border-radius:50%;background:var(--border-strong)}
     li.done .node{background:var(--success);color:#fff}
     li.running .node{background:var(--primary);color:#fff;box-shadow:0 0 0 4px var(--primary-100)}
     li.failed .node{background:var(--danger);color:#fff}
     .txt{padding-top:2px;min-width:0}
     .pl.horizontal{flex-direction:row;gap:0}
     .pl.horizontal li{flex:1;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:0}
     .pl.horizontal li:not(:last-child)::before{left:calc(50% + 14px);right:calc(-50% + 14px);top:11px;bottom:auto;width:auto;height:2px}`,
  ],
})
export class PipelineTrackerComponent {
  events = input<PipelineEvent[]>([]);
  /** Mark every stage complete (for already-processed emails). */
  completed = input(false);
  horizontal = input(false);

  stages = computed(() => {
    const ev = this.events();
    return PIPELINE_STAGES.map((st) => {
      const last = [...ev].reverse().find((e) => e.stage === st.id);
      const state = this.completed() ? 'done' : last ? (last.status === 'running' ? 'running' : last.status) : 'pending';
      return { ...st, state, message: last && last.status !== 'running' ? last.message : last ? 'Working…' : '' };
    });
  });
}
