import {
  ChatComponent
} from "./chunk-YH75AE3D.js";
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
import "./chunk-YEC4QQEV.js";
import {
  AgoPipe,
  TeamsApi
} from "./chunk-6XHDBENQ.js";
import {
  Router
} from "./chunk-GVTWDDCV.js";
import {
  NgClass,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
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
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-7TRY75ZQ.js";

// src/app/features/teams/teams.component.ts
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.id;
function TeamsComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 18);
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r1 = ctx.$implicit;
    \u0275\u0275classProp("active", r_r1.active)("app", r_r1.app);
    \u0275\u0275property("title", r_r1.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", r_r1.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r1.label);
  }
}
function TeamsComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "div", 20)(2, "div", 20);
    \u0275\u0275elementEnd();
  }
}
function TeamsComponent_For_27_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 29);
  }
}
function TeamsComponent_For_27_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 30);
  }
}
function TeamsComponent_For_27_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.initials(c_r3.name));
  }
}
function TeamsComponent_For_27_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r3.unread);
  }
}
function TeamsComponent_For_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function TeamsComponent_For_27_Template_button_click_0_listener() {
      const c_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.select(c_r3.id));
    });
    \u0275\u0275elementStart(1, "span", 22);
    \u0275\u0275template(2, TeamsComponent_For_27_Case_2_Template, 1, 0)(3, TeamsComponent_For_27_Case_3_Template, 1, 0)(4, TeamsComponent_For_27_Case_4_Template, 2, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 23)(6, "span", 24)(7, "span", 25);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 26);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "ago");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "span", 27);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(14, TeamsComponent_For_27_Conditional_14_Template, 2, 1, "span", 28);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_12_0;
    const c_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("sel", c_r3.id === ctx_r3.selectedId());
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", c_r3.kind);
    \u0275\u0275advance();
    \u0275\u0275conditional(2, (tmp_12_0 = c_r3.kind) === "bot" ? 2 : tmp_12_0 === "channel" ? 3 : 4);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(c_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 8, c_r3.updatedAt));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r3.preview);
    \u0275\u0275advance();
    \u0275\u0275conditional(14, c_r3.unread > 0 ? 14 : -1);
  }
}
function TeamsComponent_Conditional_29_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 29);
  }
}
function TeamsComponent_Conditional_29_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 30);
  }
}
function TeamsComponent_Conditional_29_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const chat_r5 = \u0275\u0275nextContext();
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.initials(chat_r5.name));
  }
}
function TeamsComponent_Conditional_29_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Sense app \xB7 proactive nudges & approvals ");
  }
}
function TeamsComponent_Conditional_29_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Channel \xB7 Sense posts routed submissions here ");
  }
}
function TeamsComponent_Conditional_29_Case_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " 1:1 chat ");
  }
}
function TeamsComponent_Conditional_29_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275text(2, "App");
    \u0275\u0275elementEnd();
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 29);
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r6.from.initials);
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1, "APP");
    \u0275\u0275elementEnd();
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r6.text);
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(card_r7.subtitle);
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_4_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "div", 26);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r8.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r8.value);
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48);
    \u0275\u0275repeaterCreate(1, TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_4_For_2_Template, 5, 2, "div", null, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(card_r7.facts);
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 49);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(card_r7.body);
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_6_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 51);
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const b_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(5);
    \u0275\u0275property("ngClass", ctx_r3.actionStatus(b_r9.actionId) === "sent" ? "pill-success" : "pill-neutral");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.actionStatus(b_r9.actionId) === "sent" ? "bi-check-circle-fill" : "bi-x-circle");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.actionStatus(b_r9.actionId) === "sent" ? "Approved & sent" : "Rejected", " ");
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_6_For_2_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 53);
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_6_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 52);
    \u0275\u0275listener("click", function TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_6_For_2_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r10);
      const b_r9 = \u0275\u0275nextContext().$implicit;
      const chat_r5 = \u0275\u0275nextContext(4);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onCardAction(b_r9, chat_r5));
    });
    \u0275\u0275template(1, TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_6_For_2_Conditional_1_Conditional_1_Template, 1, 0, "i", 53);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_26_0;
    const b_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(5);
    \u0275\u0275property("ngClass", (tmp_26_0 = b_r9.style) !== null && tmp_26_0 !== void 0 ? tmp_26_0 : "default")("disabled", b_r9.actionId && ctx_r3.approvals.busyId() === b_r9.actionId || ctx_r3.preparing() && b_r9.label.includes("Prepare"));
    \u0275\u0275advance();
    \u0275\u0275conditional(1, b_r9.actionId && ctx_r3.approvals.busyId() === b_r9.actionId || ctx_r3.preparing() && b_r9.label.includes("Prepare") ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", b_r9.label, " ");
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_6_For_2_Conditional_0_Template, 3, 3, "span", 51)(1, TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_6_For_2_Conditional_1_Template, 3, 4);
  }
  if (rf & 2) {
    const b_r9 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(5);
    \u0275\u0275conditional(0, b_r9.actionId && ctx_r3.actionStatus(b_r9.actionId) && ctx_r3.actionStatus(b_r9.actionId) !== "pending" ? 0 : 1);
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50);
    \u0275\u0275repeaterCreate(1, TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_6_For_2_Template, 2, 1, null, null, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const card_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(card_r7.actions);
  }
}
function TeamsComponent_Conditional_29_For_15_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46)(1, "div", 47);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_3_Template, 2, 1, "div", 32)(4, TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_4_Template, 3, 0, "div", 48)(5, TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_5_Template, 2, 1, "p", 49)(6, TeamsComponent_Conditional_29_For_15_Conditional_13_Conditional_6_Template, 3, 0, "div", 50);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    const card_r7 = ctx;
    \u0275\u0275property("ngClass", "accent-" + ((tmp_14_0 = card_r7.accent) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : "primary"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(card_r7.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(3, card_r7.subtitle ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(4, (card_r7.facts == null ? null : card_r7.facts.length) ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(5, card_r7.body ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(6, (card_r7.actions == null ? null : card_r7.actions.length) ? 6 : -1);
  }
}
function TeamsComponent_Conditional_29_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "span", 40);
    \u0275\u0275template(2, TeamsComponent_Conditional_29_For_15_Conditional_2_Template, 1, 0, "i", 29)(3, TeamsComponent_Conditional_29_For_15_Conditional_3_Template, 2, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 41)(5, "div", 42)(6, "span", 43);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, TeamsComponent_Conditional_29_For_15_Conditional_8_Template, 2, 0, "span", 44);
    \u0275\u0275elementStart(9, "span", 26);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "ago");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, TeamsComponent_Conditional_29_For_15_Conditional_12_Template, 2, 1, "div", 45)(13, TeamsComponent_Conditional_29_For_15_Conditional_13_Template, 7, 6, "div", 46);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_19_0;
    const m_r6 = ctx.$implicit;
    \u0275\u0275classProp("mine", !m_r6.from.isBot && m_r6.from.initials === "AM");
    \u0275\u0275advance();
    \u0275\u0275classProp("bot", m_r6.from.isBot);
    \u0275\u0275advance();
    \u0275\u0275conditional(2, m_r6.from.isBot ? 2 : 3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(m_r6.from.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(8, m_r6.from.isBot ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 10, m_r6.at));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(12, m_r6.text ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(13, (tmp_19_0 = m_r6.card) ? 13 : -1, tmp_19_0);
  }
}
function TeamsComponent_Conditional_29_For_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "span", 54);
    \u0275\u0275element(2, "i", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 55)(4, "div", 42)(5, "span", 43);
    \u0275\u0275text(6, "Sense");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 44);
    \u0275\u0275text(8, "APP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 26);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "ago");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(12, "sense-action-review", 56);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const a_r11 = ctx;
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 3, a_r11.createdAt));
    \u0275\u0275advance(2);
    \u0275\u0275property("action", a_r11)("compact", true);
  }
}
function TeamsComponent_Conditional_29_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TeamsComponent_Conditional_29_For_17_Conditional_0_Template, 13, 5, "div", 39);
  }
  if (rf & 2) {
    let tmp_12_0;
    const id_r12 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(0, (tmp_12_0 = ctx_r3.approvals.byId(id_r12)) ? 0 : -1, tmp_12_0);
  }
}
function TeamsComponent_Conditional_29_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36)(1, "span");
    \u0275\u0275text(2, "Ask Sense");
    \u0275\u0275elementEnd()();
  }
}
function TeamsComponent_Conditional_29_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275element(1, "sense-chat", 57);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("compact", true);
  }
}
function TeamsComponent_Conditional_29_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58)(1, "textarea", 59);
    \u0275\u0275twoWayListener("ngModelChange", function TeamsComponent_Conditional_29_Conditional_20_Template_textarea_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.text, $event) || (ctx_r3.text = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown", function TeamsComponent_Conditional_29_Conditional_20_Template_textarea_keydown_1_listener($event) {
      \u0275\u0275restoreView(_r13);
      const chat_r5 = \u0275\u0275nextContext();
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onKey($event, chat_r5));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "button", 60);
    \u0275\u0275listener("click", function TeamsComponent_Conditional_29_Conditional_20_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r13);
      const chat_r5 = \u0275\u0275nextContext();
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.send(chat_r5));
    });
    \u0275\u0275element(3, "i", 61);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const chat_r5 = \u0275\u0275nextContext();
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.text);
    \u0275\u0275property("placeholder", "Type a message to " + chat_r5.name);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r3.text.trim());
  }
}
function TeamsComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "header", 31)(1, "span", 22);
    \u0275\u0275template(2, TeamsComponent_Conditional_29_Case_2_Template, 1, 0)(3, TeamsComponent_Conditional_29_Case_3_Template, 1, 0)(4, TeamsComponent_Conditional_29_Case_4_Template, 2, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 5)(6, "div", 13);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 32);
    \u0275\u0275template(9, TeamsComponent_Conditional_29_Case_9_Template, 1, 0)(10, TeamsComponent_Conditional_29_Case_10_Template, 1, 0)(11, TeamsComponent_Conditional_29_Case_11_Template, 1, 0);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, TeamsComponent_Conditional_29_Conditional_12_Template, 3, 0, "span", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 34);
    \u0275\u0275repeaterCreate(14, TeamsComponent_Conditional_29_For_15_Template, 14, 12, "div", 35, _forTrack1);
    \u0275\u0275repeaterCreate(16, TeamsComponent_Conditional_29_For_17_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(18, TeamsComponent_Conditional_29_Conditional_18_Template, 3, 0, "div", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, TeamsComponent_Conditional_29_Conditional_19_Template, 2, 1, "div", 37)(20, TeamsComponent_Conditional_29_Conditional_20_Template, 4, 3);
  }
  if (rf & 2) {
    let tmp_3_0;
    let tmp_5_0;
    const chat_r5 = ctx;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", chat_r5.kind);
    \u0275\u0275advance();
    \u0275\u0275conditional(2, (tmp_3_0 = chat_r5.kind) === "bot" ? 2 : tmp_3_0 === "channel" ? 3 : 4);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(chat_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(9, (tmp_5_0 = chat_r5.kind) === "bot" ? 9 : tmp_5_0 === "channel" ? 10 : 11);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(12, chat_r5.kind === "bot" ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(chat_r5.messages);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.createdFor(chat_r5.id));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(18, chat_r5.kind === "bot" ? 18 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(19, chat_r5.kind === "bot" ? 19 : 20);
  }
}
function TeamsComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 62);
    \u0275\u0275element(1, "i", 63);
    \u0275\u0275text(2, "Select a chat");
    \u0275\u0275elementEnd();
  }
}
var TeamsComponent = class _TeamsComponent {
  constructor() {
    this.api = inject(TeamsApi);
    this.router = inject(Router);
    this.toast = inject(ToastService);
    this.approvals = inject(ApprovalsStore);
    this.chats = signal([]);
    this.loading = signal(true);
    this.selectedId = signal("tc_sense");
    this.selected = computed(() => this.chats().find((c) => c.id === this.selectedId()));
    this.createdActions = signal({});
    this.preparing = signal(false);
    this.text = "";
    this.rail = [
      { icon: "bi-bell", label: "Activity" },
      { icon: "bi-chat-dots-fill", label: "Chat", active: true },
      { icon: "bi-people", label: "Teams" },
      { icon: "bi-calendar3", label: "Calendar" },
      { icon: "bi-stars", label: "Sense", app: true }
    ];
  }
  ngOnInit() {
    this.api.chats().subscribe((c) => {
      this.chats.set(c);
      this.loading.set(false);
    });
  }
  select(id) {
    this.selectedId.set(id);
    this.chats.update((list) => list.map((c) => c.id === id ? __spreadProps(__spreadValues({}, c), { unread: 0 }) : c));
  }
  initials(name) {
    return name.split(" ").map((p) => p[0]).join("").slice(0, 2);
  }
  createdFor(chatId) {
    return this.createdActions()[chatId] ?? [];
  }
  actionStatus(actionId) {
    return this.approvals.byId(actionId)?.status;
  }
  onCardAction(btn, chat) {
    if (btn.actionId) {
      const status = this.actionStatus(btn.actionId);
      if (status && status !== "pending")
        return;
      this.approvals.approve(btn.actionId);
      return;
    }
    if (btn.route) {
      this.router.navigateByUrl(btn.route);
      return;
    }
    if (btn.label.includes("Prepare")) {
      this.preparing.set(true);
      this.approvals.request("quote", "sub_northwind", "teams").subscribe({
        next: (a) => {
          this.preparing.set(false);
          this.createdActions.update((m) => __spreadProps(__spreadValues({}, m), { [chat.id]: [...m[chat.id] ?? [], a.id] }));
          this.toast.info("Sense prepared a draft", "Review and approve it right in the chat.");
        },
        error: () => this.preparing.set(false)
      });
      return;
    }
    this.toast.info(`"${btn.label}" sent`, "In production this calls the Sense API to carry out the action.");
  }
  send(chat) {
    const text = this.text.trim();
    if (!text)
      return;
    this.text = "";
    this.api.send(chat.id, text).subscribe((msg) => {
      this.chats.update((list) => list.map((c) => c.id === chat.id ? __spreadProps(__spreadValues({}, c), { preview: text, updatedAt: msg.at, messages: [...c.messages.filter((m) => m.id !== msg.id), msg] }) : c));
    });
  }
  onKey(e, chat) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      this.send(chat);
    }
  }
  static {
    this.\u0275fac = function TeamsComponent_Factory(t) {
      return new (t || _TeamsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TeamsComponent, selectors: [["sense-teams"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 31, vars: 2, consts: [[1, "page", "teams-page"], [1, "page-header"], [1, "subtitle"], [1, "banner"], [1, "bi", "bi-microsoft-teams"], [1, "grow"], [1, "pill", "pill-teams"], [1, "bi", "bi-plug"], [1, "tw"], [1, "rail"], [1, "rail-item", 3, "active", "app", "title"], [1, "list"], [1, "list-head"], [1, "strong"], [1, "bi", "bi-pencil-square", "faint"], [1, "col", "gap-12", 2, "padding", "12px"], [1, "chat-row", 3, "sel"], [1, "conv"], [1, "rail-item", 3, "title"], [1, "bi", 3, "ngClass"], [1, "skeleton", 2, "height", "44px"], [1, "chat-row", 3, "click"], [1, "cav", 3, "ngClass"], [1, "grow", "min0"], [1, "row-between"], [1, "strong", "small", "truncate"], [1, "xs", "faint"], [1, "xs", "muted", "truncate", "d-block"], [1, "badge-count"], [1, "bi", "bi-stars"], [1, "bi", "bi-hash"], [1, "conv-head"], [1, "xs", "muted"], [1, "pill", "pill-primary"], [1, "messages"], [1, "msg", 3, "mine"], [1, "divider-label"], [1, "bot-chat"], [1, "bi", "bi-robot"], [1, "msg"], [1, "mav"], [1, "mbody"], [1, "meta"], [1, "strong", "small"], [1, "app-tag"], [1, "bubble"], [1, "ac", 3, "ngClass"], [1, "ac-title"], [1, "facts"], [1, "small", "ac-body"], [1, "ac-actions"], [1, "pill", 3, "ngClass"], [1, "ac-btn", 3, "click", "ngClass", "disabled"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "mav", "bot"], [1, "mbody", "wide"], [3, "action", "compact"], ["channel", "teams", "placeholder", "Message Sense\u2026", 3, "compact"], [1, "composer"], ["rows", "1", 3, "ngModelChange", "keydown", "ngModel", "placeholder"], [1, "btn", "btn-primary", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-send"], [1, "empty"], [1, "bi", "bi-chat-dots"]], template: function TeamsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1");
        \u0275\u0275text(4, "Teams");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 2);
        \u0275\u0275text(6, "Your Teams chats, Sense nudges and one-click approvals, inside the workspace.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(7, "div", 3);
        \u0275\u0275element(8, "i", 4);
        \u0275\u0275elementStart(9, "div", 5)(10, "b");
        \u0275\u0275text(11, "Microsoft Teams, connected to Sense.");
        \u0275\u0275elementEnd();
        \u0275\u0275text(12, " Your chats show up here next to Sense nudges and approval cards, and nothing is sent until you approve. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "span", 6);
        \u0275\u0275element(14, "i", 7);
        \u0275\u0275text(15, "Connected");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(16, "div", 8)(17, "nav", 9);
        \u0275\u0275repeaterCreate(18, TeamsComponent_For_19_Template, 4, 7, "div", 10, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "section", 11)(21, "div", 12)(22, "span", 13);
        \u0275\u0275text(23, "Chat");
        \u0275\u0275elementEnd();
        \u0275\u0275element(24, "i", 14);
        \u0275\u0275elementEnd();
        \u0275\u0275template(25, TeamsComponent_Conditional_25_Template, 3, 0, "div", 15);
        \u0275\u0275repeaterCreate(26, TeamsComponent_For_27_Template, 15, 10, "button", 16, _forTrack1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "section", 17);
        \u0275\u0275template(29, TeamsComponent_Conditional_29_Template, 21, 7)(30, TeamsComponent_Conditional_30_Template, 3, 0);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_3_0;
        \u0275\u0275advance(18);
        \u0275\u0275repeater(ctx.rail);
        \u0275\u0275advance(7);
        \u0275\u0275conditional(25, ctx.loading() ? 25 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.chats());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(29, (tmp_3_0 = ctx.selected()) ? 29 : 30, tmp_3_0);
      }
    }, dependencies: [NgClass, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, AgoPipe, ActionReviewComponent, ChatComponent], styles: ['\n\n.teams-page[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.d-block[_ngcontent-%COMP%] {\n  display: block;\n}\n.min0[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  border-radius: var(--radius);\n  background: #eeeffb;\n  border: 1px solid #d9dbf5;\n  color: #3d3f8f;\n  font-size: 13px;\n  margin-bottom: 16px;\n}\n.banner[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  font-size: 22px;\n  color: var(--teams);\n}\n.tw[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 68px 300px 1fr;\n  height: calc(100vh - 250px);\n  min-height: 560px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-lg);\n  overflow: hidden;\n  background: #f5f5f5;\n  box-shadow: var(--shadow);\n}\n.rail[_ngcontent-%COMP%] {\n  background: #2b2a5a;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 10px 0;\n  gap: 4px;\n}\n.rail-item[_ngcontent-%COMP%] {\n  width: 60px;\n  padding: 8px 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 2px;\n  color: #c4c4e6;\n  font-size: 10px;\n  border-radius: 8px;\n  cursor: default;\n}\n.rail-item[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.rail-item.active[_ngcontent-%COMP%] {\n  color: #fff;\n  background: rgba(255, 255, 255, 0.1);\n}\n.rail-item.app[_ngcontent-%COMP%] {\n  margin-top: auto;\n  color: #fff;\n}\n.rail-item.app[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #7c6ff7,\n      #0ea5a4);\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 15px;\n}\n.list[_ngcontent-%COMP%] {\n  background: #fafafa;\n  border-right: 1px solid var(--border);\n  overflow-y: auto;\n}\n.list-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 16px 10px;\n  font-size: 15px;\n}\n.chat-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  border: none;\n  background: none;\n  padding: 10px 14px;\n  text-align: left;\n  cursor: pointer;\n  border-left: 3px solid transparent;\n}\n.chat-row[_ngcontent-%COMP%]:hover {\n  background: #f0f0f0;\n}\n.chat-row.sel[_ngcontent-%COMP%] {\n  background: #fff;\n  border-left-color: var(--teams);\n}\n.cav[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  font-weight: 700;\n  flex-shrink: 0;\n  background: #e1dfdd;\n  color: #444;\n}\n.cav.bot[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6d5ff5,\n      #0ea5a4);\n  color: #fff;\n  border-radius: 9px;\n  font-size: 15px;\n}\n.cav.channel[_ngcontent-%COMP%] {\n  background: #dfe0f7;\n  color: var(--teams);\n  border-radius: 9px;\n  font-size: 16px;\n}\n.conv[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  background: #f5f5f5;\n}\n.conv-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 18px;\n  background: #fff;\n  border-bottom: 1px solid var(--border);\n}\n.messages[_ngcontent-%COMP%] {\n  overflow-y: auto;\n  padding: 18px 20px 6px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  flex: 1 1 58%;\n  min-height: 160px;\n}\n.msg[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n}\n.msg.mine[_ngcontent-%COMP%] {\n  flex-direction: row-reverse;\n}\n.msg.mine[_ngcontent-%COMP%]   .mbody[_ngcontent-%COMP%] {\n  align-items: flex-end;\n}\n.msg.mine[_ngcontent-%COMP%]   .bubble[_ngcontent-%COMP%] {\n  background: #e8ebfa;\n}\n.msg.mine[_ngcontent-%COMP%]   .meta[_ngcontent-%COMP%] {\n  flex-direction: row-reverse;\n}\n.mav[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background: #e1dfdd;\n  color: #444;\n  font-size: 11px;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.mav.bot[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6d5ff5,\n      #0ea5a4);\n  color: #fff;\n  border-radius: 8px;\n  font-size: 14px;\n}\n.mbody[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  max-width: 560px;\n  min-width: 0;\n}\n.mbody.wide[_ngcontent-%COMP%] {\n  max-width: 640px;\n  width: 100%;\n}\n.meta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.app-tag[_ngcontent-%COMP%] {\n  font-size: 9.5px;\n  font-weight: 700;\n  background: #e8e8e8;\n  color: #555;\n  padding: 0 5px;\n  border-radius: 4px;\n}\n.bubble[_ngcontent-%COMP%] {\n  background: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);\n  font-size: 13.5px;\n  white-space: pre-wrap;\n}\n.ac[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 8px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);\n  padding: 14px 16px;\n  border-top: 4px solid var(--teams);\n}\n.ac.accent-primary[_ngcontent-%COMP%] {\n  border-top-color: var(--primary);\n}\n.ac.accent-danger[_ngcontent-%COMP%] {\n  border-top-color: var(--danger);\n}\n.ac.accent-warning[_ngcontent-%COMP%] {\n  border-top-color: var(--warning);\n}\n.ac.accent-success[_ngcontent-%COMP%] {\n  border-top-color: var(--success);\n}\n.ac-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 14.5px;\n  margin-bottom: 2px;\n}\n.facts[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));\n  gap: 10px;\n  margin: 10px 0;\n  padding: 10px;\n  background: #f7f7f9;\n  border-radius: 6px;\n}\n.ac-body[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  color: var(--text-2);\n}\n.ac-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 12px;\n}\n.ac-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 30px;\n  padding: 0 14px;\n  border-radius: 5px;\n  font-size: 12.5px;\n  font-weight: 600;\n  border: 1px solid #d1d1d1;\n  background: #fff;\n  color: #242424;\n  cursor: pointer;\n}\n.ac-btn[_ngcontent-%COMP%]:hover {\n  background: #f5f5f5;\n}\n.ac-btn.primary[_ngcontent-%COMP%] {\n  background: var(--teams);\n  border-color: var(--teams);\n  color: #fff;\n}\n.ac-btn.primary[_ngcontent-%COMP%]:hover {\n  background: #4b4fb5;\n}\n.ac-btn.danger[_ngcontent-%COMP%] {\n  color: var(--danger);\n  border-color: #f2c4c5;\n}\n.ac-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: wait;\n}\n.divider-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--text-3);\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.divider-label[_ngcontent-%COMP%]::before, .divider-label[_ngcontent-%COMP%]::after {\n  content: "";\n  flex: 1;\n  height: 1px;\n  background: var(--border-strong);\n}\n.bot-chat[_ngcontent-%COMP%] {\n  flex: 1 1 42%;\n  min-height: 200px;\n  display: flex;\n  flex-direction: column;\n  border-top: 1px solid var(--border);\n  background: #fff;\n}\n.bot-chat[_ngcontent-%COMP%]   sense-chat[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n}\n.composer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  gap: 8px;\n  margin: 12px 18px 16px;\n  background: #fff;\n  border: 1px solid var(--border);\n  border-bottom: 2px solid var(--teams);\n  border-radius: 6px;\n  padding: 8px 10px;\n  margin-top: auto;\n}\n.composer[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  flex: 1;\n  border: none;\n  outline: none;\n  resize: none;\n  font-size: 13.5px;\n  background: transparent;\n  min-height: 24px;\n}\n@media (max-width: 1100px) {\n  .tw[_ngcontent-%COMP%] {\n    grid-template-columns: 56px 220px 1fr;\n  }\n}\n@media (max-width: 760px) {\n  .tw[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    height: auto;\n  }\n  .rail[_ngcontent-%COMP%], .list[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=teams.component-QYTXSDQC.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TeamsComponent, { className: "TeamsComponent", filePath: "src/app/features/teams/teams.component.ts", lineNumber: 28 });
})();
export {
  TeamsComponent
};
//# sourceMappingURL=chunk-JZVZTQI4.js.map
