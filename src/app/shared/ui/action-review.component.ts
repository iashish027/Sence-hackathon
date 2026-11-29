import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AgentAction } from '../../core/models';
import { ApprovalsStore } from '../../core/state/approvals.store';
import { ACTION_META } from '../meta';
import { AgoPipe, MarkdownPipe } from '../pipes';
import { ChannelPillComponent } from './badges.component';

/**
 * Human-in-the-loop review card for an agent-prepared draft.
 * Nothing is sent or committed until the underwriter clicks Approve.
 */
@Component({
  selector: 'sense-action-review',
  standalone: true,
  imports: [NgClass, FormsModule, RouterLink, MarkdownPipe, AgoPipe, ChannelPillComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (live(); as a) {
    <div class="ar" [class.compact]="compact()" [ngClass]="'st-' + a.status">
      <div class="ar-head">
        <span class="kind-icon" [ngClass]="meta().pill"><i class="bi" [ngClass]="meta().icon"></i></span>
        <div class="grow">
          <div class="row gap-4 wrap">
            <span class="strong">{{ a.title }}</span>
          </div>
          <div class="row gap-4 wrap xs muted mt-4">
            <span>Prepared by Sense Agent · {{ a.createdAt | ago }}</span>
            <span>·</span>
            <span>requested from</span>
            <sense-channel [channel]="a.origin" />
            @if (!compact()) {
              <a class="xs" [routerLink]="['/app/submissions', a.submissionId]">{{ a.submissionRef }}</a>
            }
          </div>
        </div>
        <div class="conf" [title]="'Agent confidence ' + (a.confidence * 100).toFixed(0) + '%'">
          <span class="xs faint">Confidence</span>
          <span class="strong small">{{ (a.confidence * 100).toFixed(0) }}%</span>
        </div>
      </div>

      <div class="effect">
        <i class="bi bi-shield-check"></i>
        <span><b>On approval:</b> {{ a.effect }}</span>
      </div>

      @if (editing()) {
        <div class="col mt-12">
          <label class="label">Subject</label>
          <input class="input" [(ngModel)]="editSubject" />
          <label class="label mt-8">Body (markdown)</label>
          <textarea class="textarea mono" rows="12" [(ngModel)]="editBody"></textarea>
        </div>
      } @else {
        <div class="draft" [class.clamp]="compact() && !expanded()">
          @if (a.draft.to?.length) {
            <div class="hdr-line"><span class="faint">To</span> {{ a.draft.to!.join(', ') }}
              @if (a.draft.cc?.length) { <span class="faint ml-8">Cc</span> {{ a.draft.cc!.join(', ') }} }
            </div>
          }
          @if (a.draft.subject) { <div class="hdr-line"><span class="faint">Subject</span> <b>{{ a.draft.subject }}</b></div> }
          @if (a.draft.fields?.length) {
            <div class="fields">
              @for (f of a.draft.fields; track f.label) {
                <div><div class="xs faint">{{ f.label }}</div><div class="strong small">{{ f.value }}</div></div>
              }
            </div>
          }
          <div class="md body" [innerHTML]="a.draft.body | md"></div>
          @if (a.draft.attachments?.length) {
            <div class="row wrap mt-8">
              @for (f of a.draft.attachments; track f) {
                <span class="pill pill-neutral"><i class="bi bi-paperclip"></i>{{ f }}</span>
              }
            </div>
          }
        </div>
        @if (compact()) {
          <button class="link-btn" (click)="expanded.set(!expanded())">{{ expanded() ? 'Show less' : 'Show full draft' }}</button>
        }
      }

      @if (!compact() || expanded()) {
        <details class="why">
          <summary><i class="bi bi-lightbulb"></i> Why Sense drafted it this way</summary>
          <ul>
            @for (r of a.reasoning; track r) { <li>{{ r }}</li> }
          </ul>
        </details>
      }

      <div class="ar-foot">
        @switch (a.status) {
          @case ('pending') {
            @if (editing()) {
              <button class="btn btn-ghost btn-sm" (click)="editing.set(false)">Cancel</button>
              <button class="btn btn-sm ml-auto" (click)="saveEdits()"><i class="bi bi-save"></i>Save draft</button>
            } @else {
              <button class="btn btn-ghost btn-sm btn-danger-ghost" (click)="store.reject(a.id)" [disabled]="busy()"><i class="bi bi-x-lg"></i>Reject</button>
              <button class="btn btn-sm" (click)="startEdit()" [disabled]="busy()"><i class="bi bi-pencil"></i>Edit</button>
              <button class="btn btn-primary btn-sm ml-auto" (click)="store.approve(a.id)" [disabled]="busy()">
                @if (busy()) { <i class="bi bi-arrow-repeat spin"></i>Sending… } @else { <i class="bi bi-check2"></i>Approve & send }
              </button>
            }
          }
          @case ('sent') {
            <span class="pill pill-success"><i class="bi bi-check-circle-fill"></i>Approved & sent by {{ a.decidedBy }} · {{ a.decidedAt | ago }}</span>
          }
          @case ('rejected') {
            <span class="pill pill-neutral"><i class="bi bi-x-circle"></i>Rejected by {{ a.decidedBy }} · {{ a.decidedAt | ago }}</span>
          }
          @default {
            <span class="pill pill-info">{{ a.status }}</span>
          }
        }
      </div>
    </div>
    }
  `,
  styles: [
    `.ar{border:1px solid var(--border);border-radius:var(--radius);background:var(--surface);padding:14px 16px;display:flex;flex-direction:column;gap:10px}
     .ar.st-pending{border-color:var(--primary-200);box-shadow:0 0 0 3px var(--primary-50)}
     .ar.compact{padding:12px 14px}
     .ar-head{display:flex;align-items:flex-start;gap:10px}
     .kind-icon{width:34px;height:34px;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;padding:0}
     .conf{display:flex;flex-direction:column;align-items:flex-end;line-height:1.2}
     .effect{display:flex;gap:8px;align-items:flex-start;font-size:12.5px;background:var(--surface-2);border:1px dashed var(--border-strong);border-radius:9px;padding:8px 10px;color:var(--text-2)}
     .effect .bi{color:var(--success);margin-top:1px}
     .draft{border:1px solid var(--border);border-radius:10px;padding:12px 14px;background:#fff;position:relative}
     .draft.clamp{max-height:180px;overflow:hidden}
     .draft.clamp::after{content:'';position:absolute;left:0;right:0;bottom:0;height:60px;background:linear-gradient(transparent,#fff)}
     .hdr-line{font-size:12.5px;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid var(--border)}
     .hdr-line .faint{display:inline-block;width:56px}
     .ml-8{margin-left:8px}
     .fields{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;padding:10px;background:var(--surface-2);border-radius:8px;margin:8px 0}
     .body{margin-top:8px}
     .why{font-size:12.5px;color:var(--text-2)}
     .why summary{cursor:pointer;font-weight:600}
     .why ul{margin:6px 0 0;padding-left:20px}
     .ar-foot{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
     .link-btn{background:none;border:none;color:var(--primary);font-size:12.5px;font-weight:600;cursor:pointer;padding:0;align-self:flex-start}`,
  ],
})
export class ActionReviewComponent {
  store = inject(ApprovalsStore);
  action = input.required<AgentAction>();
  compact = input(false);

  live = computed(() => this.store.byId(this.action().id) ?? this.action());
  meta = computed(() => ACTION_META[this.live().kind]);
  busy = computed(() => this.store.busyId() === this.live().id);

  editing = signal(false);
  expanded = signal(false);
  editSubject = '';
  editBody = '';

  startEdit(): void {
    this.editSubject = this.live().draft.subject ?? '';
    this.editBody = this.live().draft.body;
    this.editing.set(true);
    this.expanded.set(true);
  }

  saveEdits(): void {
    this.store.saveDraft(this.live().id, { ...this.live().draft, subject: this.editSubject, body: this.editBody });
    this.editing.set(false);
  }
}
