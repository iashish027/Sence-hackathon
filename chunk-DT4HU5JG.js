import {
  NudgeCenterStore
} from "./chunk-TOO66MYD.js";
import {
  SensePanelService,
  environment
} from "./chunk-SNNTU25B.js";
import {
  ScoreRingComponent
} from "./chunk-4CS72IVH.js";
import {
  ActionReviewComponent
} from "./chunk-WOZRK7HB.js";
import {
  ApprovalsStore
} from "./chunk-CUOWKMJZ.js";
import {
  ToastService
} from "./chunk-2WDW2IRU.js";
import "./chunk-A5BCGTKP.js";
import {
  AppetitePillComponent,
  BAND_META
} from "./chunk-YEC4QQEV.js";
import {
  AgoPipe,
  MailboxApi,
  MoneyPipe,
  PercentPipe,
  SubmissionsApi
} from "./chunk-6XHDBENQ.js";
import {
  Router
} from "./chunk-GVTWDDCV.js";
import {
  InputFlags,
  NgClass,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
  input,
  signal,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3
} from "./chunk-7TRY75ZQ.js";

// src/app/core/models/platform.model.ts
var PIPELINE_STAGES = [
  { id: "received", label: "Received", description: "Email picked up from your Outlook inbox" },
  { id: "classify", label: "Classify", description: "Is this a submission? New business, renewal, follow-up" },
  { id: "extract", label: "Extract", description: "Read ACORD forms, SOV, loss runs & email body" },
  { id: "enrich", label: "Enrich", description: "Add location hazards, CAT scores & company details" },
  { id: "appetite", label: "Appetite", description: "Check against underwriting guidelines" },
  { id: "triage", label: "Triage", description: "Score & prioritise against portfolio goals" },
  { id: "route", label: "Route", description: "Assign underwriter & notify in Teams" }
];

