import {
  ApprovalsStore
} from "./chunk-CUOWKMJZ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-A5BCGTKP.js";
import {
  ACTION_META,
  ChannelPillComponent
} from "./chunk-YEC4QQEV.js";
import {
  AgoPipe,
  MarkdownPipe
} from "./chunk-6XHDBENQ.js";
import {
  RouterLink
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
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-7TRY75ZQ.js";

// src/app/shared/ui/action-review.component.ts
var _forTrack0 = ($index, $item) => $item.label;
var _c0 = (a0) => ["/app/submissions", a0];
function ActionReviewComponent_Conditional_0_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c0, a_r1.submissionId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(a_r1.submissionRef);
  }
}
function ActionReviewComponent_Conditional_0_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "label", 19);
    \u0275\u0275text(2, "Subject");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function ActionReviewComponent_Conditional_0_Conditional_29_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.editSubject, $event) || (ctx_r2.editSubject = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label", 21);
    \u0275\u0275text(5, "Body (markdown)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "textarea", 22);
    \u0275\u0275twoWayListener("ngModelChange", function ActionReviewComponent_Conditional_0_Conditional_29_Template_textarea_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.editBody, $event) || (ctx_r2.editBody = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editSubject);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.editBody);
  }
}
function ActionReviewComponent_Conditional_0_Conditional_30_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1, "Cc");
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
  }
  if (rf & 2) {
    const a_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", a_r1.draft.cc.join(", "), " ");
  }
}
function ActionReviewComponent_Conditional_0_Conditional_30_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "span", 29);
    \u0275\u0275text(2, "To");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275template(4, ActionReviewComponent_Conditional_0_Conditional_30_Conditional_1_Conditional_4_Template, 3, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", a_r1.draft.to.join(", "), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(4, (a_r1.draft.cc == null ? null : a_r1.draft.cc.length) ? 4 : -1);
  }
}
function ActionReviewComponent_Conditional_0_Conditional_30_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "span", 29);
    \u0275\u0275text(2, "Subject");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "b");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const a_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(a_r1.draft.subject);
  }
}
function ActionReviewComponent_Conditional_0_Conditional_30_Conditional_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 12);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 13);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r4.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r4.value);
  }
}
function ActionReviewComponent_Conditional_0_Conditional_30_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275repeaterCreate(1, ActionReviewComponent_Conditional_0_Conditional_30_Conditional_3_For_2_Template, 5, 2, "div", null, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(a_r1.draft.fields);
  }
}
function ActionReviewComponent_Conditional_0_Conditional_30_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275element(1, "i", 32);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r5);
  }
}
function ActionReviewComponent_Conditional_0_Conditional_30_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275repeaterCreate(1, ActionReviewComponent_Conditional_0_Conditional_30_Conditional_6_For_2_Template, 3, 1, "span", 31, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(a_r1.draft.attachments);
  }
}
function ActionReviewComponent_Conditional_0_Conditional_30_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 33);
    \u0275\u0275listener("click", function ActionReviewComponent_Conditional_0_Conditional_30_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.expanded.set(!ctx_r2.expanded()));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.expanded() ? "Show less" : "Show full draft");
  }
}
function ActionReviewComponent_Conditional_0_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275template(1, ActionReviewComponent_Conditional_0_Conditional_30_Conditional_1_Template, 5, 2, "div", 24)(2, ActionReviewComponent_Conditional_0_Conditional_30_Conditional_2_Template, 5, 1, "div", 24)(3, ActionReviewComponent_Conditional_0_Conditional_30_Conditional_3_Template, 3, 0, "div", 25);
    \u0275\u0275element(4, "div", 26);
    \u0275\u0275pipe(5, "md");
    \u0275\u0275template(6, ActionReviewComponent_Conditional_0_Conditional_30_Conditional_6_Template, 3, 0, "div", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, ActionReviewComponent_Conditional_0_Conditional_30_Conditional_7_Template, 2, 1, "button", 28);
  }
  if (rf & 2) {
    const a_r1 = \u0275\u0275nextContext();
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("clamp", ctx_r2.compact() && !ctx_r2.expanded());
    \u0275\u0275advance();
    \u0275\u0275conditional(1, (a_r1.draft.to == null ? null : a_r1.draft.to.length) ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(2, a_r1.draft.subject ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(3, (a_r1.draft.fields == null ? null : a_r1.draft.fields.length) ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(5, 8, a_r1.draft.body), \u0275\u0275sanitizeHtml);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(6, (a_r1.draft.attachments == null ? null : a_r1.draft.attachments.length) ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(7, ctx_r2.compact() ? 7 : -1);
  }
}
function ActionReviewComponent_Conditional_0_Conditional_31_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r7);
  }
}
function ActionReviewComponent_Conditional_0_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 17)(1, "summary");
    \u0275\u0275element(2, "i", 34);
    \u0275\u0275text(3, " Why Sense drafted it this way");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul");
    \u0275\u0275repeaterCreate(5, ActionReviewComponent_Conditional_0_Conditional_31_For_6_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const a_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275repeater(a_r1.reasoning);
  }
}
function ActionReviewComponent_Conditional_0_Case_33_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 35);
    \u0275\u0275listener("click", function ActionReviewComponent_Conditional_0_Case_33_Conditional_0_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.editing.set(false));
    });
    \u0275\u0275text(1, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 36);
    \u0275\u0275listener("click", function ActionReviewComponent_Conditional_0_Case_33_Conditional_0_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.saveEdits());
    });
    \u0275\u0275element(3, "i", 37);
    \u0275\u0275text(4, "Save draft");
    \u0275\u0275elementEnd();
  }
}
function ActionReviewComponent_Conditional_0_Case_33_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 43);
    \u0275\u0275text(1, "Sending\u2026 ");
  }
}
function ActionReviewComponent_Conditional_0_Case_33_Conditional_1_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 44);
    \u0275\u0275text(1, "Approve & send ");
  }
}
function ActionReviewComponent_Conditional_0_Case_33_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function ActionReviewComponent_Conditional_0_Case_33_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const a_r1 = \u0275\u0275nextContext(2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.store.reject(a_r1.id));
    });
    \u0275\u0275element(1, "i", 39);
    \u0275\u0275text(2, "Reject");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 40);
    \u0275\u0275listener("click", function ActionReviewComponent_Conditional_0_Case_33_Conditional_1_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r2.startEdit());
    });
    \u0275\u0275element(4, "i", 41);
    \u0275\u0275text(5, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 42);
    \u0275\u0275listener("click", function ActionReviewComponent_Conditional_0_Case_33_Conditional_1_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r9);
      const a_r1 = \u0275\u0275nextContext(2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.store.approve(a_r1.id));
    });
    \u0275\u0275template(7, ActionReviewComponent_Conditional_0_Case_33_Conditional_1_Conditional_7_Template, 2, 0)(8, ActionReviewComponent_Conditional_0_Case_33_Conditional_1_Conditional_8_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(3);
    \u0275\u0275property("disabled", ctx_r2.busy());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.busy());
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r2.busy());
    \u0275\u0275advance();
    \u0275\u0275conditional(7, ctx_r2.busy() ? 7 : 8);
  }
}
function ActionReviewComponent_Conditional_0_Case_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ActionReviewComponent_Conditional_0_Case_33_Conditional_0_Template, 5, 0)(1, ActionReviewComponent_Conditional_0_Case_33_Conditional_1_Template, 9, 4);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(0, ctx_r2.editing() ? 0 : 1);
  }
}
function ActionReviewComponent_Conditional_0_Case_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 45);
    \u0275\u0275element(1, "i", 46);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "ago");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Approved & sent by ", a_r1.decidedBy, " \xB7 ", \u0275\u0275pipeBind1(3, 2, a_r1.decidedAt), "");
  }
}
function ActionReviewComponent_Conditional_0_Case_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275element(1, "i", 47);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "ago");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Rejected by ", a_r1.decidedBy, " \xB7 ", \u0275\u0275pipeBind1(3, 2, a_r1.decidedAt), "");
  }
}
function ActionReviewComponent_Conditional_0_Case_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(a_r1.status);
  }
}
function ActionReviewComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "span", 3);
    \u0275\u0275element(3, "i", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 5)(5, "div", 6)(6, "span", 7);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 8)(9, "span");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "ago");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span");
    \u0275\u0275text(13, "\xB7");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15, "requested from");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "sense-channel", 9);
    \u0275\u0275template(17, ActionReviewComponent_Conditional_0_Conditional_17_Template, 2, 4, "a", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 11)(19, "span", 12);
    \u0275\u0275text(20, "Confidence");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "span", 13);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 14);
    \u0275\u0275element(24, "i", 15);
    \u0275\u0275elementStart(25, "span")(26, "b");
    \u0275\u0275text(27, "On approval:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(28);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(29, ActionReviewComponent_Conditional_0_Conditional_29_Template, 7, 2, "div", 16)(30, ActionReviewComponent_Conditional_0_Conditional_30_Template, 8, 10)(31, ActionReviewComponent_Conditional_0_Conditional_31_Template, 7, 0, "details", 17);
    \u0275\u0275elementStart(32, "div", 18);
    \u0275\u0275template(33, ActionReviewComponent_Conditional_0_Case_33_Template, 2, 1)(34, ActionReviewComponent_Conditional_0_Case_34_Template, 4, 4)(35, ActionReviewComponent_Conditional_0_Case_35_Template, 4, 4)(36, ActionReviewComponent_Conditional_0_Case_36_Template, 2, 1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_15_0;
    const a_r1 = ctx;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("compact", ctx_r2.compact());
    \u0275\u0275property("ngClass", "st-" + a_r1.status);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r2.meta().pill);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.meta().icon);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(a_r1.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Prepared by Sense Agent \xB7 ", \u0275\u0275pipeBind1(11, 15, a_r1.createdAt), "");
    \u0275\u0275advance(6);
    \u0275\u0275property("channel", a_r1.origin);
    \u0275\u0275advance();
    \u0275\u0275conditional(17, !ctx_r2.compact() ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("title", "Agent confidence " + (a_r1.confidence * 100).toFixed(0) + "%");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", (a_r1.confidence * 100).toFixed(0), "%");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", a_r1.effect, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(29, ctx_r2.editing() ? 29 : 30);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(31, !ctx_r2.compact() || ctx_r2.expanded() ? 31 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(33, (tmp_15_0 = a_r1.status) === "pending" ? 33 : tmp_15_0 === "sent" ? 34 : tmp_15_0 === "rejected" ? 35 : 36);
  }
}
var ActionReviewComponent = class _ActionReviewComponent {
  constructor() {
    this.store = inject(ApprovalsStore);
    this.action = input.required();
    this.compact = input(false);
    this.live = computed(() => this.store.byId(this.action().id) ?? this.action());
    this.meta = computed(() => ACTION_META[this.live().kind]);
    this.busy = computed(() => this.store.busyId() === this.live().id);
    this.editing = signal(false);
    this.expanded = signal(false);
    this.editSubject = "";
    this.editBody = "";
  }
  startEdit() {
    this.editSubject = this.live().draft.subject ?? "";
    this.editBody = this.live().draft.body;
    this.editing.set(true);
    this.expanded.set(true);
  }
  saveEdits() {
    this.store.saveDraft(this.live().id, __spreadProps(__spreadValues({}, this.live().draft), { subject: this.editSubject, body: this.editBody }));
    this.editing.set(false);
  }
  static {
    this.\u0275fac = function ActionReviewComponent_Factory(t) {
      return new (t || _ActionReviewComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ActionReviewComponent, selectors: [["sense-action-review"]], inputs: { action: [InputFlags.SignalBased, "action"], compact: [InputFlags.SignalBased, "compact"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 1, consts: [[1, "ar", 3, "compact", "ngClass"], [1, "ar", 3, "ngClass"], [1, "ar-head"], [1, "kind-icon", 3, "ngClass"], [1, "bi", 3, "ngClass"], [1, "grow"], [1, "row", "gap-4", "wrap"], [1, "strong"], [1, "row", "gap-4", "wrap", "xs", "muted", "mt-4"], [3, "channel"], [1, "xs", 3, "routerLink"], [1, "conf", 3, "title"], [1, "xs", "faint"], [1, "strong", "small"], [1, "effect"], [1, "bi", "bi-shield-check"], [1, "col", "mt-12"], [1, "why"], [1, "ar-foot"], [1, "label"], [1, "input", 3, "ngModelChange", "ngModel"], [1, "label", "mt-8"], ["rows", "12", 1, "textarea", "mono", 3, "ngModelChange", "ngModel"], [1, "draft"], [1, "hdr-line"], [1, "fields"], [1, "md", "body", 3, "innerHTML"], [1, "row", "wrap", "mt-8"], [1, "link-btn"], [1, "faint"], [1, "faint", "ml-8"], [1, "pill", "pill-neutral"], [1, "bi", "bi-paperclip"], [1, "link-btn", 3, "click"], [1, "bi", "bi-lightbulb"], [1, "btn", "btn-ghost", "btn-sm", 3, "click"], [1, "btn", "btn-sm", "ml-auto", 3, "click"], [1, "bi", "bi-save"], [1, "btn", "btn-ghost", "btn-sm", "btn-danger-ghost", 3, "click", "disabled"], [1, "bi", "bi-x-lg"], [1, "btn", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-pencil"], [1, "btn", "btn-primary", "btn-sm", "ml-auto", 3, "click", "disabled"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "bi", "bi-check2"], [1, "pill", "pill-success"], [1, "bi", "bi-check-circle-fill"], [1, "bi", "bi-x-circle"], [1, "pill", "pill-info"]], template: function ActionReviewComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, ActionReviewComponent_Conditional_0_Template, 37, 17, "div", 0);
      }
      if (rf & 2) {
        let tmp_0_0;
        \u0275\u0275conditional(0, (tmp_0_0 = ctx.live()) ? 0 : -1, tmp_0_0);
      }
    }, dependencies: [NgClass, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, RouterLink, MarkdownPipe, AgoPipe, ChannelPillComponent], styles: ['\n\n.ar[_ngcontent-%COMP%] {\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--surface);\n  padding: 14px 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.ar.st-pending[_ngcontent-%COMP%] {\n  border-color: var(--primary-200);\n  box-shadow: 0 0 0 3px var(--primary-50);\n}\n.ar.compact[_ngcontent-%COMP%] {\n  padding: 12px 14px;\n}\n.ar-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n}\n.kind-icon[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 16px;\n  flex-shrink: 0;\n  padding: 0;\n}\n.conf[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  line-height: 1.2;\n}\n.effect[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: flex-start;\n  font-size: 12.5px;\n  background: var(--surface-2);\n  border: 1px dashed var(--border-strong);\n  border-radius: 9px;\n  padding: 8px 10px;\n  color: var(--text-2);\n}\n.effect[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: var(--success);\n  margin-top: 1px;\n}\n.draft[_ngcontent-%COMP%] {\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  padding: 12px 14px;\n  background: #fff;\n  position: relative;\n}\n.draft.clamp[_ngcontent-%COMP%] {\n  max-height: 180px;\n  overflow: hidden;\n}\n.draft.clamp[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 60px;\n  background: linear-gradient(transparent, #fff);\n}\n.hdr-line[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  padding-bottom: 6px;\n  margin-bottom: 6px;\n  border-bottom: 1px solid var(--border);\n}\n.hdr-line[_ngcontent-%COMP%]   .faint[_ngcontent-%COMP%] {\n  display: inline-block;\n  width: 56px;\n}\n.ml-8[_ngcontent-%COMP%] {\n  margin-left: 8px;\n}\n.fields[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));\n  gap: 10px;\n  padding: 10px;\n  background: var(--surface-2);\n  border-radius: 8px;\n  margin: 8px 0;\n}\n.body[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n.why[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--text-2);\n}\n.why[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  cursor: pointer;\n  font-weight: 600;\n}\n.why[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  padding-left: 20px;\n}\n.ar-foot[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--primary);\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n  padding: 0;\n  align-self: flex-start;\n}\n/*# sourceMappingURL=action-review.component-EAZI3UGT.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ActionReviewComponent, { className: "ActionReviewComponent", filePath: "src/app/shared/ui/action-review.component.ts", lineNumber: 147 });
})();

export {
  ActionReviewComponent
};
//# sourceMappingURL=chunk-WOZRK7HB.js.map
