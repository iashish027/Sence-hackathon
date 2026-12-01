import {
  ModalComponent
} from "./chunk-CSTGJDDW.js";
import {
  SensePanelService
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
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-A5BCGTKP.js";
import {
  ACTION_META,
  APPETITE_META,
  AppetitePillComponent,
  BAND_META,
  CHANNEL_META,
  ChannelPillComponent,
  STATUS_META,
  SlaBadgeComponent,
  StatusPillComponent
} from "./chunk-YEC4QQEV.js";
import {
  AgoPipe,
  MoneyPipe,
  PercentPipe,
  SubmissionsApi
} from "./chunk-6XHDBENQ.js";
import {
  RouterLink
} from "./chunk-GVTWDDCV.js";
import {
  InputFlags,
  NgClass,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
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
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-7TRY75ZQ.js";

// src/app/features/submissions/submission-detail.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.name;
var _forTrack2 = ($index, $item) => $item.label;
var _forTrack3 = ($index, $item) => $item.peril;
var _forTrack4 = ($index, $item) => $item.group;
var _forTrack5 = ($index, $item) => $item.key;
var _forTrack6 = ($index, $item) => $item.year;
var _c0 = () => ["quoted", "bound", "declined"];
var _c1 = (a0) => ({ id: a0 });
function SubmissionDetailComponent_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275element(1, "i", 59);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Renewal \xB7 ", s_r2.priorPolicyNumber, "");
  }
}
function SubmissionDetailComponent_Conditional_0_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r3);
  }
}
function SubmissionDetailComponent_Conditional_0_Conditional_44_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 61);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Conditional_44_For_2_Template_button_click_0_listener() {
      const st_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.setStatus(st_r6));
    });
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const st_r6 = ctx.$implicit;
    const s_r2 = \u0275\u0275nextContext(2);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", s_r2.status === st_r6);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.statusMeta[st_r6].icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r3.statusMeta[st_r6].label, " ");
  }
}
function SubmissionDetailComponent_Conditional_0_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275repeaterCreate(1, SubmissionDetailComponent_Conditional_0_Conditional_44_For_2_Template, 3, 4, "button", 60, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.statusOptions);
  }
}
function SubmissionDetailComponent_Conditional_0_For_58_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 63);
  }
}
function SubmissionDetailComponent_Conditional_0_For_58_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 38);
  }
  if (rf & 2) {
    const k_r8 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r3.actionMeta[k_r8].icon);
  }
}
function SubmissionDetailComponent_Conditional_0_For_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 62);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_For_58_Template_button_click_0_listener() {
      const k_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.prepare(k_r8));
    });
    \u0275\u0275template(1, SubmissionDetailComponent_Conditional_0_For_58_Conditional_1_Template, 1, 0, "i", 63)(2, SubmissionDetailComponent_Conditional_0_For_58_Conditional_2_Template, 1, 1);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const k_r8 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", !!ctx_r3.drafting());
    \u0275\u0275advance();
    \u0275\u0275conditional(1, ctx_r3.drafting() === k_r8 ? 1 : 2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.actionMeta[k_r8].label, " ");
  }
}
function SubmissionDetailComponent_Conditional_0_Conditional_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "money");
  }
  if (rf & 2) {
    const s_r2 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate1(" Expiring ", \u0275\u0275pipeBind2(1, 1, s_r2.expiringPremium, "compact"), " ");
  }
}
function SubmissionDetailComponent_Conditional_0_Conditional_94_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " New business ");
  }
}
function SubmissionDetailComponent_Conditional_0_Conditional_124_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 47);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Conditional_124_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.tab.set("locations"));
    });
    \u0275\u0275element(1, "i", 64);
    \u0275\u0275text(2, "Locations ");
    \u0275\u0275elementStart(3, "span", 50);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r2 = \u0275\u0275nextContext();
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r3.tab() === "locations");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r2.locations.length);
  }
}
function SubmissionDetailComponent_Conditional_0_Conditional_134_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.pendingActions().length);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const x_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(x_r11);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const x_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(x_r12);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_Conditional_28_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 100);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r13 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275property("ngClass", ctx_r3.catClass(c_r13.level));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", c_r13.peril, " \xB7 ", c_r13.level, "");
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 99);
    \u0275\u0275text(1, "Peril exposure");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 31);
    \u0275\u0275repeaterCreate(3, SubmissionDetailComponent_Conditional_0_Case_136_Conditional_28_For_4_Template, 2, 3, "span", 100, _forTrack3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(s_r2.riskSummary.catExposure);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_For_40_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 101);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r14 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r14.guidelineRef);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_For_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 81);
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275elementStart(2, "div", 4)(3, "div", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 44);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, SubmissionDetailComponent_Conditional_0_Case_136_For_40_Conditional_7_Template, 2, 1, "span", 101);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r14 = ctx.$implicit;
    \u0275\u0275property("ngClass", r_r14.result);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", r_r14.result === "pass" ? "bi-check-circle-fill" : r_r14.result === "warn" ? "bi-exclamation-circle-fill" : "bi-x-circle-fill");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r14.rule);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r14.detail);
    \u0275\u0275advance();
    \u0275\u0275conditional(7, r_r14.guidelineRef ? 7 : -1);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_For_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 102);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r15 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r15.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r15.limit);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r15.deductible);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_For_74_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89)(1, "div", 103)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 104);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 105);
    \u0275\u0275element(7, "span", 106)(8, "span", 107);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 108);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r16 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("title", f_r16.detail);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(f_r16.label);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-success", f_r16.impact > 0)("text-danger", f_r16.impact < 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", f_r16.impact > 0 ? "+" : "", "", f_r16.impact, "");
    \u0275\u0275advance(3);
    \u0275\u0275styleProp("width", ctx_r3.Math.abs(f_r16.impact) / ctx_r3.factorMax() * 50, "%");
    \u0275\u0275classProp("pos", f_r16.impact > 0)("neg", f_r16.impact < 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r16.detail);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 109);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Case_136_Conditional_80_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.prepare("info_request"));
    });
    \u0275\u0275element(1, "i", 110);
    \u0275\u0275text(2, "Request from broker");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", !!ctx_r3.drafting());
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_For_83_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 108);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "ago");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r18 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Requested ", \u0275\u0275pipeBind1(2, 1, m_r18.requestedAt), "");
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_For_83_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 114);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Case_136_For_83_Conditional_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const m_r18 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.resolve(m_r18.id));
    });
    \u0275\u0275element(1, "i", 115);
    \u0275\u0275elementEnd();
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_For_83_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 111);
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275elementStart(2, "div", 4)(3, "div", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 44);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 112)(8, "span", 100);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SubmissionDetailComponent_Conditional_0_Case_136_For_83_Conditional_10_Template, 3, 3, "span", 108);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(11, SubmissionDetailComponent_Conditional_0_Case_136_For_83_Conditional_11_Template, 2, 0, "button", 113);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r18 = ctx.$implicit;
    \u0275\u0275classProp("done", m_r18.resolved);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", m_r18.resolved ? "bi-check-circle-fill text-success" : m_r18.importance === "required" ? "bi-exclamation-triangle-fill text-warning" : "bi-info-circle text-info");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(m_r18.field);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r18.reason);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", m_r18.importance === "required" ? "pill-warning" : "pill-neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r18.importance);
    \u0275\u0275advance();
    \u0275\u0275conditional(10, m_r18.requestedAt ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(11, !m_r18.resolved ? 11 : -1);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_ForEmpty_84_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 94);
    \u0275\u0275element(1, "i", 116);
    \u0275\u0275text(2, " Submission is complete. Nothing missing.");
    \u0275\u0275elementEnd();
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_Conditional_123_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 98);
    \u0275\u0275element(1, "i", 117);
    \u0275\u0275text(2, "View source email in Outlook inbox");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(1, _c1, s_r2.sourceEmailId));
  }
}
function SubmissionDetailComponent_Conditional_0_Case_136_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 65)(1, "div", 66)(2, "div", 67)(3, "div", 68)(4, "h3");
    \u0275\u0275element(5, "i", 69);
    \u0275\u0275text(6, "Risk summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 8);
    \u0275\u0275element(8, "i", 26);
    \u0275\u0275text(9, "AI generated");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 70)(11, "div", 71);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 72);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 73)(16, "div")(17, "div", 74);
    \u0275\u0275text(18, "Strengths");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "ul", 75);
    \u0275\u0275repeaterCreate(20, SubmissionDetailComponent_Conditional_0_Case_136_For_21_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div")(23, "div", 76);
    \u0275\u0275text(24, "Concerns");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "ul", 77);
    \u0275\u0275repeaterCreate(26, SubmissionDetailComponent_Conditional_0_Case_136_For_27_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(28, SubmissionDetailComponent_Conditional_0_Case_136_Conditional_28_Template, 5, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "div", 67)(30, "div", 68)(31, "h3");
    \u0275\u0275element(32, "i", 78);
    \u0275\u0275text(33, "Appetite fit");
    \u0275\u0275elementEnd();
    \u0275\u0275element(34, "sense-appetite", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 70)(36, "p", 79);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 80);
    \u0275\u0275repeaterCreate(39, SubmissionDetailComponent_Conditional_0_Case_136_For_40_Template, 8, 5, "div", 81, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 67)(42, "div", 68)(43, "h3");
    \u0275\u0275element(44, "i", 82);
    \u0275\u0275text(45, "Coverage requested");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "span", 30);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "table", 83)(49, "thead")(50, "tr")(51, "th");
    \u0275\u0275text(52, "Coverage");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(53, "th");
    \u0275\u0275text(54, "Limit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(55, "th");
    \u0275\u0275text(56, "Deductible");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(57, "tbody");
    \u0275\u0275repeaterCreate(58, SubmissionDetailComponent_Conditional_0_Case_136_For_59_Template, 7, 3, "tr", null, _forTrack1);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(60, "div", 66)(61, "div", 67)(62, "div", 68)(63, "h3");
    \u0275\u0275element(64, "i", 84);
    \u0275\u0275text(65, "Triage score");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "button", 85);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Case_136_Template_button_click_66_listener() {
      \u0275\u0275restoreView(_r10);
      const s_r2 = \u0275\u0275nextContext();
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.ask("Why does " + s_r2.insuredName + " have this triage score?"));
    });
    \u0275\u0275text(67, "Explain");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(68, "div", 70)(69, "div", 86);
    \u0275\u0275element(70, "sense-score-ring", 87);
    \u0275\u0275elementStart(71, "div", 88);
    \u0275\u0275text(72);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(73, SubmissionDetailComponent_Conditional_0_Case_136_For_74_Template, 11, 15, "div", 89, _forTrack2);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(75, "div", 67)(76, "div", 68)(77, "h3");
    \u0275\u0275element(78, "i", 90);
    \u0275\u0275text(79, "Missing information");
    \u0275\u0275elementEnd();
    \u0275\u0275template(80, SubmissionDetailComponent_Conditional_0_Case_136_Conditional_80_Template, 3, 1, "button", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "div", 92);
    \u0275\u0275repeaterCreate(82, SubmissionDetailComponent_Conditional_0_Case_136_For_83_Template, 12, 9, "div", 93, _forTrack0, false, SubmissionDetailComponent_Conditional_0_Case_136_ForEmpty_84_Template, 3, 0, "div", 94);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(85, "div", 67)(86, "div", 68)(87, "h3");
    \u0275\u0275element(88, "i", 13);
    \u0275\u0275text(89, "Insured & broker");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(90, "div", 70)(91, "dl", 95)(92, "dt");
    \u0275\u0275text(93, "Revenue");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "dd");
    \u0275\u0275text(95);
    \u0275\u0275pipe(96, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(97, "dt");
    \u0275\u0275text(98, "Employees");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "dd");
    \u0275\u0275text(100);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(101, "dt");
    \u0275\u0275text(102, "Years in business");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(103, "dd");
    \u0275\u0275text(104);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(105, "dt");
    \u0275\u0275text(106, "Broker");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(107, "dd");
    \u0275\u0275text(108);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(109, "dt");
    \u0275\u0275text(110, "Agency");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(111, "dd");
    \u0275\u0275text(112);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(113, "dt");
    \u0275\u0275text(114, "Broker hit ratio");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(115, "dd");
    \u0275\u0275text(116);
    \u0275\u0275pipe(117, "pct");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(118, "dt");
    \u0275\u0275text(119, "Email");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(120, "dd", 96)(121, "a", 97);
    \u0275\u0275text(122);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(123, SubmissionDetailComponent_Conditional_0_Case_136_Conditional_123_Template, 3, 3, "a", 98);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const s_r2 = \u0275\u0275nextContext();
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275textInterpolate(s_r2.riskSummary.headline);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r2.riskSummary.narrative);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(s_r2.riskSummary.strengths);
    \u0275\u0275advance(6);
    \u0275\u0275repeater(s_r2.riskSummary.concerns);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(28, s_r2.riskSummary.catExposure.length ? 28 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275property("fit", s_r2.appetite.fit);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r2.appetite.summary);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(s_r2.appetite.rules);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(s_r2.requestedLimit);
    \u0275\u0275advance(11);
    \u0275\u0275repeater(s_r2.coverages);
    \u0275\u0275advance(12);
    \u0275\u0275property("value", s_r2.triage.score)("size", 72)("color", ctx_r3.bandMeta[s_r2.triage.band].color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r2.triage.recommendation);
    \u0275\u0275advance();
    \u0275\u0275repeater(s_r2.triage.factors);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(80, ctx_r3.openMissing().length ? 80 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(s_r2.missingInfo);
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(96, 22, s_r2.annualRevenue, "compact"));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(s_r2.employees.toLocaleString());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r2.yearsInBusiness);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r2.broker.name);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", s_r2.broker.agency, " (", s_r2.broker.tier, ")");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(117, 25, s_r2.broker.hitRatio));
    \u0275\u0275advance(5);
    \u0275\u0275property("href", "mailto:" + s_r2.broker.email, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r2.broker.email);
    \u0275\u0275advance();
    \u0275\u0275conditional(123, s_r2.sourceEmailId ? 123 : -1);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 125)(1, "input", 132);
    \u0275\u0275twoWayListener("ngModelChange", function SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_4_Template_input_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r3 = \u0275\u0275nextContext(5);
      \u0275\u0275twoWayBindingSet(ctx_r3.editValue, $event) || (ctx_r3.editValue = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown.enter", function SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_4_Template_input_keydown_enter_1_listener() {
      \u0275\u0275restoreView(_r20);
      const f_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.saveEdit(f_r21.key));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 133);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_4_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r20);
      const f_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.saveEdit(f_r21.key));
    });
    \u0275\u0275text(3, "Save");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 85);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_4_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r20);
      const ctx_r3 = \u0275\u0275nextContext(5);
      return \u0275\u0275resetView(ctx_r3.editingKey.set(null));
    });
    \u0275\u0275text(5, "Cancel");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(5);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.editValue);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 134);
    \u0275\u0275text(1, "Edited");
    \u0275\u0275elementEnd();
  }
}
function SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 102);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_5_Conditional_2_Template, 2, 0, "span", 134);
  }
  if (rf & 2) {
    const f_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r21.value);
    \u0275\u0275advance();
    \u0275\u0275conditional(2, f_r21.edited ? 2 : -1);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const f_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" \xB7 p.", f_r21.page, " ");
  }
}
function SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 135);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_18_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r22);
      const f_r21 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r3.startEdit(f_r21));
    });
    \u0275\u0275element(1, "i", 118);
    \u0275\u0275elementEnd();
  }
}
function SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 124);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275template(4, SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_4_Template, 6, 1, "div", 125)(5, SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_5_Template, 3, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td")(7, "div", 126)(8, "span", 127);
    \u0275\u0275element(9, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 128);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "pct");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "td", 44);
    \u0275\u0275element(14, "i", 129);
    \u0275\u0275text(15);
    \u0275\u0275template(16, SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_16_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 130);
    \u0275\u0275template(18, SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Conditional_18_Template, 2, 0, "button", 131);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r21 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r21.label);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(4, ctx_r3.editingKey() === f_r21.key ? 4 : 5);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r3.confClass(f_r21.confidence));
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", f_r21.confidence * 100, "%");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(12, 9, f_r21.confidence));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", f_r21.source, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(16, f_r21.page ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(18, ctx_r3.editingKey() !== f_r21.key ? 18 : -1);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_137_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tbody")(1, "tr", 122)(2, "td", 123);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(4, SubmissionDetailComponent_Conditional_0_Case_137_For_22_For_5_Template, 19, 11, "tr", null, _forTrack5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const g_r23 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(g_r23.group);
    \u0275\u0275advance();
    \u0275\u0275repeater(g_r23.fields);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_137_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67)(1, "div", 68)(2, "h3");
    \u0275\u0275element(3, "i", 49);
    \u0275\u0275text(4, "Extracted fields");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 30);
    \u0275\u0275text(6, "Click ");
    \u0275\u0275element(7, "i", 118);
    \u0275\u0275text(8, " to correct a value. Corrections train the extractor.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "table", 83)(10, "thead")(11, "tr")(12, "th", 119);
    \u0275\u0275text(13, "Field");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 120);
    \u0275\u0275text(17, "Confidence");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 121);
    \u0275\u0275text(19, "Source");
    \u0275\u0275elementEnd();
    \u0275\u0275element(20, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(21, SubmissionDetailComponent_Conditional_0_Case_137_For_22_Template, 6, 1, "tbody", null, _forTrack4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(21);
    \u0275\u0275repeater(ctx_r3.fieldGroups());
  }
}
function SubmissionDetailComponent_Conditional_0_Case_138_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 137)(1, "div", 138)(2, "span", 139);
    \u0275\u0275element(3, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 4)(5, "div", 140);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 141);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "dl", 142)(10, "dt");
    \u0275\u0275text(11, "Pages");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "dd");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "dt");
    \u0275\u0275text(15, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "dd");
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "dt");
    \u0275\u0275text(19, "Fields extracted");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "dd");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "dt");
    \u0275\u0275text(23, "Confidence");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "dd");
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "pct");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "dt");
    \u0275\u0275text(28, "Received");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "dd");
    \u0275\u0275text(30);
    \u0275\u0275pipe(31, "ago");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r24 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r3.docIcon(d_r24.type));
    \u0275\u0275advance(2);
    \u0275\u0275property("title", d_r24.name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(d_r24.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(d_r24.type);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(d_r24.pages);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", d_r24.sizeKb, " KB");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(d_r24.extractedFields);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(26, 9, d_r24.confidence));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(31, 11, d_r24.receivedAt));
  }
}
function SubmissionDetailComponent_Conditional_0_Case_138_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 136);
    \u0275\u0275repeaterCreate(1, SubmissionDetailComponent_Conditional_0_Case_138_For_2_Template, 32, 13, "div", 137, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(s_r2.documents);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_139_For_32_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 146);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_139_For_32_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 149);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_139_For_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 124);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td")(4, "div", 144);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 44);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td", 88);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 88);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 145);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td");
    \u0275\u0275template(15, SubmissionDetailComponent_Conditional_0_Case_139_For_32_Conditional_15_Template, 1, 0, "i", 146)(16, SubmissionDetailComponent_Conditional_0_Case_139_For_32_Conditional_16_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td")(18, "span", 100);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "td", 147);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td", 148);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "money");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r25 = ctx.$implicit;
    const i_r26 = ctx.$index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r26 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(l_r25.address);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", l_r25.city, ", ", l_r25.state, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r25.occupancy);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r25.construction);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r25.yearBuilt);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(15, l_r25.sprinklered ? 15 : 16);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", l_r25.floodZone === "AE" ? "pill-danger" : l_r25.floodZone === "X500" ? "pill-warning" : "pill-neutral");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r25.floodZone);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-danger", l_r25.distanceToCoastMi < 5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", l_r25.distanceToCoastMi, " mi");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(24, 14, l_r25.tiv, "compact"));
  }
}
function SubmissionDetailComponent_Conditional_0_Case_139_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 67)(1, "div", 68)(2, "h3");
    \u0275\u0275element(3, "i", 64);
    \u0275\u0275text(4, "Schedule of values");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 30);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 143)(9, "table", 83)(10, "thead")(11, "tr")(12, "th");
    \u0275\u0275text(13, "#");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Address");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Occupancy");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th");
    \u0275\u0275text(19, "Construction");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th");
    \u0275\u0275text(21, "Year");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "th");
    \u0275\u0275text(23, "Sprinklered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "th");
    \u0275\u0275text(25, "Flood zone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "th", 130);
    \u0275\u0275text(27, "Dist. to coast");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "th", 130);
    \u0275\u0275text(29, "TIV");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(30, "tbody");
    \u0275\u0275repeaterCreate(31, SubmissionDetailComponent_Conditional_0_Case_139_For_32_Template, 25, 17, "tr", null, _forTrack0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const s_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", s_r2.locationsCount, " locations \xB7 ", \u0275\u0275pipeBind2(7, 2, s_r2.tiv, "compact"), "");
    \u0275\u0275advance(25);
    \u0275\u0275repeater(s_r2.locations);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_140_For_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 102);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 147);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 147);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 147);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 147);
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 30);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r27 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r27.year);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r27.claims);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 6, l_r27.incurred));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 8, l_r27.paid));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 10, l_r27.largestLoss));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(l_r27.description);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_140_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 150)(1, "div", 151)(2, "div", 36);
    \u0275\u0275text(3, "Claims (5 yrs)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 43);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 151)(7, "div", 36);
    \u0275\u0275text(8, "Total incurred");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 43);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 151)(13, "div", 36);
    \u0275\u0275text(14, "Largest loss");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 43);
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 151)(19, "div", 36);
    \u0275\u0275text(20, "Est. loss ratio");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 43);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "pct");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 67)(25, "div", 68)(26, "h3");
    \u0275\u0275element(27, "i", 53);
    \u0275\u0275text(28, "Loss runs");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 44);
    \u0275\u0275text(30, "Extracted from loss run documents");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "table", 83)(32, "thead")(33, "tr")(34, "th");
    \u0275\u0275text(35, "Policy year");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "th", 130);
    \u0275\u0275text(37, "Claims");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "th", 130);
    \u0275\u0275text(39, "Incurred");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "th", 130);
    \u0275\u0275text(41, "Paid");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "th", 130);
    \u0275\u0275text(43, "Largest");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "th");
    \u0275\u0275text(45, "Description");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "tbody");
    \u0275\u0275repeaterCreate(47, SubmissionDetailComponent_Conditional_0_Case_140_For_48_Template, 16, 12, "tr", null, _forTrack6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r2 = \u0275\u0275nextContext();
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r3.lossTotals().claims);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 8, ctx_r3.lossTotals().incurred, "compact"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(17, 11, ctx_r3.lossTotals().largest, "compact"));
    \u0275\u0275advance(5);
    \u0275\u0275classProp("text-danger", ctx_r3.lossRatio() > 0.45)("text-success", ctx_r3.lossRatio() <= 0.45);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(23, 14, ctx_r3.lossRatio()));
    \u0275\u0275advance(25);
    \u0275\u0275repeater(s_r2.lossHistory);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_141_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "span", 156);
    \u0275\u0275element(2, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 4)(4, "div", 88)(5, "b");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 157)(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "ago");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "sense-channel", 158);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const e_r29 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "k-" + e_r29.kind);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.timelineIcon(e_r29.kind));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(e_r29.actor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", e_r29.text, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 6, e_r29.at));
    \u0275\u0275advance(2);
    \u0275\u0275property("channel", e_r29.channel);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_141_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 67)(1, "div", 68)(2, "h3");
    \u0275\u0275element(3, "i", 54);
    \u0275\u0275text(4, "Activity");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 70)(6, "div", 152)(7, "input", 153);
    \u0275\u0275twoWayListener("ngModelChange", function SubmissionDetailComponent_Conditional_0_Case_141_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r28);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.note, $event) || (ctx_r3.note = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown.enter", function SubmissionDetailComponent_Conditional_0_Case_141_Template_input_keydown_enter_7_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.addNote());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 154);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Case_141_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r28);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.addNote());
    });
    \u0275\u0275text(9, "Add note");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "ol", 155);
    \u0275\u0275repeaterCreate(11, SubmissionDetailComponent_Conditional_0_Case_141_For_12_Template, 13, 8, "li", null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.note);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r3.note.trim());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r3.sortedTimeline());
  }
}
function SubmissionDetailComponent_Conditional_0_Case_142_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "sense-action-review", 159);
  }
  if (rf & 2) {
    const a_r30 = ctx.$implicit;
    \u0275\u0275property("action", a_r30);
  }
}
function SubmissionDetailComponent_Conditional_0_Case_142_ForEmpty_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 160);
    \u0275\u0275element(1, "i", 26);
    \u0275\u0275text(2, " No agent drafts yet. Use ");
    \u0275\u0275elementStart(3, "b");
    \u0275\u0275text(4, "Sense recommends");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " above to prepare a quote, referral note, decline letter or broker email. ");
    \u0275\u0275elementEnd();
  }
}
function SubmissionDetailComponent_Conditional_0_Case_142_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66);
    \u0275\u0275repeaterCreate(1, SubmissionDetailComponent_Conditional_0_Case_142_For_2_Template, 1, 1, "sense-action-review", 159, _forTrack0, false, SubmissionDetailComponent_Conditional_0_Case_142_ForEmpty_3_Template, 6, 0, "div", 160);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.actions());
  }
}
function SubmissionDetailComponent_Conditional_0_Conditional_143_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "sense-modal", 161);
    \u0275\u0275listener("closed", function SubmissionDetailComponent_Conditional_0_Conditional_143_Template_sense_modal_closed_0_listener() {
      \u0275\u0275restoreView(_r31);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.modalAction.set(null));
    });
    \u0275\u0275element(1, "sense-action-review", 159);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r32 = ctx;
    \u0275\u0275property("title", "Review: " + a_r32.title)("width", 720);
    \u0275\u0275advance();
    \u0275\u0275property("action", a_r32);
  }
}
function SubmissionDetailComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0)(1, "a", 1);
    \u0275\u0275element(2, "i", 2);
    \u0275\u0275text(3, " Submissions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "h1");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "sense-status", 6);
    \u0275\u0275template(10, SubmissionDetailComponent_Conditional_0_Conditional_10_Template, 3, 1, "span", 7);
    \u0275\u0275repeaterCreate(11, SubmissionDetailComponent_Conditional_0_For_12_Template, 2, 1, "span", 8, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 9)(14, "span", 10);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "span");
    \u0275\u0275element(17, "i", 11);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275element(20, "i", 12);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span");
    \u0275\u0275element(23, "i", 13);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span");
    \u0275\u0275element(26, "i", 14);
    \u0275\u0275text(27);
    \u0275\u0275elementStart(28, "span", 15);
    \u0275\u0275text(29);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275element(31, "i", 16);
    \u0275\u0275text(32);
    \u0275\u0275pipe(33, "ago");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275element(35, "i", 17);
    \u0275\u0275text(36);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "div", 18);
    \u0275\u0275element(38, "sense-sla", 19);
    \u0275\u0275elementStart(39, "div", 20)(40, "button", 21);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Template_button_click_40_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.statusMenu.set(!ctx_r3.statusMenu()));
    });
    \u0275\u0275element(41, "i", 22);
    \u0275\u0275text(42, "Status ");
    \u0275\u0275element(43, "i", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275template(44, SubmissionDetailComponent_Conditional_0_Conditional_44_Template, 3, 0, "div", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "button", 25);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Template_button_click_45_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.ask());
    });
    \u0275\u0275element(46, "i", 26);
    \u0275\u0275text(47, "Ask Sense");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(48, "div", 27)(49, "span", 28);
    \u0275\u0275element(50, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "div", 4)(52, "div", 29);
    \u0275\u0275text(53, "Sense recommends");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div", 30);
    \u0275\u0275text(55);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(56, "div", 31);
    \u0275\u0275repeaterCreate(57, SubmissionDetailComponent_Conditional_0_For_58_Template, 4, 3, "button", 32, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(59, "div", 33)(60, "div", 34);
    \u0275\u0275element(61, "sense-score-ring", 35);
    \u0275\u0275elementStart(62, "div")(63, "div", 36);
    \u0275\u0275text(64, "Triage score");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(65, "span", 37);
    \u0275\u0275element(66, "i", 38);
    \u0275\u0275text(67);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(68, "div", 34);
    \u0275\u0275element(69, "sense-score-ring", 39);
    \u0275\u0275elementStart(70, "div")(71, "div", 36);
    \u0275\u0275text(72, "Appetite fit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(73, "div", 40);
    \u0275\u0275element(74, "sense-appetite", 41);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(75, "div", 42)(76, "div", 36);
    \u0275\u0275text(77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(78, "div", 43);
    \u0275\u0275text(79);
    \u0275\u0275pipe(80, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "div", 44);
    \u0275\u0275text(82);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(83, "div", 42)(84, "div", 36);
    \u0275\u0275text(85, "Target / Indicated");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "div", 43);
    \u0275\u0275text(87);
    \u0275\u0275pipe(88, "money");
    \u0275\u0275elementStart(89, "span", 45);
    \u0275\u0275text(90);
    \u0275\u0275pipe(91, "money");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(92, "div", 44);
    \u0275\u0275template(93, SubmissionDetailComponent_Conditional_0_Conditional_93_Template, 2, 4)(94, SubmissionDetailComponent_Conditional_0_Conditional_94_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(95, "div", 42)(96, "div", 36);
    \u0275\u0275text(97, "Extraction");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "div", 43);
    \u0275\u0275text(99);
    \u0275\u0275pipe(100, "pct");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(101, "div", 44);
    \u0275\u0275text(102);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(103, "div", 42)(104, "div", 36);
    \u0275\u0275text(105, "Missing info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(106, "div", 43);
    \u0275\u0275text(107);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "div", 44);
    \u0275\u0275text(109);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(110, "div", 46)(111, "button", 47);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Template_button_click_111_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.tab.set("overview"));
    });
    \u0275\u0275element(112, "i", 48);
    \u0275\u0275text(113, "Overview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(114, "button", 47);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Template_button_click_114_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.tab.set("extracted"));
    });
    \u0275\u0275element(115, "i", 49);
    \u0275\u0275text(116, "Extracted data ");
    \u0275\u0275elementStart(117, "span", 50);
    \u0275\u0275text(118);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(119, "button", 47);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Template_button_click_119_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.tab.set("documents"));
    });
    \u0275\u0275element(120, "i", 51);
    \u0275\u0275text(121, "Documents ");
    \u0275\u0275elementStart(122, "span", 50);
    \u0275\u0275text(123);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(124, SubmissionDetailComponent_Conditional_0_Conditional_124_Template, 5, 3, "button", 52);
    \u0275\u0275elementStart(125, "button", 47);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Template_button_click_125_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.tab.set("losses"));
    });
    \u0275\u0275element(126, "i", 53);
    \u0275\u0275text(127, "Loss history");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(128, "button", 47);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Template_button_click_128_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.tab.set("activity"));
    });
    \u0275\u0275element(129, "i", 54);
    \u0275\u0275text(130, "Activity");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(131, "button", 47);
    \u0275\u0275listener("click", function SubmissionDetailComponent_Conditional_0_Template_button_click_131_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.tab.set("actions"));
    });
    \u0275\u0275element(132, "i", 55);
    \u0275\u0275text(133, "Agent actions ");
    \u0275\u0275template(134, SubmissionDetailComponent_Conditional_0_Conditional_134_Template, 2, 1, "span", 56);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(135, "div", 57);
    \u0275\u0275template(136, SubmissionDetailComponent_Conditional_0_Case_136_Template, 124, 27)(137, SubmissionDetailComponent_Conditional_0_Case_137_Template, 23, 0)(138, SubmissionDetailComponent_Conditional_0_Case_138_Template, 3, 0)(139, SubmissionDetailComponent_Conditional_0_Case_139_Template, 33, 5)(140, SubmissionDetailComponent_Conditional_0_Case_140_Template, 49, 16)(141, SubmissionDetailComponent_Conditional_0_Case_141_Template, 13, 2)(142, SubmissionDetailComponent_Conditional_0_Case_142_Template, 4, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(143, SubmissionDetailComponent_Conditional_0_Conditional_143_Template, 2, 3, "sense-modal", 58);
  }
  if (rf & 2) {
    let tmp_50_0;
    let tmp_51_0;
    const s_r2 = ctx;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(s_r2.insuredName);
    \u0275\u0275advance();
    \u0275\u0275property("status", s_r2.status);
    \u0275\u0275advance();
    \u0275\u0275conditional(10, s_r2.isRenewal ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(s_r2.tags);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r2.reference);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r2.lob);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r2.state);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", s_r2.industry, " (", s_r2.naics, ")");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", s_r2.broker.name, ", ", s_r2.broker.agency, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r2.broker.tier);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Eff. ", \u0275\u0275pipeBind1(33, 59, s_r2.effectiveDate), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r2.underwriter.name);
    \u0275\u0275advance(2);
    \u0275\u0275property("dueAt", s_r2.slaDueAt)("closed", \u0275\u0275pureFunction0(72, _c0).includes(s_r2.status));
    \u0275\u0275advance(6);
    \u0275\u0275conditional(44, ctx_r3.statusMenu() ? 44 : -1);
    \u0275\u0275advance(11);
    \u0275\u0275textInterpolate(s_r2.triage.recommendation);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.agentKinds);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", s_r2.triage.score)("size", 62)("color", ctx_r3.bandMeta[s_r2.triage.band].color);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r3.bandMeta[s_r2.triage.band].pill);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.bandMeta[s_r2.triage.band].icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.bandMeta[s_r2.triage.band].label);
    \u0275\u0275advance(2);
    \u0275\u0275property("value", s_r2.appetite.score)("size", 62)("color", s_r2.appetite.fit === "in" ? "#12a46b" : s_r2.appetite.fit === "borderline" ? "#d97706" : "#e5484d");
    \u0275\u0275advance(5);
    \u0275\u0275property("fit", s_r2.appetite.fit);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r2.lob === "Commercial Property" ? "TIV" : "Exposure");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(80, 61, s_r2.tiv, "compact"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", s_r2.locationsCount, " location", s_r2.locationsCount === 1 ? "" : "s", "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind2(88, 64, s_r2.targetPremium, "compact"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("/ ", s_r2.indicatedPremium ? \u0275\u0275pipeBind2(91, 67, s_r2.indicatedPremium, "compact") : "\u2014", "");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(93, s_r2.expiringPremium ? 93 : 94);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(100, 70, s_r2.extraction.overallConfidence));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", s_r2.extraction.fields.length, " fields \xB7 ", s_r2.documents.length, " docs");
    \u0275\u0275advance();
    \u0275\u0275classProp("warn", ctx_r3.openMissing().length);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r3.openMissing().length);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.openMissing().length ? "items outstanding" : "Complete");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r3.tab() === "overview");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r3.tab() === "extracted");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r2.extraction.fields.length);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r3.tab() === "documents");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r2.documents.length);
    \u0275\u0275advance();
    \u0275\u0275conditional(124, s_r2.locations.length ? 124 : -1);
    \u0275\u0275advance();
    \u0275\u0275classProp("active", ctx_r3.tab() === "losses");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r3.tab() === "activity");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("active", ctx_r3.tab() === "actions");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(134, ctx_r3.pendingActions().length ? 134 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(136, (tmp_50_0 = ctx_r3.tab()) === "overview" ? 136 : tmp_50_0 === "extracted" ? 137 : tmp_50_0 === "documents" ? 138 : tmp_50_0 === "locations" ? 139 : tmp_50_0 === "losses" ? 140 : tmp_50_0 === "activity" ? 141 : tmp_50_0 === "actions" ? 142 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275conditional(143, (tmp_51_0 = ctx_r3.modalAction()) ? 143 : -1, tmp_51_0);
  }
}
function SubmissionDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "div", 162)(2, "div", 163)(3, "div", 164);
    \u0275\u0275elementStart(4, "div", 73);
    \u0275\u0275element(5, "div", 165)(6, "div", 165);
    \u0275\u0275elementEnd()();
  }
}
var SubmissionDetailComponent = class _SubmissionDetailComponent {
  constructor() {
    this.api = inject(SubmissionsApi);
    this.toast = inject(ToastService);
    this.approvals = inject(ApprovalsStore);
    this.panel = inject(SensePanelService);
    this.id = input.required();
    this.Math = Math;
    this.bandMeta = BAND_META;
    this.appetiteMeta = APPETITE_META;
    this.actionMeta = ACTION_META;
    this.channelMeta = CHANNEL_META;
    this.statusMeta = STATUS_META;
    this.s = signal(null);
    this.tab = signal("overview");
    this.drafting = signal(null);
    this.modalAction = signal(null);
    this.editingKey = signal(null);
    this.editValue = "";
    this.note = "";
    this.statusMenu = signal(false);
    this.actions = computed(() => this.approvals.actions().filter((a) => a.submissionId === this.id()));
    this.pendingActions = computed(() => this.actions().filter((a) => a.status === "pending"));
    this.openMissing = computed(() => this.s()?.missingInfo.filter((m) => !m.resolved) ?? []);
    this.fieldGroups = computed(() => {
      const groups = /* @__PURE__ */ new Map();
      (this.s()?.extraction.fields ?? []).forEach((f) => groups.set(f.group, [...groups.get(f.group) ?? [], f]));
      return [...groups.entries()].map(([group, fields]) => ({ group, fields }));
    });
    this.lossTotals = computed(() => {
      const l = this.s()?.lossHistory ?? [];
      return {
        claims: l.reduce((a, x) => a + x.claims, 0),
        incurred: l.reduce((a, x) => a + x.incurred, 0),
        paid: l.reduce((a, x) => a + x.paid, 0),
        largest: Math.max(0, ...l.map((x) => x.largestLoss))
      };
    });
    this.lossRatio = computed(() => {
      const s = this.s();
      if (!s)
        return 0;
      const premium5y = (s.expiringPremium ?? s.targetPremium) * 5;
      return this.lossTotals().incurred / premium5y;
    });
    this.factorMax = computed(() => Math.max(1, ...(this.s()?.triage.factors ?? []).map((f) => Math.abs(f.impact))));
    this.sortedTimeline = computed(() => [...this.s()?.timeline ?? []].sort((a, b) => +new Date(b.at) - +new Date(a.at)));
    this.agentKinds = ["quote", "info_request", "referral_note", "decline_letter", "broker_email"];
    this.statusOptions = ["in_review", "awaiting_info", "referred", "quoted", "bound", "declined"];
    effect(() => {
      const id = this.id();
      untracked(() => this.load(id));
    }, { allowSignalWrites: true });
    let lastSent = -1;
    effect(() => {
      const sent = this.actions().filter((a) => a.status === "sent").length;
      if (lastSent >= 0 && sent !== lastSent)
        untracked(() => this.load(this.id(), true));
      lastSent = sent;
    }, { allowSignalWrites: true });
  }
  load(id, silent = false) {
    if (!silent)
      this.s.set(null);
    this.api.get(id).subscribe({
      next: (s) => this.s.set(s),
      error: () => this.toast.error("Submission not found")
    });
  }
  prepare(kind) {
    const s = this.s();
    if (!s)
      return;
    this.drafting.set(kind);
    this.approvals.request(kind, s.id, "web").subscribe({
      next: (a) => {
        this.drafting.set(null);
        this.modalAction.set(a);
      },
      error: () => this.drafting.set(null)
    });
  }
  ask(prompt) {
    const s = this.s();
    this.panel.show({ submissionId: s?.id, submissionLabel: s?.insuredName, prompt });
  }
  setStatus(status) {
    this.statusMenu.set(false);
    this.api.updateStatus(this.id(), status).subscribe((s) => {
      this.s.set(s);
      this.toast.success(`Status set to ${STATUS_META[status].label}`);
    });
  }
  startEdit(f) {
    this.editingKey.set(f.key);
    this.editValue = f.value;
  }
  saveEdit(key) {
    this.api.updateField(this.id(), key, this.editValue).subscribe((s) => {
      this.s.set(s);
      this.editingKey.set(null);
      this.toast.success("Field corrected", "Sense will use your correction for future extractions.");
    });
  }
  resolve(missingId) {
    this.api.resolveMissingInfo(this.id(), missingId).subscribe((s) => this.s.set(s));
  }
  addNote() {
    const text = this.note.trim();
    if (!text)
      return;
    this.api.addNote(this.id(), text).subscribe((s) => {
      this.s.set(s);
      this.note = "";
    });
  }
  confClass(c) {
    return c >= 0.92 ? "hi" : c >= 0.85 ? "mid" : "lo";
  }
  docIcon(type) {
    if (type === "SOV")
      return "bi-file-earmark-spreadsheet";
    if (type === "Broker Email")
      return "bi-envelope";
    if (type === "Loss Run")
      return "bi-graph-down";
    return "bi-file-earmark-pdf";
  }
  catClass(level) {
    return { Low: "pill-success", Moderate: "pill-info", High: "pill-warning", Severe: "pill-danger" }[level] ?? "pill-neutral";
  }
  timelineIcon(kind) {
    return { email: "bi-envelope", pipeline: "bi-cpu", status: "bi-arrow-left-right", note: "bi-sticky", agent: "bi-stars", approval: "bi-shield-check", nudge: "bi-bell" }[kind] ?? "bi-dot";
  }
  static {
    this.\u0275fac = function SubmissionDetailComponent_Factory(t) {
      return new (t || _SubmissionDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SubmissionDetailComponent, selectors: [["sense-submission-detail"]], inputs: { id: [InputFlags.SignalBased, "id"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 2, vars: 1, consts: [[1, "page"], ["routerLink", "/app/submissions", 1, "back", "small"], [1, "bi", "bi-arrow-left"], [1, "head"], [1, "grow"], [1, "row", "gap-8", "wrap"], [3, "status"], [1, "pill", "pill-neutral"], [1, "pill", "pill-primary"], [1, "meta", "muted", "small", "mt-4"], [1, "mono"], [1, "bi", "bi-layers"], [1, "bi", "bi-geo-alt"], [1, "bi", "bi-building"], [1, "bi", "bi-person-badge"], [1, "pill", "pill-neutral", "xs"], [1, "bi", "bi-calendar-event"], [1, "bi", "bi-person"], [1, "head-actions"], [3, "dueAt", "closed"], [1, "menu-wrap"], [1, "btn", 3, "click"], [1, "bi", "bi-arrow-left-right"], [1, "bi", "bi-chevron-down", "xs"], [1, "menu", "fade-up"], [1, "btn", "btn-soft", 3, "click"], [1, "bi", "bi-stars"], [1, "agent-bar"], [1, "sense-mark", 2, "width", "28px", "height", "28px"], [1, "small", "strong"], [1, "small", "muted"], [1, "row", "wrap"], [1, "btn", "btn-sm", 3, "disabled"], [1, "strip"], [1, "tile"], ["label", "triage", 3, "value", "size", "color"], [1, "eyebrow"], [1, "pill", "mt-4", 3, "ngClass"], [1, "bi", 3, "ngClass"], ["label", "appetite", 3, "value", "size", "color"], [1, "mt-4"], [3, "fit"], [1, "tile", "stat"], [1, "big", "num"], [1, "xs", "muted"], [1, "muted", "small"], [1, "tabs", "mt-16"], [3, "click"], [1, "bi", "bi-grid"], [1, "bi", "bi-magic"], [1, "count"], [1, "bi", "bi-files"], [3, "active"], [1, "bi", "bi-graph-down"], [1, "bi", "bi-clock-history"], [1, "bi", "bi-shield-check"], [1, "badge-count"], [1, "tab-body"], ["subtitle", "Prepared by the Sense agent. Nothing is sent until you approve.", 3, "title", "width"], [1, "bi", "bi-arrow-repeat"], [1, "menu-item", 3, "active"], [1, "menu-item", 3, "click"], [1, "btn", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "bi", "bi-geo"], [1, "ov-grid"], [1, "col", "gap-16"], [1, "card"], [1, "card-header"], [1, "bi", "bi-clipboard2-pulse"], [1, "card-body"], [1, "headline"], [1, "narr"], [1, "grid", "grid-2", "mt-16"], [1, "eyebrow", "mb-8", "text-success"], [1, "pts", "good"], [1, "eyebrow", "mb-8", "text-danger"], [1, "pts", "bad"], [1, "bi", "bi-bullseye"], [1, "small", "muted", "mb-12"], [1, "rules"], [1, "rule", 3, "ngClass"], [1, "bi", "bi-umbrella"], [1, "table"], [1, "bi", "bi-speedometer2"], [1, "btn", "btn-ghost", "btn-sm", 3, "click"], [1, "row", "gap-12", "mb-12"], [3, "value", "size", "color"], [1, "small"], [1, "factor", 3, "title"], [1, "bi", "bi-puzzle"], [1, "btn", "btn-soft", "btn-sm", 3, "disabled"], [1, "card-body", "col", "gap-12"], [1, "miss", 3, "done"], [1, "small", "text-success"], [1, "kv"], [1, "truncate"], [3, "href"], ["routerLink", "/app/inbox", 1, "btn", "btn-sm", "w-full", "mt-12", 3, "queryParams"], [1, "eyebrow", "mt-16", "mb-8"], [1, "pill", 3, "ngClass"], [1, "mono", "xs", "faint"], [1, "strong"], [1, "row-between", "small"], [1, "strong", "num"], [1, "fbar"], [1, "mid"], [1, "fill"], [1, "xs", "faint"], [1, "btn", "btn-soft", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-envelope"], [1, "miss"], [1, "row", "gap-4", "mt-4"], ["title", "Mark as received", 1, "btn", "btn-ghost", "btn-sm"], ["title", "Mark as received", 1, "btn", "btn-ghost", "btn-sm", 3, "click"], [1, "bi", "bi-check2"], [1, "bi", "bi-check2-all"], [1, "bi", "bi-microsoft"], [1, "bi", "bi-pencil"], [2, "width", "22%"], [2, "width", "16%"], [2, "width", "24%"], [1, "grp"], ["colspan", "5"], [1, "muted"], [1, "row"], [1, "conf", 3, "ngClass"], [1, "cbar"], [1, "xs", "num"], [1, "bi", "bi-file-earmark"], [1, "right"], ["title", "Correct", 1, "btn", "btn-ghost", "btn-icon", "btn-sm"], [1, "input", 3, "ngModelChange", "keydown.enter", "ngModel"], [1, "btn", "btn-primary", "btn-sm", 3, "click"], [1, "pill", "pill-primary", "xs", "ml-4"], ["title", "Correct", 1, "btn", "btn-ghost", "btn-icon", "btn-sm", 3, "click"], [1, "docs"], [1, "card", "doc"], [1, "row", "gap-12"], [1, "doc-icon"], [1, "small", "strong", "truncate", 3, "title"], [1, "pill", "pill-primary", "xs", "mt-4"], [1, "kv", "mt-12", "small"], [1, "table-wrap"], [1, "strong", "small"], [1, "num"], [1, "bi", "bi-check-circle-fill", "text-success"], [1, "right", "num"], [1, "right", "num", "strong"], [1, "bi", "bi-x-circle", "text-danger"], [1, "grid", "grid-4", "mb-16"], [1, "card", "tile-s"], [1, "row", "mb-16"], ["placeholder", "Add a note for the file\u2026", 1, "input", 3, "ngModelChange", "keydown.enter", "ngModel"], [1, "btn", "btn-primary", 3, "click", "disabled"], [1, "timeline"], [1, "tl-icon", 3, "ngClass"], [1, "row", "gap-4", "xs", "faint", "mt-4"], [3, "channel"], [3, "action"], [1, "card", "empty"], ["subtitle", "Prepared by the Sense agent. Nothing is sent until you approve.", 3, "closed", "title", "width"], [1, "skeleton", 2, "height", "28px", "width", "320px"], [1, "skeleton", "mt-12", 2, "height", "16px", "width", "520px"], [1, "skeleton", "mt-24", 2, "height", "90px"], [1, "skeleton", 2, "height", "320px"]], template: function SubmissionDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SubmissionDetailComponent_Conditional_0_Template, 144, 73)(1, SubmissionDetailComponent_Conditional_1_Template, 7, 0);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional(0, (tmp_0_0 = ctx.s()) ? 0 : 1, tmp_0_0);
      }
    }, dependencies: [NgClass, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, RouterLink, AgoPipe, MoneyPipe, PercentPipe, ScoreRingComponent, ActionReviewComponent, ModalComponent, StatusPillComponent, AppetitePillComponent, SlaBadgeComponent, ChannelPillComponent], styles: ['\n\n.back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--text-2);\n  margin-bottom: 10px;\n}\n.head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px 16px;\n}\n.meta[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  margin-right: 4px;\n  color: var(--text-3);\n}\n.head-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.gap-8[_ngcontent-%COMP%] {\n  gap: 8px;\n}\n.ml-4[_ngcontent-%COMP%] {\n  margin-left: 4px;\n}\n.menu-wrap[_ngcontent-%COMP%] {\n  position: relative;\n}\n.menu[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0;\n  top: calc(100% + 6px);\n  width: 200px;\n  z-index: 50;\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  box-shadow: var(--shadow-lg);\n  padding: 4px;\n}\n.menu-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  padding: 8px 10px;\n  border: none;\n  background: none;\n  border-radius: 8px;\n  font-size: 13px;\n  cursor: pointer;\n  text-align: left;\n}\n.menu-item[_ngcontent-%COMP%]:hover {\n  background: var(--surface-3);\n}\n.menu-item.active[_ngcontent-%COMP%] {\n  color: var(--primary);\n  font-weight: 600;\n}\n.agent-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 16px;\n  padding: 12px 14px;\n  border-radius: var(--radius);\n  border: 1px solid var(--primary-100);\n  background:\n    linear-gradient(\n      100deg,\n      #f6f4ff,\n      #fff 60%);\n}\n.strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(6, minmax(0, 1fr));\n  gap: 12px;\n  margin-top: 16px;\n}\n@media (max-width: 1280px) {\n  .strip[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n}\n@media (max-width: 720px) {\n  .strip[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n.tile[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 14px;\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n}\n.tile.stat[_ngcontent-%COMP%] {\n  flex-direction: column;\n  align-items: flex-start;\n  justify-content: center;\n  gap: 2px;\n}\n.tile.warn[_ngcontent-%COMP%] {\n  background: var(--warning-50);\n  border-color: #f6d9a6;\n}\n.big[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n.tile-s[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n}\n.tab-body[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n.ov-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1.55fr) minmax(320px, 1fr);\n  gap: 16px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .ov-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.headline[_ngcontent-%COMP%] {\n  font-weight: 650;\n  font-size: 14.5px;\n}\n.narr[_ngcontent-%COMP%] {\n  color: var(--text-2);\n  margin-top: 8px;\n  line-height: 1.65;\n}\n.pts[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  font-size: 13px;\n}\n.pts[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  position: relative;\n  padding-left: 20px;\n}\n.pts[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before {\n  font-family: "bootstrap-icons";\n  position: absolute;\n  left: 0;\n  top: 0;\n}\n.pts.good[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before {\n  content: "\\f26b";\n  color: var(--success);\n}\n.pts.bad[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]::before {\n  content: "\\f33a";\n  color: var(--danger);\n}\n.rules[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.rule[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  border: 1px solid var(--border);\n}\n.rule[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  font-size: 15px;\n  margin-top: 1px;\n}\n.rule.pass[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.rule.warn[_ngcontent-%COMP%] {\n  background: #fffbf2;\n  border-color: #f6e2bb;\n}\n.rule.warn[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.rule.fail[_ngcontent-%COMP%] {\n  background: #fff6f6;\n  border-color: #f6caca;\n}\n.rule.fail[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.factor[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.fbar[_ngcontent-%COMP%] {\n  position: relative;\n  height: 8px;\n  border-radius: 99px;\n  background: var(--surface-3);\n  margin: 5px 0 3px;\n}\n.fbar[_ngcontent-%COMP%]   .mid[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  top: -2px;\n  bottom: -2px;\n  width: 1px;\n  background: var(--border-strong);\n}\n.fbar[_ngcontent-%COMP%]   .fill[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  border-radius: 99px;\n}\n.fbar[_ngcontent-%COMP%]   .fill.pos[_ngcontent-%COMP%] {\n  left: 50%;\n  background: var(--success);\n}\n.fbar[_ngcontent-%COMP%]   .fill.neg[_ngcontent-%COMP%] {\n  right: 50%;\n  background: var(--danger);\n}\n.miss[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n  padding: 10px 12px;\n  border: 1px solid var(--border);\n  border-radius: 10px;\n}\n.miss[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  font-size: 15px;\n  margin-top: 1px;\n}\n.miss.done[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.miss.done[_ngcontent-%COMP%]   .strong[_ngcontent-%COMP%] {\n  text-decoration: line-through;\n}\n.grp[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background: var(--surface-2);\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: var(--text-3);\n  padding: 7px 14px;\n}\n.conf[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.conf[_ngcontent-%COMP%]   .cbar[_ngcontent-%COMP%] {\n  width: 70px;\n  height: 6px;\n  border-radius: 99px;\n  background: var(--surface-3);\n  overflow: hidden;\n  display: block;\n}\n.conf[_ngcontent-%COMP%]   .cbar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  border-radius: 99px;\n}\n.conf.hi[_ngcontent-%COMP%]   .cbar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: var(--success);\n}\n.conf.mid[_ngcontent-%COMP%]   .cbar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: var(--warning);\n}\n.conf.lo[_ngcontent-%COMP%]   .cbar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: var(--danger);\n}\n.docs[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 14px;\n}\n.doc[_ngcontent-%COMP%] {\n  padding: 16px;\n}\n.doc-icon[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 10px;\n  background: var(--primary-50);\n  color: var(--primary);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 19px;\n  flex-shrink: 0;\n}\n.timeline[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.timeline[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  padding-bottom: 16px;\n  position: relative;\n}\n.timeline[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:not(:last-child)::before {\n  content: "";\n  position: absolute;\n  left: 15px;\n  top: 32px;\n  bottom: 0;\n  width: 2px;\n  background: var(--border);\n}\n.tl-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  background: var(--surface-3);\n  color: var(--text-2);\n  font-size: 14px;\n}\n.tl-icon.k-email[_ngcontent-%COMP%] {\n  background: #e8f1fb;\n  color: var(--outlook);\n}\n.tl-icon.k-agent[_ngcontent-%COMP%], .tl-icon.k-pipeline[_ngcontent-%COMP%] {\n  background: var(--primary-50);\n  color: var(--primary);\n}\n.tl-icon.k-approval[_ngcontent-%COMP%] {\n  background: var(--success-50);\n  color: var(--success);\n}\n.tl-icon.k-nudge[_ngcontent-%COMP%] {\n  background: #eeeffb;\n  color: var(--teams);\n}\n/*# sourceMappingURL=submission-detail.component-C5NYHNMW.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SubmissionDetailComponent, { className: "SubmissionDetailComponent", filePath: "src/app/features/submissions/submission-detail.component.ts", lineNumber: 27 });
})();
export {
  SubmissionDetailComponent
};
//# sourceMappingURL=chunk-I54CD4DX.js.map
