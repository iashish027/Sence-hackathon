import {
  SessionStore,
  environment
} from "./chunk-SNNTU25B.js";
import {
  ToastService
} from "./chunk-2WDW2IRU.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-A5BCGTKP.js";
import {
  AgoPipe,
  MoneyPipe,
  SettingsApi
} from "./chunk-6XHDBENQ.js";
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
  ɵɵattribute,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-7TRY75ZQ.js";

// src/app/features/settings/settings.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.lob;
var _c0 = () => [1, 2, 3, 4];
function SettingsComponent_Case_21_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 10);
  }
}
function SettingsComponent_Case_21_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275repeaterCreate(1, SettingsComponent_Case_21_Conditional_0_For_2_Template, 1, 0, "div", 10, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function SettingsComponent_Case_21_Conditional_1_For_2_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 24);
    \u0275\u0275element(1, "span", 25);
    \u0275\u0275text(2, "Healthy");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_Case_21_Conditional_1_For_2_Case_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 26);
    \u0275\u0275element(1, "span", 25);
    \u0275\u0275text(2, "Degraded");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_Case_21_Conditional_1_For_2_Case_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275element(1, "span", 25);
    \u0275\u0275text(2, "Not connected");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_Case_21_Conditional_1_For_2_Conditional_14_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dt");
    \u0275\u0275text(1, "Monitored mailbox");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "dd", 29);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(5);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.env.microsoft.submissionsMailbox);
  }
}
function SettingsComponent_Case_21_Conditional_1_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dl", 20)(1, "dt");
    \u0275\u0275text(2, "Account");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 28);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "dt");
    \u0275\u0275text(6, "Last sync");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "dd");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "ago");
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, SettingsComponent_Case_21_Conditional_1_For_2_Conditional_14_Conditional_10_Template, 4, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(i_r3.account);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 3, i_r3.lastSyncAt));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(10, i_r3.id === "outlook" ? 10 : -1);
  }
}
function SettingsComponent_Case_21_Conditional_1_For_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275element(1, "i", 30);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Every new email in this mailbox is picked up automatically. Sense reads it, checks appetite, scores the risk and assigns it to the right underwriter.");
    \u0275\u0275elementEnd()();
  }
}
function SettingsComponent_Case_21_Conditional_1_For_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275element(1, "i", 30);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Your Teams chats appear inside Sense, next to nudges and approval requests. Approve with one click or ask Sense a question right in the chat.");
    \u0275\u0275elementEnd()();
  }
}
function SettingsComponent_Case_21_Conditional_1_For_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 31);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    const i_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", i_r3.connected ? "Disconnecting\u2026" : "Connecting\u2026", " ");
  }
}
function SettingsComponent_Case_21_Conditional_1_For_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 32);
    \u0275\u0275text(1, "Disconnect ");
  }
}
function SettingsComponent_Case_21_Conditional_1_For_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 5);
    \u0275\u0275text(1, "Connect ");
  }
}
function SettingsComponent_Case_21_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13)(2, "div", 14)(3, "span", 15);
    \u0275\u0275element(4, "i", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 17)(6, "div", 18)(7, "h3");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, SettingsComponent_Case_21_Conditional_1_For_2_Case_9_Template, 3, 0)(10, SettingsComponent_Case_21_Conditional_1_For_2_Case_10_Template, 3, 0)(11, SettingsComponent_Case_21_Conditional_1_For_2_Case_11_Template, 3, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 19);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(14, SettingsComponent_Case_21_Conditional_1_For_2_Conditional_14_Template, 11, 5, "dl", 20)(15, SettingsComponent_Case_21_Conditional_1_For_2_Conditional_15_Template, 4, 0, "div", 21)(16, SettingsComponent_Case_21_Conditional_1_For_2_Conditional_16_Template, 4, 0, "div", 21);
    \u0275\u0275elementStart(17, "div", 22)(18, "button", 23);
    \u0275\u0275listener("click", function SettingsComponent_Case_21_Conditional_1_For_2_Template_button_click_18_listener() {
      const i_r3 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleConnection(i_r3));
    });
    \u0275\u0275template(19, SettingsComponent_Case_21_Conditional_1_For_2_Conditional_19_Template, 2, 1)(20, SettingsComponent_Case_21_Conditional_1_For_2_Conditional_20_Template, 2, 0)(21, SettingsComponent_Case_21_Conditional_1_For_2_Conditional_21_Template, 2, 0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    const i_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classProp("ms", i_r3.id === "outlook" || i_r3.id === "teams");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", "logo-" + i_r3.id);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.icons[i_r3.id]);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(i_r3.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(9, (tmp_16_0 = i_r3.health) === "healthy" ? 9 : tmp_16_0 === "degraded" ? 10 : 11);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(i_r3.description);
    \u0275\u0275advance();
    \u0275\u0275conditional(14, i_r3.connected ? 14 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(15, i_r3.id === "outlook" ? 15 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(16, i_r3.id === "teams" ? 16 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", i_r3.connected ? "btn-danger-ghost" : "btn-primary")("disabled", ctx_r1.busy() === i_r3.id);
    \u0275\u0275advance();
    \u0275\u0275conditional(19, ctx_r1.busy() === i_r3.id ? 19 : i_r3.connected ? 20 : 21);
  }
}
function SettingsComponent_Case_21_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275repeaterCreate(1, SettingsComponent_Case_21_Conditional_1_For_2_Template, 22, 13, "div", 11, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.integrations());
  }
}
function SettingsComponent_Case_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SettingsComponent_Case_21_Conditional_0_Template, 3, 1, "div", 9)(1, SettingsComponent_Case_21_Conditional_1_Template, 3, 0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(0, ctx_r1.loadingIntegrations() ? 0 : 1);
  }
}
function SettingsComponent_Case_22_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r5 = ctx.$implicit;
    \u0275\u0275property("value", l_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r5);
  }
}
function SettingsComponent_Case_22_For_22_For_7_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 54);
    \u0275\u0275element(1, "i", 56);
    \u0275\u0275text(2, "Hard");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_Case_22_For_22_For_7_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275element(1, "i", 58);
    \u0275\u0275text(2, "Soft");
    \u0275\u0275elementEnd();
  }
}
function SettingsComponent_Case_22_For_22_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275template(4, SettingsComponent_Case_22_For_22_For_7_Conditional_4_Template, 3, 0, "span", 54)(5, SettingsComponent_Case_22_For_22_For_7_Conditional_5_Template, 3, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td", 40)(7, "button", 55);
    \u0275\u0275listener("click", function SettingsComponent_Case_22_For_22_For_7_Template_button_click_7_listener() {
      const g_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.toggleGuideline(g_r7));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const g_r7 = ctx.$implicit;
    \u0275\u0275classProp("off", !g_r7.enabled);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(g_r7.rule);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(4, g_r7.type === "hard" ? 4 : 5);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("on", g_r7.enabled);
    \u0275\u0275attribute("aria-label", "Toggle rule");
  }
}
function SettingsComponent_Case_22_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 49)(1, "td", 50)(2, "span", 51);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 52);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
    \u0275\u0275repeaterCreate(6, SettingsComponent_Case_22_For_22_For_7_Template, 8, 7, "tr", 53, _forTrack0);
  }
  if (rf & 2) {
    const grp_r8 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(grp_r8.lob);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("\xB7 ", grp_r8.items.length, " rule", grp_r8.items.length === 1 ? "" : "s", "");
    \u0275\u0275advance();
    \u0275\u0275repeater(grp_r8.items);
  }
}
function SettingsComponent_Case_22_ForEmpty_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 50)(2, "div", 59);
    \u0275\u0275text(3, "No rules for this line of business yet.");
    \u0275\u0275elementEnd()()();
  }
}
function SettingsComponent_Case_22_For_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r9 = ctx.$implicit;
    \u0275\u0275property("value", l_r9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r9);
  }
}
function SettingsComponent_Case_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 33)(1, "div", 34)(2, "h3");
    \u0275\u0275element(3, "i", 7);
    \u0275\u0275text(4, "Underwriting appetite rules");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "select", 35);
    \u0275\u0275listener("ngModelChange", function SettingsComponent_Case_22_Template_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.lobFilter.set($event));
    });
    \u0275\u0275elementStart(6, "option", 36);
    \u0275\u0275text(7, "All lines of business");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(8, SettingsComponent_Case_22_For_9_Template, 2, 2, "option", 37, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 38)(11, "table", 39)(12, "thead")(13, "tr")(14, "th");
    \u0275\u0275text(15, "Rule");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th", 40);
    \u0275\u0275text(19, "Enabled");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "tbody");
    \u0275\u0275repeaterCreate(21, SettingsComponent_Case_22_For_22_Template, 8, 3, null, null, _forTrack1, false, SettingsComponent_Case_22_ForEmpty_23_Template, 4, 0, "tr");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(24, "div", 41)(25, "form", 42);
    \u0275\u0275listener("ngSubmit", function SettingsComponent_Case_22_Template_form_ngSubmit_25_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.addRule());
    });
    \u0275\u0275elementStart(26, "select", 43);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Case_22_Template_select_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newRule.lob, $event) || (ctx_r1.newRule.lob = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(27, SettingsComponent_Case_22_For_28_Template, 2, 2, "option", 37, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "input", 44);
    \u0275\u0275twoWayListener("ngModelChange", function SettingsComponent_Case_22_Template_input_ngModelChange_29_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.newRule.rule, $event) || (ctx_r1.newRule.rule = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "div", 45)(31, "button", 46);
    \u0275\u0275listener("click", function SettingsComponent_Case_22_Template_button_click_31_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.newRule.type = "hard");
    });
    \u0275\u0275text(32, "Hard");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "button", 46);
    \u0275\u0275listener("click", function SettingsComponent_Case_22_Template_button_click_33_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.newRule.type = "soft");
    });
    \u0275\u0275text(34, "Soft");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "button", 47);
    \u0275\u0275element(36, "i", 48);
    \u0275\u0275text(37, "Add rule");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("ngModel", ctx_r1.lobFilter());
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.lobs);
    \u0275\u0275advance(13);
    \u0275\u0275repeater(ctx_r1.guidelineGroups());
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newRule.lob);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.lobs);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newRule.rule);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.newRule.type === "hard");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("active", ctx_r1.newRule.type === "soft");
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r1.newRule.rule.trim());
  }
}
function SettingsComponent_Case_23_Conditional_23_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 70);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r10);
  }
}
function SettingsComponent_Case_23_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 62)(1, "span", 68);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "div", 64);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 65);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "dl", 20)(9, "dt");
    \u0275\u0275text(10, "Authority limit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "dd");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "dt");
    \u0275\u0275text(15, "Lines of business");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "dd")(17, "div", 69);
    \u0275\u0275repeaterCreate(18, SettingsComponent_Case_23_Conditional_23_For_19_Template, 2, 1, "span", 70, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const u_r11 = ctx;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r11.initials);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r11.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", u_r11.title, " \xB7 ", u_r11.email, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 5, u_r11.authorityLimit));
    \u0275\u0275advance(6);
    \u0275\u0275repeater(u_r11.lobs);
  }
}
function SettingsComponent_Case_23_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 71);
  }
}
function SettingsComponent_Case_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "div", 33)(2, "div", 60)(3, "h3");
    \u0275\u0275element(4, "i", 8);
    \u0275\u0275text(5, "Organization");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 61)(7, "div", 62)(8, "span", 63);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div")(11, "div", 64);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 65);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "p", 66);
    \u0275\u0275text(16, " Your organization's mailbox, Teams app, appetite guidelines and branding are set up once and shared by your whole underwriting team. ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 33)(18, "div", 60)(19, "h3");
    \u0275\u0275element(20, "i", 67);
    \u0275\u0275text(21, "Your profile");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 61);
    \u0275\u0275template(23, SettingsComponent_Case_23_Conditional_23_Template, 20, 7)(24, SettingsComponent_Case_23_Conditional_24_Template, 1, 0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.env.tenant.logoText);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.env.tenant.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Submissions mailbox \xB7 ", ctx_r1.env.microsoft.submissionsMailbox, "");
    \u0275\u0275advance(9);
    \u0275\u0275conditional(23, (tmp_4_0 = ctx_r1.session.user()) ? 23 : 24, tmp_4_0);
  }
}
var INTEGRATION_ICONS = {
  outlook: "bi-microsoft",
  teams: "bi-microsoft-teams",
  policy_admin: "bi-journal-check",
  rater: "bi-calculator",
  cat_model: "bi-tornado",
  data_enrichment: "bi-globe2"
};
var LOBS = [
  "Commercial Property",
  "General Liability",
  "Workers Compensation",
  "Commercial Auto",
  "Cyber",
  "Inland Marine",
  "Umbrella"
];
var SettingsComponent = class _SettingsComponent {
  constructor() {
    this.api = inject(SettingsApi);
    this.toast = inject(ToastService);
    this.session = inject(SessionStore);
    this.env = environment;
    this.icons = INTEGRATION_ICONS;
    this.lobs = LOBS;
    this.tab = signal("integrations");
    this.integrations = signal([]);
    this.guidelines = signal([]);
    this.loadingIntegrations = signal(true);
    this.busy = signal(null);
    this.lobFilter = signal("all");
    this.connectedCount = computed(() => this.integrations().filter((i) => i.connected).length);
    this.guidelineGroups = computed(() => {
      const f = this.lobFilter();
      const list = this.guidelines().filter((g) => f === "all" || g.lob === f);
      const groups = /* @__PURE__ */ new Map();
      list.forEach((g) => groups.set(g.lob, [...groups.get(g.lob) ?? [], g]));
      return [...groups.entries()].map(([lob, items]) => ({ lob, items }));
    });
    this.newRule = { lob: "Commercial Property", rule: "", type: "soft" };
  }
  ngOnInit() {
    this.session.load();
    this.api.integrations().subscribe((list) => {
      this.integrations.set(list);
      this.loadingIntegrations.set(false);
    });
    this.api.guidelines().subscribe((g) => this.guidelines.set(g));
  }
  toggleConnection(i) {
    this.busy.set(i.id);
    const call = i.connected ? this.api.disconnect(i.id) : this.api.connect(i.id);
    call.subscribe({
      next: (updated) => {
        this.integrations.update((l) => l.map((x) => x.id === updated.id ? updated : x));
        this.busy.set(null);
        if (updated.connected)
          this.toast.success(`${updated.name} connected`);
        else
          this.toast.info(`${updated.name} disconnected`);
      },
      error: () => {
        this.busy.set(null);
        this.toast.error(`Could not update ${i.name}`);
      }
    });
  }
  toggleGuideline(g) {
    const updated = __spreadProps(__spreadValues({}, g), { enabled: !g.enabled });
    this.guidelines.update((l) => l.map((x) => x.id === g.id ? updated : x));
    this.api.updateGuideline(updated).subscribe();
  }
  addRule() {
    const rule = this.newRule.rule.trim();
    if (!rule)
      return;
    const g = { id: "g_" + Date.now().toString(36), lob: this.newRule.lob, rule, type: this.newRule.type, enabled: true };
    this.api.updateGuideline(g).subscribe((saved) => {
      this.guidelines.update((l) => [...l, saved]);
      this.toast.success("Guideline added", "Sense will apply it to new submissions in the appetite check.");
    });
    this.newRule = __spreadProps(__spreadValues({}, this.newRule), { rule: "" });
  }
  static {
    this.\u0275fac = function SettingsComponent_Factory(t) {
      return new (t || _SettingsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SettingsComponent, selectors: [["sense-settings"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 24, vars: 10, consts: [[1, "page"], [1, "page-header"], [1, "subtitle"], [1, "tabs", "mb-16"], [3, "click"], [1, "bi", "bi-plug"], [1, "count"], [1, "bi", "bi-list-check"], [1, "bi", "bi-building"], [1, "grid", "grid-2"], [1, "skeleton", 2, "height", "170px"], [1, "card", "integ", "fade-up", 3, "ms"], [1, "card", "integ", "fade-up"], [1, "card-body", "col", "gap-12"], [1, "row", "gap-12"], [1, "logo", 3, "ngClass"], [1, "bi", 3, "ngClass"], [1, "grow", "min0"], [1, "row", "gap-8", "wrap"], [1, "small", "muted", "mt-4"], [1, "kv"], [1, "note"], [1, "row", "mt-4"], [1, "btn", "btn-sm", "ml-auto", 3, "click", "ngClass", "disabled"], [1, "pill", "pill-success"], [1, "dot"], [1, "pill", "pill-warning"], [1, "pill", "pill-neutral"], [1, "truncate"], [1, "mono"], [1, "bi", "bi-info-circle"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "bi", "bi-x-circle"], [1, "card"], [1, "card-header", "wrap"], [1, "select", "lob-select", 3, "ngModelChange", "ngModel"], ["value", "all"], [3, "value"], [1, "table-wrap"], [1, "table"], [1, "right"], [1, "card-footer"], [1, "add-rule", 3, "ngSubmit"], ["name", "lob", 1, "select", 3, "ngModelChange", "ngModel"], ["name", "rule", "placeholder", "e.g. Vacant buildings > 60 days are ineligible", 1, "input", "grow", 3, "ngModelChange", "ngModel"], [1, "segmented"], ["type", "button", 3, "click"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [1, "bi", "bi-plus-lg"], [1, "grp"], ["colspan", "3"], [1, "eyebrow"], [1, "xs", "faint"], [3, "off"], ["title", "Failing a hard rule makes the submission out of appetite", 1, "pill", "pill-danger"], [1, "switch", 3, "click"], [1, "bi", "bi-slash-circle"], ["title", "Soft rules produce warnings and lower the appetite score", 1, "pill", "pill-warning"], [1, "bi", "bi-exclamation-triangle"], [1, "empty"], [1, "card-header"], [1, "card-body"], [1, "row", "gap-12", "mb-16"], [1, "tenant-logo"], [1, "strong"], [1, "xs", "muted"], [1, "small", "muted"], [1, "bi", "bi-person-badge"], [1, "avatar", "avatar-lg"], [1, "row", "wrap", "gap-4"], [1, "pill", "pill-primary"], [1, "skeleton", 2, "height", "90px"]], template: function SettingsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1");
        \u0275\u0275text(4, "Settings");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 2);
        \u0275\u0275text(6, "Connect Microsoft 365 and your core systems, and tune the appetite rules Sense applies to every submission.");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(7, "div", 3)(8, "button", 4);
        \u0275\u0275listener("click", function SettingsComponent_Template_button_click_8_listener() {
          return ctx.tab.set("integrations");
        });
        \u0275\u0275element(9, "i", 5);
        \u0275\u0275text(10, "Integrations ");
        \u0275\u0275elementStart(11, "span", 6);
        \u0275\u0275text(12);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(13, "button", 4);
        \u0275\u0275listener("click", function SettingsComponent_Template_button_click_13_listener() {
          return ctx.tab.set("guidelines");
        });
        \u0275\u0275element(14, "i", 7);
        \u0275\u0275text(15, "Appetite guidelines ");
        \u0275\u0275elementStart(16, "span", 6);
        \u0275\u0275text(17);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(18, "button", 4);
        \u0275\u0275listener("click", function SettingsComponent_Template_button_click_18_listener() {
          return ctx.tab.set("workspace");
        });
        \u0275\u0275element(19, "i", 8);
        \u0275\u0275text(20, "Workspace");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(21, SettingsComponent_Case_21_Template, 2, 1)(22, SettingsComponent_Case_22_Template, 38, 9)(23, SettingsComponent_Case_23_Template, 25, 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_5_0;
        \u0275\u0275advance(8);
        \u0275\u0275classProp("active", ctx.tab() === "integrations");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate2("", ctx.connectedCount(), "/", ctx.integrations().length, "");
        \u0275\u0275advance();
        \u0275\u0275classProp("active", ctx.tab() === "guidelines");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.guidelines().length);
        \u0275\u0275advance();
        \u0275\u0275classProp("active", ctx.tab() === "workspace");
        \u0275\u0275advance(3);
        \u0275\u0275conditional(21, (tmp_5_0 = ctx.tab()) === "integrations" ? 21 : tmp_5_0 === "guidelines" ? 22 : tmp_5_0 === "workspace" ? 23 : -1);
      }
    }, dependencies: [NgClass, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, AgoPipe, MoneyPipe], styles: ["\n\n.min0[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.gap-8[_ngcontent-%COMP%] {\n  gap: 8px;\n}\n.integ.ms[_ngcontent-%COMP%] {\n  border-color: var(--primary-100);\n}\n.logo[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 11px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 20px;\n  flex-shrink: 0;\n  background: var(--surface-3);\n  color: var(--text-2);\n}\n.logo-outlook[_ngcontent-%COMP%] {\n  background: #e8f1fb;\n  color: var(--outlook);\n}\n.logo-teams[_ngcontent-%COMP%] {\n  background: #eeeffb;\n  color: var(--teams);\n}\n.logo-rater[_ngcontent-%COMP%] {\n  background: var(--success-50);\n  color: var(--success);\n}\n.logo-cat_model[_ngcontent-%COMP%] {\n  background: var(--warning-50);\n  color: var(--warning);\n}\n.logo-data_enrichment[_ngcontent-%COMP%] {\n  background: var(--info-50);\n  color: var(--info);\n}\n.note[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  font-size: 12.5px;\n  color: var(--text-2);\n  background: var(--surface-2);\n  border: 1px dashed var(--border-strong);\n  border-radius: 9px;\n  padding: 8px 10px;\n}\n.note[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: var(--primary);\n  margin-top: 1px;\n}\n.lob-select[_ngcontent-%COMP%] {\n  width: 240px;\n}\n.select[_ngcontent-%COMP%] {\n  appearance: auto;\n}\ntr.grp[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background: var(--surface-2);\n  padding-top: 8px;\n  padding-bottom: 8px;\n}\ntr.off[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:first-child {\n  color: var(--text-3);\n  text-decoration: line-through;\n}\n.add-rule[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n  flex-wrap: wrap;\n}\n.add-rule[_ngcontent-%COMP%]   .select[_ngcontent-%COMP%] {\n  width: 200px;\n}\n.add-rule[_ngcontent-%COMP%]   .input[_ngcontent-%COMP%] {\n  min-width: 240px;\n}\n.tenant-logo[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #1f2a5a,\n      #3a4b9c);\n  color: #fff;\n  font-weight: 800;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n/*# sourceMappingURL=settings.component-CIO3MRWU.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SettingsComponent, { className: "SettingsComponent", filePath: "src/app/features/settings/settings.component.ts", lineNumber: 40 });
})();
export {
  SettingsComponent
};
//# sourceMappingURL=chunk-E46YIZSK.js.map