// src/app/shared/ui/pipeline-tracker.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function PipelineTrackerComponent_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 6);
  }
}
function PipelineTrackerComponent_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 7);
  }
}
function PipelineTrackerComponent_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 8);
  }
}
function PipelineTrackerComponent_For_2_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 9);
  }
}
function PipelineTrackerComponent_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("muted", s_r1.state !== "pending")("faint", s_r1.state === "pending");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r1.message || s_r1.description);
  }
}
function PipelineTrackerComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 1)(1, "span", 2);
    \u0275\u0275template(2, PipelineTrackerComponent_For_2_Case_2_Template, 1, 0)(3, PipelineTrackerComponent_For_2_Case_3_Template, 1, 0)(4, PipelineTrackerComponent_For_2_Case_4_Template, 1, 0)(5, PipelineTrackerComponent_For_2_Case_5_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 3)(7, "div", 4);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, PipelineTrackerComponent_For_2_Conditional_9_Template, 2, 5, "div", 5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_11_0;
    const s_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", s_r1.state);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(2, (tmp_11_0 = s_r1.state) === "done" ? 2 : tmp_11_0 === "running" ? 3 : tmp_11_0 === "failed" ? 4 : 5);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(s_r1.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(9, !ctx_r1.horizontal() ? 9 : -1);
  }
}
var PipelineTrackerComponent = class _PipelineTrackerComponent {
  constructor() {
    this.events = input([]);
    this.completed = input(false);
    this.horizontal = input(false);
    this.stages = computed(() => {
      const ev = this.events();
      return PIPELINE_STAGES.map((st) => {
        const last = [...ev].reverse().find((e) => e.stage === st.id);
        const state = this.completed() ? "done" : last ? last.status === "running" ? "running" : last.status : "pending";
        return __spreadProps(__spreadValues({}, st), { state, message: last && last.status !== "running" ? last.message : last ? "Working\u2026" : "" });
      });
    });
  }
  static {
    this.\u0275fac = function PipelineTrackerComponent_Factory(t) {
      return new (t || _PipelineTrackerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PipelineTrackerComponent, selectors: [["sense-pipeline"]], inputs: { events: [InputFlags.SignalBased, "events"], completed: [InputFlags.SignalBased, "completed"], horizontal: [InputFlags.SignalBased, "horizontal"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 3, vars: 2, consts: [[1, "pl"], [3, "ngClass"], [1, "node"], [1, "txt"], [1, "strong", "small"], [1, "xs", 3, "muted", "faint"], [1, "bi", "bi-check-lg"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "bi", "bi-x-lg"], [1, "dot"], [1, "xs"]], template: function PipelineTrackerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "ol", 0);
        \u0275\u0275repeaterCreate(1, PipelineTrackerComponent_For_2_Template, 10, 4, "li", 1, _forTrack0);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275classProp("horizontal", ctx.horizontal());
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.stages());
      }
    }, dependencies: [NgClass], styles: ['\n\n.pl[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n.pl[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  position: relative;\n  padding-bottom: 14px;\n}\n.pl[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  left: 11px;\n  top: 24px;\n  bottom: 2px;\n  width: 2px;\n  background: var(--border);\n}\n.pl[_ngcontent-%COMP%]   li.done[_ngcontent-%COMP%]:not(:last-child)::before {\n  background: var(--success);\n}\n.node[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  background: var(--surface-3);\n  color: var(--text-3);\n  font-size: 12px;\n  border: 2px solid var(--surface);\n}\n.dot[_ngcontent-%COMP%] {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--border-strong);\n}\nli.done[_ngcontent-%COMP%]   .node[_ngcontent-%COMP%] {\n  background: var(--success);\n  color: #fff;\n}\nli.running[_ngcontent-%COMP%]   .node[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n  box-shadow: 0 0 0 4px var(--primary-100);\n}\nli.failed[_ngcontent-%COMP%]   .node[_ngcontent-%COMP%] {\n  background: var(--danger);\n  color: #fff;\n}\n.txt[_ngcontent-%COMP%] {\n  padding-top: 2px;\n  min-width: 0;\n}\n.pl.horizontal[_ngcontent-%COMP%] {\n  flex-direction: row;\n  gap: 0;\n}\n.pl.horizontal[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  flex: 1;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 6px;\n  padding: 0;\n}\n.pl.horizontal[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:not(:last-child)::before {\n  left: calc(50% + 14px);\n  right: calc(-50% + 14px);\n  top: 11px;\n  bottom: auto;\n  width: auto;\n  height: 2px;\n}\n/*# sourceMappingURL=pipeline-tracker.component-EYZ2R2VA.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PipelineTrackerComponent, { className: "PipelineTrackerComponent", filePath: "src/app/shared/ui/pipeline-tracker.component.ts", lineNumber: 49 });
})();

// src/app/features/inbox/inbox.component.ts
var _forTrack02 = ($index, $item) => $item.id;
var _c0 = () => [1, 2, 3, 4, 5];
var _c1 = () => [];
function InboxComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function InboxComponent_For_13_Template_button_click_0_listener() {
      const f_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filter.set(f_r2.id));
    });
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 17);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.filter() === f_r2.id);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", f_r2.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r2.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.counts()[f_r2.id]);
  }
}
function InboxComponent_Conditional_19_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "div", 19);
    \u0275\u0275elementEnd();
  }
}
function InboxComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, InboxComponent_Conditional_19_For_1_Template, 2, 0, "div", 18, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function InboxComponent_For_21_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 27);
  }
}
function InboxComponent_For_21_Case_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275element(1, "span", 32);
    \u0275\u0275text(2, "New submission");
    \u0275\u0275elementEnd();
  }
}
function InboxComponent_For_21_Case_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275element(1, "i", 34);
    \u0275\u0275text(2, "Processing");
    \u0275\u0275elementEnd();
  }
}
function InboxComponent_For_21_Case_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 35);
    \u0275\u0275element(1, "i", 36);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r5.pipeline.classification === "Broker Follow-up" ? "Linked follow-up" : "Sense processed");
  }
}
function InboxComponent_For_21_Case_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 37);
    \u0275\u0275text(1, "Not a submission");
    \u0275\u0275elementEnd();
  }
}
function InboxComponent_For_21_Case_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275text(1, "Failed");
    \u0275\u0275elementEnd();
  }
}
function InboxComponent_For_21_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275element(1, "i", 39);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r5.attachments.length);
  }
}
function InboxComponent_For_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function InboxComponent_For_21_Template_button_click_0_listener() {
      const m_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.select(m_r5.id));
    });
    \u0275\u0275elementStart(1, "span", 21);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 22)(4, "span", 23)(5, "span", 24);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 25);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "ago");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 26);
    \u0275\u0275template(11, InboxComponent_For_21_Conditional_11_Template, 1, 0, "i", 27);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "span", 28);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 29);
    \u0275\u0275template(16, InboxComponent_For_21_Case_16_Template, 3, 0)(17, InboxComponent_For_21_Case_17_Template, 3, 0)(18, InboxComponent_For_21_Case_18_Template, 3, 1)(19, InboxComponent_For_21_Case_19_Template, 2, 0)(20, InboxComponent_For_21_Case_20_Template, 2, 0)(21, InboxComponent_For_21_Conditional_21_Template, 3, 1, "span", 30);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_18_0;
    const m_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", m_r5.id === ctx_r2.selectedId())("unread", !m_r5.isRead);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.initials(m_r5.from.name));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(m_r5.from.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 12, m_r5.receivedAt));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(11, m_r5.importance === "high" ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", m_r5.subject, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r5.preview);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(16, (tmp_18_0 = m_r5.pipeline.state) === "queued" ? 16 : tmp_18_0 === "processing" ? 17 : tmp_18_0 === "completed" ? 18 : tmp_18_0 === "not_submission" ? 19 : tmp_18_0 === "failed" ? 20 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(21, m_r5.hasAttachments ? 21 : -1);
  }
}
function InboxComponent_ForEmpty_22_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275element(1, "i", 41);
    \u0275\u0275text(2, "No messages");
    \u0275\u0275elementEnd();
  }
}
function InboxComponent_ForEmpty_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, InboxComponent_ForEmpty_22_Conditional_0_Template, 3, 0, "div", 40);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(0, !ctx_r2.loading() ? 0 : -1);
  }
}
function InboxComponent_Conditional_24_Conditional_17_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " \xB7 ");
    \u0275\u0275elementStart(1, "span", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r6.detectedType);
  }
}
function InboxComponent_Conditional_24_Conditional_17_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58);
    \u0275\u0275element(1, "i", 16);
    \u0275\u0275elementStart(2, "div", 46)(3, "div", 59);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 30);
    \u0275\u0275text(6);
    \u0275\u0275template(7, InboxComponent_Conditional_24_Conditional_17_For_2_Conditional_7_Template, 3, 1, "span", 60);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const a_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.fileIcon(a_r6.name));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(a_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", a_r6.sizeKb, " KB ");
    \u0275\u0275advance();
    \u0275\u0275conditional(7, a_r6.detectedType ? 7 : -1);
  }
}
function InboxComponent_Conditional_24_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51);
    \u0275\u0275repeaterCreate(1, InboxComponent_Conditional_24_Conditional_17_For_2_Template, 8, 4, "div", 58, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(m_r7.attachments);
  }
}
function InboxComponent_Conditional_24_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 61);
    \u0275\u0275element(1, "i", 62);
    \u0275\u0275text(2, " Sense determined this email is ");
    \u0275\u0275elementStart(3, "b");
    \u0275\u0275text(4, "not a submission");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, ". No action needed.");
    \u0275\u0275elementEnd();
    \u0275\u0275element(6, "sense-pipeline", 63);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275property("events", ctx_r2.skippedEvents);
  }
}
function InboxComponent_Conditional_24_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275element(1, "i", 65);
    \u0275\u0275elementStart(2, "div", 66);
    \u0275\u0275text(3, "New submission detected");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 67);
    \u0275\u0275text(5, " Sense will read the email and attachments, check appetite, score the risk and assign it. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 68);
    \u0275\u0275listener("click", function InboxComponent_Conditional_24_Conditional_31_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r8);
      const m_r7 = \u0275\u0275nextContext();
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.run(m_r7.id));
    });
    \u0275\u0275element(7, "i", 10);
    \u0275\u0275text(8, "Process with Sense");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(9, "sense-pipeline", 69);
  }
  if (rf & 2) {
    \u0275\u0275advance(9);
    \u0275\u0275property("events", \u0275\u0275pureFunction0(1, _c1));
  }
}
function InboxComponent_Conditional_24_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 70);
    \u0275\u0275text(1, "Processing\u2026");
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "sense-pipeline", 71);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("events", ctx_r2.events());
  }
}
function InboxComponent_Conditional_24_Conditional_33_Conditional_0_Conditional_40_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 98);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 99);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const mi_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", mi_r10.field, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", mi_r10.importance, ")");
  }
}
function InboxComponent_Conditional_24_Conditional_33_Conditional_0_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 79)(1, "div", 96);
    \u0275\u0275element(2, "i", 97);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul");
    \u0275\u0275repeaterCreate(5, InboxComponent_Conditional_24_Conditional_33_Conditional_0_Conditional_40_For_6_Template, 4, 2, "li", 98, _forTrack02);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r11 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", s_r11.missingInfo.length, " missing item(s)");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(s_r11.missingInfo);
  }
}
function InboxComponent_Conditional_24_Conditional_33_Conditional_0_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92);
    \u0275\u0275element(1, "i", 34);
    \u0275\u0275text(2, " Sense agent is drafting\u2026");
    \u0275\u0275elementEnd();
  }
}
function InboxComponent_Conditional_24_Conditional_33_Conditional_0_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 93);
    \u0275\u0275element(1, "sense-action-review", 100);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("action", ctx)("compact", true);
  }
}
function InboxComponent_Conditional_24_Conditional_33_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 72)(1, "div", 2);
    \u0275\u0275element(2, "sense-score-ring", 73);
    \u0275\u0275elementStart(3, "div", 46)(4, "div", 47);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 5);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 74);
    \u0275\u0275element(9, "sense-appetite", 75);
    \u0275\u0275elementStart(10, "span", 76);
    \u0275\u0275element(11, "i", 16);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(13, "div", 77);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "dl", 78)(16, "dt");
    \u0275\u0275text(17, "TIV / Exposure");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "dd");
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "dt");
    \u0275\u0275text(22, "Target premium");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "dd");
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "dt");
    \u0275\u0275text(27, "Effective");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "dd");
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "ago");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "dt");
    \u0275\u0275text(32, "Extraction");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "dd");
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "pct");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "dt");
    \u0275\u0275text(37, "Assigned");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "dd");
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(40, InboxComponent_Conditional_24_Conditional_33_Conditional_0_Conditional_40_Template, 7, 1, "div", 79);
    \u0275\u0275elementStart(41, "div", 80)(42, "button", 81);
    \u0275\u0275listener("click", function InboxComponent_Conditional_24_Conditional_33_Conditional_0_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.openSubmission());
    });
    \u0275\u0275element(43, "i", 82);
    \u0275\u0275text(44, "Open in Sense workbench");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 83);
    \u0275\u0275text(46, "Let the agent prepare");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div", 84)(48, "button", 85);
    \u0275\u0275listener("click", function InboxComponent_Conditional_24_Conditional_33_Conditional_0_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.prepare("quote"));
    });
    \u0275\u0275element(49, "i", 86);
    \u0275\u0275text(50, "Quote");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "button", 85);
    \u0275\u0275listener("click", function InboxComponent_Conditional_24_Conditional_33_Conditional_0_Template_button_click_51_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.prepare("info_request"));
    });
    \u0275\u0275element(52, "i", 87);
    \u0275\u0275text(53, "Info request");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "button", 85);
    \u0275\u0275listener("click", function InboxComponent_Conditional_24_Conditional_33_Conditional_0_Template_button_click_54_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.prepare("referral_note"));
    });
    \u0275\u0275element(55, "i", 88);
    \u0275\u0275text(56, "Referral");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "button", 85);
    \u0275\u0275listener("click", function InboxComponent_Conditional_24_Conditional_33_Conditional_0_Template_button_click_57_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.prepare("decline_letter"));
    });
    \u0275\u0275element(58, "i", 89);
    \u0275\u0275text(59, "Decline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(60, "button", 90);
    \u0275\u0275listener("click", function InboxComponent_Conditional_24_Conditional_33_Conditional_0_Template_button_click_60_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.ask());
    });
    \u0275\u0275element(61, "i", 91);
    \u0275\u0275text(62, "Ask Sense about this submission");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(63, InboxComponent_Conditional_24_Conditional_33_Conditional_0_Conditional_63_Template, 3, 0, "div", 92)(64, InboxComponent_Conditional_24_Conditional_33_Conditional_0_Conditional_64_Template, 2, 2, "div", 93);
    \u0275\u0275elementStart(65, "details", 93)(66, "summary", 94);
    \u0275\u0275text(67, "What Sense did");
    \u0275\u0275elementEnd();
    \u0275\u0275element(68, "sense-pipeline", 95);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_26_0;
    const s_r11 = ctx;
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", s_r11.triage.score)("size", 58)("color", ctx_r2.bandMeta[s_r11.triage.band].color);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r11.insuredName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", s_r11.lob, " \xB7 ", s_r11.state, " \xB7 ", s_r11.reference, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("fit", s_r11.appetite.fit);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.bandMeta[s_r11.triage.band].pill);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.bandMeta[s_r11.triage.band].icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.bandMeta[s_r11.triage.band].label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r11.riskSummary.headline);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(20, 27, s_r11.tiv, "compact"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 30, s_r11.targetPremium));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(30, 32, s_r11.effectiveDate));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", s_r11.extraction.fields.length, " fields \xB7 ", \u0275\u0275pipeBind1(35, 34, s_r11.extraction.overallConfidence), "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(s_r11.underwriter.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(40, s_r11.missingInfo.length ? 40 : -1);
    \u0275\u0275advance(8);
    \u0275\u0275property("disabled", !!ctx_r2.drafting());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !!ctx_r2.drafting() || !s_r11.missingInfo.length);
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !!ctx_r2.drafting());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", !!ctx_r2.drafting());
    \u0275\u0275advance(6);
    \u0275\u0275conditional(63, ctx_r2.drafting() ? 63 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(64, (tmp_26_0 = ctx_r2.draft()) ? 64 : -1, tmp_26_0);
    \u0275\u0275advance(4);
    \u0275\u0275property("events", ctx_r2.events())("completed", !ctx_r2.events().length);
  }
}
function InboxComponent_Conditional_24_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, InboxComponent_Conditional_24_Conditional_33_Conditional_0_Template, 69, 36, "div", 72);
  }
  if (rf & 2) {
    let tmp_3_0;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(0, (tmp_3_0 = ctx_r2.submission()) ? 0 : -1, tmp_3_0);
  }
}
function InboxComponent_Conditional_24_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 101);
  }
}
function InboxComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "h2", 43);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 44)(4, "span", 45);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 46)(7, "div", 47);
    \u0275\u0275text(8);
    \u0275\u0275elementStart(9, "span", 48);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 5);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "ago");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "button", 49);
    \u0275\u0275element(15, "i", 50);
    \u0275\u0275text(16, "Reply");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, InboxComponent_Conditional_24_Conditional_17_Template, 3, 0, "div", 51);
    \u0275\u0275elementStart(18, "div", 52);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "aside", 53)(21, "div", 54)(22, "span", 55);
    \u0275\u0275element(23, "i", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div", 46)(25, "div", 56);
    \u0275\u0275text(26, "Sense for Outlook");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 5);
    \u0275\u0275text(28, "Submission intake");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(29, "div", 57);
    \u0275\u0275template(30, InboxComponent_Conditional_24_Conditional_30_Template, 7, 1)(31, InboxComponent_Conditional_24_Conditional_31_Template, 10, 2)(32, InboxComponent_Conditional_24_Conditional_32_Template, 3, 1)(33, InboxComponent_Conditional_24_Conditional_33_Template, 1, 1)(34, InboxComponent_Conditional_24_Conditional_34_Template, 1, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r7 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r7.subject);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.initials(m_r7.from.name));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("", m_r7.from.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("<", m_r7.from.address, ">");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("To: ", m_r7.to.join(", "), " \xB7 ", \u0275\u0275pipeBind1(13, 9, m_r7.receivedAt), "");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(17, m_r7.attachments.length ? 17 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r7.body);
    \u0275\u0275advance(11);
    \u0275\u0275conditional(30, m_r7.pipeline.state === "not_submission" ? 30 : m_r7.pipeline.state === "queued" && !ctx_r2.isRunning() ? 31 : ctx_r2.isRunning() || ctx_r2.events().length && !ctx_r2.submission() ? 32 : ctx_r2.submission() ? 33 : 34);
  }
}
function InboxComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 102);
    \u0275\u0275element(1, "i", 103);
    \u0275\u0275text(2, "Select a message");
    \u0275\u0275elementEnd();
  }
}
var InboxComponent = class _InboxComponent {
  constructor() {
    this.mailApi = inject(MailboxApi);
    this.submissionsApi = inject(SubmissionsApi);
    this.approvals = inject(ApprovalsStore);
    this.nudges = inject(NudgeCenterStore);
    this.toast = inject(ToastService);
    this.router = inject(Router);
    this.panel = inject(SensePanelService);
    this.id = input(void 0);
    this.mailbox = environment.microsoft.submissionsMailbox;
    this.bandMeta = BAND_META;
    this.skippedEvents = [
      { stage: "received", status: "done", message: "Picked up from your inbox", at: "" },
      { stage: "classify", status: "failed", message: "Not a submission. Skipped", at: "" }
    ];
    this.messages = signal([]);
    this.loading = signal(true);
    this.filter = signal("all");
    this.selectedId = signal(null);
    this.submission = signal(null);
    this.runs = signal({});
    this.running = signal(/* @__PURE__ */ new Set());
    this.draft = signal(null);
    this.drafting = signal(null);
    this.subs = /* @__PURE__ */ new Map();
    this.counts = computed(() => {
      const m = this.messages();
      return {
        all: m.length,
        queued: m.filter((x) => x.pipeline.state === "queued").length,
        completed: m.filter((x) => x.pipeline.state === "completed" && x.pipeline.classification !== "Broker Follow-up").length,
        followup: m.filter((x) => x.pipeline.classification === "Broker Follow-up").length,
        other: m.filter((x) => x.pipeline.state === "not_submission").length
      };
    });
    this.filtered = computed(() => {
      const f = this.filter();
      return this.messages().filter((m) => {
        if (f === "queued")
          return m.pipeline.state === "queued" || m.pipeline.state === "processing";
        if (f === "completed")
          return m.pipeline.state === "completed" && m.pipeline.classification !== "Broker Follow-up";
        if (f === "followup")
          return m.pipeline.classification === "Broker Follow-up";
        if (f === "other")
          return m.pipeline.state === "not_submission";
        return true;
      });
    });
    this.selected = computed(() => this.messages().find((m) => m.id === this.selectedId()) ?? null);
    this.events = computed(() => this.selectedId() ? this.runs()[this.selectedId()] ?? [] : []);
    this.isRunning = computed(() => !!this.selectedId() && this.running().has(this.selectedId()));
    this.filters = [
      { id: "all", label: "All mail", icon: "bi-inbox" },
      { id: "queued", label: "New submissions", icon: "bi-hourglass-split" },
      { id: "completed", label: "Processed", icon: "bi-check2-circle" },
      { id: "followup", label: "Broker follow-ups", icon: "bi-reply" },
      { id: "other", label: "Not submissions", icon: "bi-slash-circle" }
    ];
  }
  ngOnInit() {
    this.mailApi.list().subscribe((list) => {
      this.messages.set(list);
      this.loading.set(false);
      const target = this.id() ?? list.find((m) => m.pipeline.state === "queued")?.id ?? list[0]?.id;
      if (target)
        this.select(target);
    });
  }
  select(id) {
    this.selectedId.set(id);
    this.submission.set(null);
    this.draft.set(null);
    const msg = this.messages().find((m) => m.id === id);
    if (!msg)
      return;
    if (!msg.isRead) {
      this.patch(id, { isRead: true });
      this.mailApi.markRead(id, true).subscribe();
    }
    if (msg.pipeline.state === "completed" && msg.pipeline.submissionId)
      this.loadSubmission(msg.pipeline.submissionId);
  }
  run(id) {
    if (this.running().has(id))
      return;
    this.running.update((s) => new Set(s).add(id));
    this.runs.update((r) => __spreadProps(__spreadValues({}, r), { [id]: [] }));
    this.patchPipeline(id, { state: "processing" });
    const sub = this.mailApi.process(id).subscribe({
      next: (e) => {
        this.runs.update((r) => __spreadProps(__spreadValues({}, r), { [id]: [...r[id] ?? [], e] }));
        if (e.submissionId && e.stage === "route") {
          this.patchPipeline(id, { state: "completed", submissionId: e.submissionId });
        }
      },
      complete: () => {
        this.running.update((s) => {
          const n = new Set(s);
          n.delete(id);
          return n;
        });
        this.mailApi.get(id).subscribe((m) => {
          this.messages.update((l) => l.map((x) => x.id === id ? m : x));
          if (m.pipeline.submissionId) {
            if (this.selectedId() === id)
              this.loadSubmission(m.pipeline.submissionId);
            this.toast.show({
              kind: "success",
              icon: "bi-stars",
              title: "Submission extracted & triaged",
              body: `${m.subject.slice(0, 60)} \u2192 ready for review. Posted to Teams.`,
              route: `/app/submissions/${m.pipeline.submissionId}`,
              channel: "teams"
            });
            this.nudges.refresh();
          }
        });
      },
      error: () => {
        this.patchPipeline(id, { state: "failed", error: "Could not process this email" });
        this.toast.error("Could not process this email", "Please try again.");
      }
    });
    this.subs.set(id, sub);
  }
  runAll() {
    this.messages().filter((m) => m.pipeline.state === "queued").forEach((m, i) => setTimeout(() => this.run(m.id), i * 400));
  }
  prepare(kind) {
    const s = this.submission();
    if (!s)
      return;
    this.drafting.set(kind);
    this.approvals.request(kind, s.id, "outlook").subscribe((a) => {
      this.draft.set(a);
      this.drafting.set(null);
    });
  }
  openSubmission() {
    const s = this.submission();
    if (s)
      this.router.navigate(["/app/submissions", s.id]);
  }
  ask() {
    const s = this.submission();
    this.panel.show({ submissionId: s?.id, submissionLabel: s?.insuredName });
  }
  initials(name) {
    return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  }
  fileIcon(name) {
    if (name.endsWith(".xlsx") || name.endsWith(".xls"))
      return "bi-file-earmark-spreadsheet text-success";
    if (name.endsWith(".pdf"))
      return "bi-file-earmark-pdf text-danger";
    return "bi-file-earmark";
  }
  loadSubmission(id) {
    this.submissionsApi.get(id).subscribe((s) => {
      if (this.selected()?.pipeline.submissionId === id)
        this.submission.set(s);
    });
  }
  patch(id, p) {
    this.messages.update((l) => l.map((m) => m.id === id ? __spreadValues(__spreadValues({}, m), p) : m));
  }
  patchPipeline(id, p) {
    this.messages.update((l) => l.map((m) => m.id === id ? __spreadProps(__spreadValues({}, m), { pipeline: __spreadValues(__spreadValues({}, m.pipeline), p) }) : m));
  }
  static {
    this.\u0275fac = function InboxComponent_Factory(t) {
      return new (t || _InboxComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InboxComponent, selectors: [["sense-inbox"]], inputs: { id: [InputFlags.SignalBased, "id"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 26, vars: 6, consts: [[1, "inbox"], [1, "ib-head"], [1, "row", "gap-12"], [1, "ol-mark"], [1, "bi", "bi-microsoft"], [1, "xs", "muted"], [1, "bi", "bi-broadcast", "text-success"], [1, "row", "wrap"], [1, "chip", 3, "active"], [1, "btn", "btn-primary", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-lightning-charge"], [1, "panes"], [1, "list"], [1, "msg-row", 3, "active", "unread"], [1, "reader"], [1, "chip", 3, "click"], [1, "bi", 3, "ngClass"], [1, "count"], [1, "msg-row"], [1, "skeleton", 2, "height", "52px", "width", "100%"], [1, "msg-row", 3, "click"], [1, "avatar"], [1, "grow", "body"], [1, "row-between"], [1, "from", "truncate"], [1, "xs", "faint", "nowrap"], [1, "subj", "truncate", "d-block"], [1, "bi", "bi-exclamation", "text-danger"], [1, "xs", "muted", "truncate", "d-block"], [1, "row", "gap-4", "mt-4"], [1, "xs", "faint"], [1, "pill", "pill-info"], [1, "dot"], [1, "pill", "pill-primary"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "pill", "pill-success"], [1, "bi", "bi-stars"], [1, "pill", "pill-neutral"], [1, "pill", "pill-danger"], [1, "bi", "bi-paperclip"], [1, "empty"], [1, "bi", "bi-inbox"], [1, "mail", "fade-up"], [1, "subject"], [1, "row", "gap-12", "mt-12"], [1, "avatar", "avatar-lg"], [1, "grow"], [1, "strong"], [1, "muted", "small"], ["title", "Reply in Outlook", 1, "btn", "btn-sm"], [1, "bi", "bi-reply"], [1, "atts"], [1, "mail-body"], [1, "addin"], [1, "addin-head"], [1, "sense-mark", 2, "width", "26px", "height", "26px"], [1, "strong", "small"], [1, "addin-body"], [1, "att"], [1, "small", "strong", "truncate"], [1, "text-primary"], [1, "note"], [1, "bi", "bi-info-circle"], [1, "mt-12", 3, "events"], [1, "cta-box"], [1, "bi", "bi-envelope-paper-heart"], [1, "strong", "mt-8"], [1, "xs", "muted", "mt-4"], [1, "btn", "btn-primary", "w-full", "mt-12", 3, "click"], [1, "mt-16", 3, "events"], [1, "xs", "eyebrow", "mb-8"], [3, "events"], [1, "result", "fade-up"], ["label", "triage", 3, "value", "size", "color"], [1, "row", "gap-4", "mt-4", "wrap"], [3, "fit"], [1, "pill", 3, "ngClass"], [1, "headline", "mt-12"], [1, "kv", "mt-12"], [1, "missing", "mt-12"], [1, "col", "mt-12"], [1, "btn", "btn-primary", "w-full", 3, "click"], [1, "bi", "bi-box-arrow-up-right"], [1, "xs", "eyebrow", "mt-8"], [1, "acts"], [1, "btn", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-file-earmark-text"], [1, "bi", "bi-question-circle"], [1, "bi", "bi-person-up"], [1, "bi", "bi-x-octagon"], [1, "btn", "btn-ghost", "btn-sm", 3, "click"], [1, "bi", "bi-chat-dots"], [1, "note", "mt-12"], [1, "mt-12"], [1, "xs", "strong", "muted"], [1, "mt-8", 3, "events", "completed"], [1, "xs", "strong", "text-warning"], [1, "bi", "bi-exclamation-triangle-fill"], [1, "xs"], [1, "faint"], [3, "action", "compact"], [1, "skeleton", 2, "height", "220px"], [1, "empty", "grow"], [1, "bi", "bi-envelope-open"]], template: function InboxComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        \u0275\u0275element(4, "i", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "div")(6, "h2");
        \u0275\u0275text(7, "Submissions inbox");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "div", 5);
        \u0275\u0275element(9, "i", 6);
        \u0275\u0275text(10);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(11, "div", 7);
        \u0275\u0275repeaterCreate(12, InboxComponent_For_13_Template, 5, 5, "button", 8, _forTrack02);
        \u0275\u0275elementStart(14, "button", 9);
        \u0275\u0275listener("click", function InboxComponent_Template_button_click_14_listener() {
          return ctx.runAll();
        });
        \u0275\u0275element(15, "i", 10);
        \u0275\u0275text(16);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(17, "div", 11)(18, "div", 12);
        \u0275\u0275template(19, InboxComponent_Conditional_19_Template, 2, 1);
        \u0275\u0275repeaterCreate(20, InboxComponent_For_21_Template, 22, 14, "button", 13, _forTrack02, false, InboxComponent_ForEmpty_22_Template, 1, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "div", 14);
        \u0275\u0275template(24, InboxComponent_Conditional_24_Template, 35, 11)(25, InboxComponent_Conditional_25_Template, 3, 0);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_6_0;
        \u0275\u0275advance(10);
        \u0275\u0275textInterpolate1(" Connected \xB7 ", ctx.mailbox, " ");
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.filters);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.counts().queued === 0);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1("Process all new (", ctx.counts().queued, ") ");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(19, ctx.loading() ? 19 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.filtered());
        \u0275\u0275advance(4);
        \u0275\u0275conditional(24, (tmp_6_0 = ctx.selected()) ? 24 : 25, tmp_6_0);
      }
    }, dependencies: [NgClass, AgoPipe, MoneyPipe, PercentPipe, PipelineTrackerComponent, ScoreRingComponent, ActionReviewComponent, AppetitePillComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.inbox[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n}\n.ib-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  flex-wrap: wrap;\n  padding: 16px 24px;\n  background: var(--surface);\n  border-bottom: 1px solid var(--border);\n}\n.ol-mark[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 10px;\n  background: var(--outlook);\n  color: #fff;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n}\n.panes[_ngcontent-%COMP%] {\n  flex: 1;\n  display: grid;\n  grid-template-columns: 360px 1fr;\n  min-height: 0;\n}\n.list[_ngcontent-%COMP%] {\n  border-right: 1px solid var(--border);\n  overflow-y: auto;\n  background: var(--surface);\n}\n.msg-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  width: 100%;\n  text-align: left;\n  padding: 12px 14px;\n  border: none;\n  border-bottom: 1px solid var(--border);\n  border-left: 3px solid transparent;\n  background: none;\n  cursor: pointer;\n}\n.msg-row[_ngcontent-%COMP%]:hover {\n  background: var(--surface-2);\n}\n.msg-row.active[_ngcontent-%COMP%] {\n  background: #eef4fc;\n  border-left-color: var(--outlook);\n}\n.msg-row.unread[_ngcontent-%COMP%]   .from[_ngcontent-%COMP%], .msg-row.unread[_ngcontent-%COMP%]   .subj[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.msg-row[_ngcontent-%COMP%]   .body[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n}\n.msg-row[_ngcontent-%COMP%]   .from[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 550;\n}\n.msg-row[_ngcontent-%COMP%]   .subj[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--text);\n}\n.nowrap[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.d-block[_ngcontent-%COMP%] {\n  display: block;\n}\n.reader[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 360px;\n  min-height: 0;\n}\n.mail[_ngcontent-%COMP%] {\n  padding: 22px 28px;\n  overflow-y: auto;\n}\n.subject[_ngcontent-%COMP%] {\n  font-size: 19px;\n}\n.atts[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));\n  gap: 8px;\n  margin-top: 16px;\n}\n.att[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n  padding: 8px 10px;\n  border: 1px solid var(--border);\n  border-radius: 9px;\n  background: var(--surface);\n  min-width: 0;\n}\n.att[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  font-size: 20px;\n}\n.mail-body[_ngcontent-%COMP%] {\n  white-space: pre-wrap;\n  margin-top: 20px;\n  font-size: 14px;\n  line-height: 1.65;\n  color: #1f2937;\n  max-width: 720px;\n}\n.addin[_ngcontent-%COMP%] {\n  border-left: 1px solid var(--border);\n  background: var(--surface);\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n}\n.addin-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-bottom: 1px solid var(--border);\n  background: var(--surface-2);\n}\n.addin-body[_ngcontent-%COMP%] {\n  padding: 16px;\n  overflow-y: auto;\n  flex: 1;\n}\n.cta-box[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 18px 16px;\n  border: 1px dashed var(--primary-200);\n  border-radius: 12px;\n  background: var(--primary-50);\n}\n.cta-box[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  font-size: 26px;\n  color: var(--primary);\n}\n.note[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  padding: 10px 12px;\n  border-radius: 9px;\n  background: var(--surface-2);\n  border: 1px solid var(--border);\n  color: var(--text-2);\n}\n.headline[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  padding: 10px 12px;\n  border-radius: 9px;\n  background: var(--surface-2);\n}\n.kv[_ngcontent-%COMP%] {\n  grid-template-columns: 110px 1fr;\n  font-size: 12.5px;\n}\n.missing[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border-radius: 9px;\n  background: var(--warning-50);\n}\n.missing[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  padding-left: 18px;\n}\n.acts[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px;\n}\ndetails[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n@media (max-width: 1280px) {\n  .reader[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .addin[_ngcontent-%COMP%] {\n    border-left: none;\n    border-top: 1px solid var(--border);\n  }\n  .reader[_ngcontent-%COMP%] {\n    overflow-y: auto;\n  }\n}\n@media (max-width: 900px) {\n  .panes[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .list[_ngcontent-%COMP%] {\n    max-height: 40vh;\n  }\n}\n/*# sourceMappingURL=inbox.component-S3PI2PNH.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InboxComponent, { className: "InboxComponent", filePath: "src/app/features/inbox/inbox.component.ts", lineNumber: 29 });
})();
export {
  InboxComponent
};
//# sourceMappingURL=chunk-DT4HU5JG.js.map
