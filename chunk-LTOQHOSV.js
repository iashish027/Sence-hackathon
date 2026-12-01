import {
  ActionReviewComponent
} from "./chunk-WOZRK7HB.js";
import {
  ApprovalsStore
} from "./chunk-CUOWKMJZ.js";
import "./chunk-2WDW2IRU.js";
import "./chunk-A5BCGTKP.js";
import {
  ACTION_META,
  ChannelPillComponent
} from "./chunk-YEC4QQEV.js";
import {
  AgoPipe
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
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-7TRY75ZQ.js";

// src/app/features/approvals/approvals.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _c0 = () => [1, 2, 3];
var _c1 = (a0) => ["/app/submissions", a0];
function ApprovalsComponent_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function ApprovalsComponent_For_18_Template_button_click_0_listener() {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.status.set(t_r2.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 17);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.status() === t_r2.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", t_r2.label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.counts()[t_r2.id]);
  }
}
function ApprovalsComponent_For_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function ApprovalsComponent_For_23_Template_button_click_0_listener() {
      const k_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.kind.set(k_r5));
    });
    \u0275\u0275element(1, "i", 18);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const k_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.kind() === k_r5);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.meta[k_r5].icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.meta[k_r5].label);
  }
}
function ApprovalsComponent_Conditional_26_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 19);
  }
}
function ApprovalsComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, ApprovalsComponent_Conditional_26_For_1_Template, 1, 0, "div", 19, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function ApprovalsComponent_For_28_Case_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1, "Pending");
    \u0275\u0275elementEnd();
  }
}
function ApprovalsComponent_For_28_Case_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1, "Sent");
    \u0275\u0275elementEnd();
  }
}
function ApprovalsComponent_For_28_Case_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1, "Rejected");
    \u0275\u0275elementEnd();
  }
}
function ApprovalsComponent_For_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function ApprovalsComponent_For_28_Template_button_click_0_listener() {
      const a_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectedId.set(a_r7.id));
    });
    \u0275\u0275elementStart(1, "span", 21);
    \u0275\u0275element(2, "i", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 22)(4, "span", 23)(5, "span", 24);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 25);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "ago");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 26);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 27);
    \u0275\u0275element(13, "sense-channel", 28);
    \u0275\u0275template(14, ApprovalsComponent_For_28_Case_14_Template, 2, 0)(15, ApprovalsComponent_For_28_Case_15_Template, 2, 0)(16, ApprovalsComponent_For_28_Case_16_Template, 2, 0);
    \u0275\u0275elementStart(17, "span", 29);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_17_0;
    const a_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", a_r7.id === ctx_r2.selectedId());
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.meta[a_r7.kind].pill);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.meta[a_r7.kind].icon);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(a_r7.insuredName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 11, a_r7.createdAt));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("", ctx_r2.meta[a_r7.kind].label, " \xB7 ", a_r7.submissionRef, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("channel", a_r7.origin);
    \u0275\u0275advance();
    \u0275\u0275conditional(14, (tmp_17_0 = a_r7.status) === "pending" ? 14 : tmp_17_0 === "sent" ? 15 : tmp_17_0 === "rejected" ? 16 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("", (a_r7.confidence * 100).toFixed(0), "%");
  }
}
function ApprovalsComponent_ForEmpty_29_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33);
    \u0275\u0275element(1, "i", 34);
    \u0275\u0275text(2, "Nothing here");
    \u0275\u0275elementEnd();
  }
}
function ApprovalsComponent_ForEmpty_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ApprovalsComponent_ForEmpty_29_Conditional_0_Template, 3, 0, "div", 33);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(0, !ctx_r2.store.loading() ? 0 : -1);
  }
}
function ApprovalsComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "a", 36);
    \u0275\u0275element(2, "i", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 38);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "ago");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(7, "sense-action-review", 39);
  }
  if (rf & 2) {
    const a_r8 = ctx;
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(7, _c1, a_r8.submissionId));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Open ", a_r8.insuredName, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Created ", \u0275\u0275pipeBind1(6, 5, a_r8.createdAt), " by ", a_r8.createdBy, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("action", a_r8);
  }
}
function ApprovalsComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275element(1, "i", 41);
    \u0275\u0275text(2, "Select a draft to review");
    \u0275\u0275elementEnd();
  }
}
var ApprovalsComponent = class _ApprovalsComponent {
  constructor() {
    this.store = inject(ApprovalsStore);
    this.id = input(void 0);
    this.meta = ACTION_META;
    this.kinds = ["quote", "referral_note", "decline_letter", "info_request", "broker_email"];
    this.statusTabs = [
      { id: "pending", label: "Waiting for you" },
      { id: "sent", label: "Approved & sent" },
      { id: "rejected", label: "Rejected" },
      { id: "all", label: "All" }
    ];
    this.status = signal("pending");
    this.kind = signal("all");
    this.selectedId = signal(null);
    this.counts = computed(() => {
      const a = this.store.actions();
      return {
        pending: a.filter((x) => x.status === "pending").length,
        sent: a.filter((x) => x.status === "sent").length,
        rejected: a.filter((x) => x.status === "rejected").length,
        all: a.length
      };
    });
    this.filtered = computed(() => this.store.actions().filter((a) => this.status() === "all" || a.status === this.status()).filter((a) => this.kind() === "all" || a.kind === this.kind()));
    this.selected = computed(() => this.store.byId(this.selectedId() ?? "") ?? null);
    effect(() => {
      const deep = this.id();
      const list = this.filtered();
      const sel = this.selectedId();
      const deepAction = deep ? this.store.byId(deep) : void 0;
      if (deepAction && !sel) {
        this.selectedId.set(deep);
        if (deepAction.status !== "pending")
          this.status.set(deepAction.status);
      } else if (list.length && (!sel || !list.some((a) => a.id === sel))) {
        this.selectedId.set(list[0].id);
      }
    }, { allowSignalWrites: true });
  }
  ngOnInit() {
    if (!this.store.actions().length)
      this.store.refresh();
  }
  static {
    this.\u0275fac = function ApprovalsComponent_Factory(t) {
      return new (t || _ApprovalsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ApprovalsComponent, selectors: [["sense-approvals"]], inputs: { id: [InputFlags.SignalBased, "id"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 33, vars: 5, consts: [[1, "page"], [1, "page-header"], [1, "subtitle"], [1, "hitl"], [1, "bi", "bi-shield-lock"], [1, "xs", "muted"], [1, "row-between", "wrap", "mb-12"], [1, "tabs"], [3, "active"], [1, "row", "wrap"], [1, "chip", 3, "click"], [1, "chip", 3, "active"], [1, "layout"], [1, "list"], [1, "item", 3, "active"], [1, "detail"], [3, "click"], [1, "count"], [1, "bi", 3, "ngClass"], [1, "skeleton", 2, "height", "86px", "margin-bottom", "8px"], [1, "item", 3, "click"], [1, "kind", 3, "ngClass"], [1, "grow"], [1, "row-between"], [1, "small", "strong", "truncate"], [1, "xs", "faint", "nowrap"], [1, "xs", "muted", "d-block"], [1, "row", "gap-4", "mt-4"], [3, "channel"], [1, "xs", "faint", "ml-auto"], [1, "pill", "pill-warning"], [1, "pill", "pill-success"], [1, "pill", "pill-neutral"], [1, "empty", "card"], [1, "bi", "bi-check2-all"], [1, "row-between", "mb-12"], [1, "small", 3, "routerLink"], [1, "bi", "bi-box-arrow-up-right"], [1, "xs", "faint"], [3, "action"], [1, "card", "empty"], [1, "bi", "bi-hand-index"]], template: function ApprovalsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1");
        \u0275\u0275text(4, "Approvals");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 2);
        \u0275\u0275text(6, "Drafts prepared by Sense agents from Outlook, Teams and the workbench. Nothing is sent or committed until you approve.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 3);
        \u0275\u0275element(8, "i", 4);
        \u0275\u0275elementStart(9, "span")(10, "b");
        \u0275\u0275text(11, "Human in the loop");
        \u0275\u0275elementEnd();
        \u0275\u0275element(12, "br");
        \u0275\u0275elementStart(13, "span", 5);
        \u0275\u0275text(14, "Every send / status change is approved and audited");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(15, "div", 6)(16, "div", 7);
        \u0275\u0275repeaterCreate(17, ApprovalsComponent_For_18_Template, 4, 4, "button", 8, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 9)(20, "button", 10);
        \u0275\u0275listener("click", function ApprovalsComponent_Template_button_click_20_listener() {
          return ctx.kind.set("all");
        });
        \u0275\u0275text(21, "All types");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(22, ApprovalsComponent_For_23_Template, 3, 4, "button", 11, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "div", 12)(25, "div", 13);
        \u0275\u0275template(26, ApprovalsComponent_Conditional_26_Template, 2, 1);
        \u0275\u0275repeaterCreate(27, ApprovalsComponent_For_28_Template, 19, 13, "button", 14, _forTrack0, false, ApprovalsComponent_ForEmpty_29_Template, 1, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "div", 15);
        \u0275\u0275template(31, ApprovalsComponent_Conditional_31_Template, 8, 9)(32, ApprovalsComponent_Conditional_32_Template, 3, 0);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_5_0;
        \u0275\u0275advance(17);
        \u0275\u0275repeater(ctx.statusTabs);
        \u0275\u0275advance(3);
        \u0275\u0275classProp("active", ctx.kind() === "all");
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.kinds);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(26, ctx.store.loading() ? 26 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.filtered());
        \u0275\u0275advance(4);
        \u0275\u0275conditional(31, (tmp_5_0 = ctx.selected()) ? 31 : 32, tmp_5_0);
      }
    }, dependencies: [NgClass, RouterLink, AgoPipe, ActionReviewComponent, ChannelPillComponent], styles: ["\n\n.hitl[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n  padding: 10px 14px;\n  border-radius: 12px;\n  background: var(--success-50);\n  font-size: 13px;\n}\n.hitl[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  font-size: 22px;\n  color: var(--success);\n}\n.tabs[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 360px minmax(0, 1fr);\n  gap: 16px;\n  align-items: start;\n}\n.list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  position: sticky;\n  top: 0;\n}\n.item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  text-align: left;\n  padding: 12px;\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  background: var(--surface);\n  cursor: pointer;\n  transition: border-color 0.15s, box-shadow 0.15s;\n}\n.item[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary-200);\n}\n.item.active[_ngcontent-%COMP%] {\n  border-color: var(--primary);\n  box-shadow: 0 0 0 3px var(--primary-50);\n}\n.kind[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  padding: 0;\n  justify-content: center;\n  font-size: 15px;\n  flex-shrink: 0;\n}\n.d-block[_ngcontent-%COMP%] {\n  display: block;\n}\n.nowrap[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n@media (max-width: 1000px) {\n  .layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .list[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n/*# sourceMappingURL=approvals.component-YQXAAYIW.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ApprovalsComponent, { className: "ApprovalsComponent", filePath: "src/app/features/approvals/approvals.component.ts", lineNumber: 100 });
})();
export {
  ApprovalsComponent
};
//# sourceMappingURL=chunk-LTOQHOSV.js.map
