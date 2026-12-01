import {
  ICONS,
  NudgeCenterStore
} from "./chunk-TOO66MYD.js";
import {
  DrawerComponent
} from "./chunk-CSTGJDDW.js";
import {
  SensePanelService,
  SessionStore,
  environment
} from "./chunk-SNNTU25B.js";
import {
  CONVERSATIONS,
  ChatComponent,
  daysFromNow,
  hoursAgo,
  hoursFromNow,
  minutesAgo,
  uid
} from "./chunk-YH75AE3D.js";
import "./chunk-WOZRK7HB.js";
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
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-A5BCGTKP.js";
import "./chunk-YEC4QQEV.js";
import {
  ActionsApi,
  AgentApi,
  AgoPipe,
  DashboardApi,
  MailboxApi,
  NudgesApi,
  SettingsApi,
  SubmissionsApi,
  TeamsApi
} from "./chunk-6XHDBENQ.js";
import {
  HttpClient,
  HttpParams,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  bootstrapApplication,
  provideHttpClient,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withInterceptors
} from "./chunk-GVTWDDCV.js";
import {
  NgClass,
  Observable,
  __async,
  __spreadProps,
  __spreadValues,
  computed,
  concatMap,
  defer,
  delay,
  from,
  inject,
  interval,
  map,
  of,
  share,
  signal,
  switchMap,
  tap,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-7TRY75ZQ.js";

// src/app/layout/toast-host.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ToastHostComponent_For_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7);
    \u0275\u0275element(1, "i", 12);
    \u0275\u0275text(2, "From Teams");
    \u0275\u0275elementEnd();
  }
}
function ToastHostComponent_For_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 8);
    \u0275\u0275element(1, "i", 13);
    \u0275\u0275text(2, "From Outlook");
    \u0275\u0275elementEnd();
  }
}
function ToastHostComponent_For_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r2.body);
  }
}
function ToastHostComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275listener("click", function ToastHostComponent_For_2_Template_div_click_0_listener() {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.open(t_r2));
    });
    \u0275\u0275element(1, "i", 3);
    \u0275\u0275elementStart(2, "div", 4)(3, "div", 5)(4, "span", 6);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, ToastHostComponent_For_2_Conditional_6_Template, 3, 0, "span", 7)(7, ToastHostComponent_For_2_Conditional_7_Template, 3, 0, "span", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(8, ToastHostComponent_For_2_Conditional_8_Template, 2, 1, "div", 9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "button", 10);
    \u0275\u0275listener("click", function ToastHostComponent_For_2_Template_button_click_9_listener($event) {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.toasts.dismiss(t_r2.id));
    });
    \u0275\u0275element(10, "i", 11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const t_r2 = ctx.$implicit;
    \u0275\u0275classProp("clickable", !!t_r2.route);
    \u0275\u0275property("ngClass", t_r2.kind);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", (tmp_12_0 = t_r2.icon) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "bi-bell");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(t_r2.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(6, t_r2.channel === "teams" ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(7, t_r2.channel === "outlook" ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(8, t_r2.body ? 8 : -1);
  }
}
var ToastHostComponent = class _ToastHostComponent {
  constructor() {
    this.toasts = inject(ToastService);
    this.router = inject(Router);
  }
  open(t) {
    if (!t.route)
      return;
    this.router.navigateByUrl(t.route);
    this.toasts.dismiss(t.id);
  }
  static {
    this.\u0275fac = function ToastHostComponent_Factory(t) {
      return new (t || _ToastHostComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ToastHostComponent, selectors: [["sense-toast-host"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 3, vars: 0, consts: [["aria-live", "polite", 1, "host"], [1, "toast", "fade-up", 3, "ngClass", "clickable"], [1, "toast", "fade-up", 3, "click", "ngClass"], [1, "bi", "ic", 3, "ngClass"], [1, "grow"], [1, "row", "gap-4"], [1, "strong", "small"], [1, "pill", "pill-teams", "xs", "ml-auto"], [1, "pill", "pill-outlook", "xs", "ml-auto"], [1, "xs", "muted", "mt-4"], ["aria-label", "Dismiss", 1, "x", 3, "click"], [1, "bi", "bi-x"], [1, "bi", "bi-microsoft-teams"], [1, "bi", "bi-microsoft"]], template: function ToastHostComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275repeaterCreate(1, ToastHostComponent_For_2_Template, 11, 8, "div", 1, _forTrack0);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.toasts.toasts());
      }
    }, dependencies: [NgClass], styles: ["\n\n.host[_ngcontent-%COMP%] {\n  position: fixed;\n  right: 20px;\n  bottom: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  z-index: 2000;\n  width: 380px;\n  max-width: calc(100vw - 40px);\n}\n.toast[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-left: 4px solid var(--primary);\n  border-radius: 12px;\n  box-shadow: var(--shadow-lg);\n  padding: 12px 12px 12px 14px;\n}\n.toast.clickable[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.toast.success[_ngcontent-%COMP%] {\n  border-left-color: var(--success);\n}\n.toast.success[_ngcontent-%COMP%]   .ic[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.toast.error[_ngcontent-%COMP%] {\n  border-left-color: var(--danger);\n}\n.toast.error[_ngcontent-%COMP%]   .ic[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.toast.warning[_ngcontent-%COMP%] {\n  border-left-color: var(--warning);\n}\n.toast.warning[_ngcontent-%COMP%]   .ic[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.toast.nudge[_ngcontent-%COMP%] {\n  border-left-color: var(--teams);\n}\n.toast.nudge[_ngcontent-%COMP%]   .ic[_ngcontent-%COMP%] {\n  color: var(--teams);\n}\n.ic[_ngcontent-%COMP%] {\n  font-size: 17px;\n  color: var(--primary);\n  margin-top: 1px;\n}\n.x[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--text-3);\n  cursor: pointer;\n  font-size: 18px;\n  line-height: 1;\n  padding: 0;\n}\n/*# sourceMappingURL=toast-host.component-IVSUJCGA.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ToastHostComponent, { className: "ToastHostComponent", filePath: "src/app/layout/toast-host.component.ts", lineNumber: 41 });
})();

// src/app/layout/shell.component.ts
var _forTrack02 = ($index, $item) => $item.path;
var _forTrack1 = ($index, $item) => $item.id;
var _c0 = (a0, a1) => [a0, a1];
var _c1 = (a0) => [a0];
function ShellComponent_For_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r1.badge());
  }
}
function ShellComponent_For_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 9);
    \u0275\u0275element(1, "i", 22);
    \u0275\u0275elementStart(2, "span", 15);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ShellComponent_For_12_Conditional_4_Template, 2, 1, "span", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r1.path)("title", item_r1.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", item_r1.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r1.label);
    \u0275\u0275advance();
    \u0275\u0275conditional(4, item_r1.badge && item_r1.badge() > 0 ? 4 : -1);
  }
}
function ShellComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.nudges.unreadCount());
  }
}
function ShellComponent_Conditional_50_For_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 48);
    \u0275\u0275listener("click", function ShellComponent_Conditional_50_For_7_Template_button_click_0_listener() {
      const n_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.openNudge(n_r5.id, n_r5.submissionId));
    });
    \u0275\u0275element(1, "i", 49);
    \u0275\u0275elementStart(2, "span", 50)(3, "span", 51);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 52);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 53);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "ago");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const n_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("unread", !n_r5.read);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction2(8, _c0, ctx_r1.icons[n_r5.type], "sev-" + n_r5.severity));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(n_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r5.body);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 6, n_r5.at));
  }
}
function ShellComponent_Conditional_50_ForEmpty_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275text(1, "You're all caught up");
    \u0275\u0275elementEnd();
  }
}
function ShellComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "div", 41)(2, "span", 42);
    \u0275\u0275text(3, "Nudges");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 43);
    \u0275\u0275listener("click", function ShellComponent_Conditional_50_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.nudges.markAllRead());
    });
    \u0275\u0275text(5, "Mark all read");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(6, ShellComponent_Conditional_50_For_7_Template, 10, 11, "button", 44, _forTrack1, false, ShellComponent_Conditional_50_ForEmpty_8_Template, 2, 0, "div", 45);
    \u0275\u0275elementStart(9, "a", 46);
    \u0275\u0275listener("click", function ShellComponent_Conditional_50_Template_a_click_9_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.bellOpen.set(false));
    });
    \u0275\u0275text(10, "View all nudges ");
    \u0275\u0275element(11, "i", 47);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.latestNudges());
  }
}
function ShellComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 37)(1, "div", 54)(2, "span", 55);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "div", 42);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 56);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 53);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "a", 57);
    \u0275\u0275listener("click", function ShellComponent_Conditional_55_Template_a_click_11_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.userOpen.set(false));
    });
    \u0275\u0275element(12, "i", 20);
    \u0275\u0275text(13, "Settings & integrations");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "a", 58);
    \u0275\u0275listener("click", function ShellComponent_Conditional_55_Template_a_click_14_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.userOpen.set(false));
    });
    \u0275\u0275element(15, "i", 59);
    \u0275\u0275text(16, "Product home");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "a", 58);
    \u0275\u0275listener("click", function ShellComponent_Conditional_55_Template_a_click_17_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.userOpen.set(false));
    });
    \u0275\u0275element(18, "i", 60);
    \u0275\u0275text(19, "Sign out");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_1_0;
    let tmp_2_0;
    let tmp_3_0;
    let tmp_4_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_1_0 = ctx_r1.session.user()) == null ? null : tmp_1_0.initials);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_2_0 = ctx_r1.session.user()) == null ? null : tmp_2_0.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_3_0 = ctx_r1.session.user()) == null ? null : tmp_3_0.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_4_0 = ctx_r1.session.user()) == null ? null : tmp_4_0.email);
  }
}
function ShellComponent_Conditional_58_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "sense-chat", 70);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("compact", true)("submissionId", ctx_r1.panel.submissionId())("submissionLabel", ctx_r1.panel.submissionLabel())("prefill", ctx_r1.panel.prefill());
  }
}
function ShellComponent_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "sense-drawer", 61);
    \u0275\u0275listener("closed", function ShellComponent_Conditional_58_Template_sense_drawer_closed_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.panel.close());
    });
    \u0275\u0275elementStart(1, "div", 62)(2, "span", 63);
    \u0275\u0275element(3, "i", 4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 50)(5, "div", 42);
    \u0275\u0275text(6, "Ask Sense");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 56);
    \u0275\u0275text(8, "Your underwriting copilot");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 64);
    \u0275\u0275listener("click", function ShellComponent_Conditional_58_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.newPanelChat());
    });
    \u0275\u0275element(10, "i", 65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "a", 66);
    \u0275\u0275listener("click", function ShellComponent_Conditional_58_Template_a_click_11_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.panel.close());
    });
    \u0275\u0275element(12, "i", 67);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 68);
    \u0275\u0275listener("click", function ShellComponent_Conditional_58_Template_button_click_13_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.panel.close());
    });
    \u0275\u0275element(14, "i", 69);
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(15, ShellComponent_Conditional_58_For_16_Template, 1, 4, "sense-chat", 70, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("width", 480)("backdrop", false);
    \u0275\u0275advance(15);
    \u0275\u0275repeater(\u0275\u0275pureFunction1(2, _c1, ctx_r1.panel.session()));
  }
}
var ShellComponent = class _ShellComponent {
  constructor() {
    this.session = inject(SessionStore);
    this.nudges = inject(NudgeCenterStore);
    this.approvals = inject(ApprovalsStore);
    this.panel = inject(SensePanelService);
    this.router = inject(Router);
    this.icons = ICONS;
    this.tenant = environment.tenant;
    this.collapsed = signal(false);
    this.bellOpen = signal(false);
    this.userOpen = signal(false);
    this.search = "";
    this.nav = [
      { path: "/app/dashboard", label: "Dashboard", icon: "bi-grid-1x2" },
      { path: "/app/inbox", label: "Inbox", icon: "bi-envelope-paper" },
      { path: "/app/submissions", label: "Submissions", icon: "bi-folder2-open" },
      { path: "/app/sense", label: "Ask Sense", icon: "bi-stars" },
      { path: "/app/approvals", label: "Approvals", icon: "bi-shield-check", badge: () => this.approvals.pendingCount() },
      { path: "/app/nudges", label: "Nudges", icon: "bi-bell", badge: () => this.nudges.unreadCount() },
      { path: "/app/teams", label: "Teams", icon: "bi-microsoft-teams" }
    ];
    this.latestNudges = computed(() => this.nudges.nudges().slice(0, 6));
  }
  ngOnInit() {
    this.session.load();
    this.nudges.start();
    this.approvals.refresh();
  }
  doSearch() {
    this.router.navigate(["/app/submissions"], { queryParams: { q: this.search || null } });
  }
  openNudge(id, submissionId) {
    this.nudges.markRead(id);
    this.bellOpen.set(false);
    this.router.navigateByUrl(submissionId ? `/app/submissions/${submissionId}` : "/app/nudges");
  }
  newPanelChat() {
    this.panel.show();
  }
  onKey(e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      this.panel.open() ? this.panel.close() : this.panel.show();
    }
  }
  closeMenus() {
    this.bellOpen.set(false);
    this.userOpen.set(false);
  }
  static {
    this.\u0275fac = function ShellComponent_Factory(t) {
      return new (t || _ShellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShellComponent, selectors: [["sense-shell"]], hostBindings: function ShellComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function ShellComponent_keydown_HostBindingHandler($event) {
          return ctx.onKey($event);
        }, false, \u0275\u0275resolveDocument)("click", function ShellComponent_click_HostBindingHandler() {
          return ctx.closeMenus();
        }, false, \u0275\u0275resolveDocument);
      }
    }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 60, vars: 11, consts: [[1, "shell"], [1, "sidebar"], ["routerLink", "/app/dashboard", 1, "brand"], [1, "sense-mark", "logo"], [1, "bi", "bi-stars"], [1, "brand-text"], [1, "name"], [1, "tenant"], [1, "nav"], ["routerLinkActive", "active", 1, "nav-item", 3, "routerLink", "title"], [1, "sidebar-bottom"], [1, "connections"], [1, "eyebrow", "lbl"], ["title", "Outlook mailbox connected", 1, "conn"], [1, "bi", "bi-microsoft", 2, "color", "var(--outlook)"], [1, "lbl"], [1, "live-dot"], ["title", "Microsoft Teams connected", 1, "conn"], [1, "bi", "bi-microsoft-teams", 2, "color", "var(--teams)"], ["routerLink", "/app/settings", "routerLinkActive", "active", "title", "Settings", 1, "nav-item"], [1, "bi", "bi-gear"], [1, "nav-item", "collapse-btn", 3, "click", "title"], [1, "bi", 3, "ngClass"], [1, "main"], [1, "topbar"], [1, "search", "input-icon", 3, "ngSubmit"], [1, "bi", "bi-search"], ["name", "q", "placeholder", "Search insureds, brokers, references\u2026", 1, "input", 3, "ngModelChange", "ngModel"], [1, "top-actions"], [1, "btn", "btn-soft", "ask", 3, "click"], [1, "menu-wrap", 3, "click"], ["aria-label", "Notifications", 1, "btn", "btn-ghost", "btn-icon", "bell", 3, "click"], [1, "bi", "bi-bell"], [1, "badge-count", "dotc"], [1, "menu", "bell-menu", "fade-up"], [1, "user-btn", 3, "click"], [1, "avatar"], [1, "menu", "user-menu", "fade-up"], [1, "content"], [3, "width", "backdrop"], [1, "badge-count"], [1, "row-between", "menu-head"], [1, "strong"], [1, "btn", "btn-ghost", "btn-sm", 3, "click"], [1, "nudge-row", 3, "unread"], [1, "empty", "small"], ["routerLink", "/app/nudges", 1, "menu-foot", 3, "click"], [1, "bi", "bi-arrow-right"], [1, "nudge-row", 3, "click"], [1, "bi", "sev", 3, "ngClass"], [1, "grow"], [1, "small", "strong", "d-block"], [1, "xs", "muted", "d-block", "clamp2"], [1, "xs", "faint"], [1, "row", "gap-12", "menu-head"], [1, "avatar", "avatar-lg"], [1, "xs", "muted"], ["routerLink", "/app/settings", 1, "menu-item", 3, "click"], ["routerLink", "/", 1, "menu-item", 3, "click"], [1, "bi", "bi-house"], [1, "bi", "bi-box-arrow-right"], [3, "closed", "width", "backdrop"], [1, "panel-head"], [1, "sense-mark", 2, "width", "28px", "height", "28px"], ["title", "New chat", 1, "btn", "btn-ghost", "btn-icon", "btn-sm", 3, "click"], [1, "bi", "bi-plus-lg"], ["title", "Open full screen", "routerLink", "/app/sense", 1, "btn", "btn-ghost", "btn-icon", "btn-sm", 3, "click"], [1, "bi", "bi-arrows-angle-expand"], ["title", "Close", 1, "btn", "btn-ghost", "btn-icon", "btn-sm", 3, "click"], [1, "bi", "bi-x-lg"], [1, "panel-chat", 3, "compact", "submissionId", "submissionLabel", "prefill"]], template: function ShellComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "aside", 1)(2, "a", 2)(3, "span", 3);
        \u0275\u0275element(4, "i", 4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "span", 5)(6, "span", 6);
        \u0275\u0275text(7, "Sense");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "span", 7);
        \u0275\u0275text(9);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(10, "nav", 8);
        \u0275\u0275repeaterCreate(11, ShellComponent_For_12_Template, 5, 5, "a", 9, _forTrack02);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 10)(14, "div", 11)(15, "div", 12);
        \u0275\u0275text(16, "Connected");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "div", 13);
        \u0275\u0275element(18, "i", 14);
        \u0275\u0275elementStart(19, "span", 15);
        \u0275\u0275text(20, "Outlook");
        \u0275\u0275elementEnd();
        \u0275\u0275element(21, "span", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div", 17);
        \u0275\u0275element(23, "i", 18);
        \u0275\u0275elementStart(24, "span", 15);
        \u0275\u0275text(25, "Teams");
        \u0275\u0275elementEnd();
        \u0275\u0275element(26, "span", 16);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(27, "a", 19);
        \u0275\u0275element(28, "i", 20);
        \u0275\u0275elementStart(29, "span", 15);
        \u0275\u0275text(30, "Settings");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(31, "button", 21);
        \u0275\u0275listener("click", function ShellComponent_Template_button_click_31_listener() {
          return ctx.collapsed.set(!ctx.collapsed());
        });
        \u0275\u0275element(32, "i", 22);
        \u0275\u0275elementStart(33, "span", 15);
        \u0275\u0275text(34, "Collapse");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(35, "div", 23)(36, "header", 24)(37, "form", 25);
        \u0275\u0275listener("ngSubmit", function ShellComponent_Template_form_ngSubmit_37_listener() {
          return ctx.doSearch();
        });
        \u0275\u0275element(38, "i", 26);
        \u0275\u0275elementStart(39, "input", 27);
        \u0275\u0275twoWayListener("ngModelChange", function ShellComponent_Template_input_ngModelChange_39_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.search, $event) || (ctx.search = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(40, "div", 28)(41, "button", 29);
        \u0275\u0275listener("click", function ShellComponent_Template_button_click_41_listener() {
          return ctx.panel.show();
        });
        \u0275\u0275element(42, "i", 4);
        \u0275\u0275text(43, " Ask Sense ");
        \u0275\u0275elementStart(44, "kbd");
        \u0275\u0275text(45, "Ctrl K");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(46, "div", 30);
        \u0275\u0275listener("click", function ShellComponent_Template_div_click_46_listener($event) {
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(47, "button", 31);
        \u0275\u0275listener("click", function ShellComponent_Template_button_click_47_listener() {
          ctx.bellOpen.set(!ctx.bellOpen());
          return ctx.userOpen.set(false);
        });
        \u0275\u0275element(48, "i", 32);
        \u0275\u0275template(49, ShellComponent_Conditional_49_Template, 2, 1, "span", 33);
        \u0275\u0275elementEnd();
        \u0275\u0275template(50, ShellComponent_Conditional_50_Template, 12, 1, "div", 34);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(51, "div", 30);
        \u0275\u0275listener("click", function ShellComponent_Template_div_click_51_listener($event) {
          return $event.stopPropagation();
        });
        \u0275\u0275elementStart(52, "button", 35);
        \u0275\u0275listener("click", function ShellComponent_Template_button_click_52_listener() {
          ctx.userOpen.set(!ctx.userOpen());
          return ctx.bellOpen.set(false);
        });
        \u0275\u0275elementStart(53, "span", 36);
        \u0275\u0275text(54);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(55, ShellComponent_Conditional_55_Template, 20, 4, "div", 37);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(56, "main", 38);
        \u0275\u0275element(57, "router-outlet");
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(58, ShellComponent_Conditional_58_Template, 17, 4, "sense-drawer", 39);
        \u0275\u0275element(59, "sense-toast-host");
      }
      if (rf & 2) {
        let tmp_8_0;
        \u0275\u0275classProp("collapsed", ctx.collapsed());
        \u0275\u0275advance(9);
        \u0275\u0275textInterpolate(ctx.tenant.name);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.nav);
        \u0275\u0275advance(20);
        \u0275\u0275property("title", ctx.collapsed() ? "Expand" : "Collapse");
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.collapsed() ? "bi-chevron-double-right" : "bi-chevron-double-left");
        \u0275\u0275advance(7);
        \u0275\u0275twoWayProperty("ngModel", ctx.search);
        \u0275\u0275advance(10);
        \u0275\u0275conditional(49, ctx.nudges.unreadCount() > 0 ? 49 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(50, ctx.bellOpen() ? 50 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate((tmp_8_0 = (tmp_8_0 = ctx.session.user()) == null ? null : tmp_8_0.initials) !== null && tmp_8_0 !== void 0 ? tmp_8_0 : "\u2026");
        \u0275\u0275advance();
        \u0275\u0275conditional(55, ctx.userOpen() ? 55 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(58, ctx.panel.open() ? 58 : -1);
      }
    }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive, NgClass, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, AgoPipe, ChatComponent, DrawerComponent, ToastHostComponent], styles: ['\n\n.shell[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 232px 1fr;\n  height: 100vh;\n  transition: grid-template-columns 0.2s ease;\n}\n.shell.collapsed[_ngcontent-%COMP%] {\n  grid-template-columns: 68px 1fr;\n}\n.sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  background: #0f1024;\n  background:\n    linear-gradient(\n      180deg,\n      #14123a 0%,\n      #0f1024 100%);\n  color: #c8c9e6;\n  padding: 16px 12px;\n  overflow: hidden;\n}\n.brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 4px 6px 18px;\n  text-decoration: none;\n}\n.brand[_ngcontent-%COMP%]:hover {\n  text-decoration: none;\n}\n.logo[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  font-size: 17px;\n  border-radius: 10px;\n}\n.brand-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  line-height: 1.2;\n  white-space: nowrap;\n}\n.name[_ngcontent-%COMP%] {\n  color: #fff;\n  font-weight: 700;\n  font-size: 17px;\n  letter-spacing: -0.02em;\n}\n.tenant[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #8e90b8;\n}\n.nav[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1;\n}\n.nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  height: 38px;\n  padding: 0 12px;\n  border-radius: 9px;\n  color: #b9bbdc;\n  font-size: 13.5px;\n  font-weight: 550;\n  text-decoration: none;\n  white-space: nowrap;\n  border: none;\n  background: none;\n  cursor: pointer;\n  width: 100%;\n  transition: background 0.15s, color 0.15s;\n}\n.nav-item[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 18px;\n  text-align: center;\n  flex-shrink: 0;\n}\n.nav-item[_ngcontent-%COMP%]   .badge-count[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n.nav-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.06);\n  color: #fff;\n  text-decoration: none;\n}\n.nav-item.active[_ngcontent-%COMP%] {\n  background: rgba(124, 111, 247, 0.22);\n  color: #fff;\n}\n.nav-item.active[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: #a99fff;\n}\n.sidebar-bottom[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.connections[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  margin-bottom: 6px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.04);\n}\n.connections[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] {\n  color: #7d7fa8;\n  margin-bottom: 6px;\n}\n.conn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 12.5px;\n  padding: 3px 0;\n  white-space: nowrap;\n}\n.live-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #22c55e;\n  margin-left: auto;\n  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.18);\n}\n.collapse-btn[_ngcontent-%COMP%] {\n  color: #7d7fa8;\n}\n.shell.collapsed[_ngcontent-%COMP%]   .lbl[_ngcontent-%COMP%], .shell.collapsed[_ngcontent-%COMP%]   .brand-text[_ngcontent-%COMP%], .shell.collapsed[_ngcontent-%COMP%]   .nav-item[_ngcontent-%COMP%]   .badge-count[_ngcontent-%COMP%] {\n  display: none;\n}\n.shell.collapsed[_ngcontent-%COMP%]   .nav-item[_ngcontent-%COMP%] {\n  justify-content: center;\n  padding: 0;\n  position: relative;\n}\n.shell.collapsed[_ngcontent-%COMP%]   .connections[_ngcontent-%COMP%] {\n  padding: 8px 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.shell.collapsed[_ngcontent-%COMP%]   .conn[_ngcontent-%COMP%] {\n  justify-content: center;\n}\n.shell.collapsed[_ngcontent-%COMP%]   .live-dot[_ngcontent-%COMP%] {\n  position: absolute;\n  margin: 0;\n  transform: translate(9px, -7px);\n  width: 6px;\n  height: 6px;\n}\n.shell.collapsed[_ngcontent-%COMP%]   .conn[_ngcontent-%COMP%] {\n  position: relative;\n}\n.main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n}\n.topbar[_ngcontent-%COMP%] {\n  height: 60px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 0 24px;\n  background: var(--surface);\n  border-bottom: 1px solid var(--border);\n}\n.search[_ngcontent-%COMP%] {\n  width: 380px;\n  max-width: 40vw;\n}\n.search[_ngcontent-%COMP%]   .input[_ngcontent-%COMP%] {\n  background: var(--surface-2);\n}\n.top-actions[_ngcontent-%COMP%] {\n  margin-left: auto;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.ask[_ngcontent-%COMP%]   kbd[_ngcontent-%COMP%] {\n  font-family: var(--font);\n  font-size: 10.5px;\n  background: #fff;\n  border: 1px solid var(--primary-100);\n  border-radius: 5px;\n  padding: 1px 5px;\n  margin-left: 2px;\n}\n.content[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  min-height: 0;\n}\n.menu-wrap[_ngcontent-%COMP%] {\n  position: relative;\n}\n.bell[_ngcontent-%COMP%] {\n  position: relative;\n  font-size: 17px;\n}\n.dotc[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 1px;\n  right: 0;\n  height: 16px;\n  min-width: 16px;\n  font-size: 9.5px;\n}\n.user-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  padding: 0;\n  cursor: pointer;\n}\n.menu[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0;\n  top: calc(100% + 8px);\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: 14px;\n  box-shadow: var(--shadow-lg);\n  z-index: 900;\n  overflow: hidden;\n}\n.menu-head[_ngcontent-%COMP%] {\n  padding: 12px 14px;\n  border-bottom: 1px solid var(--border);\n}\n.bell-menu[_ngcontent-%COMP%] {\n  width: 380px;\n}\n.user-menu[_ngcontent-%COMP%] {\n  width: 280px;\n}\n.nudge-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  width: 100%;\n  text-align: left;\n  border: none;\n  background: none;\n  padding: 10px 14px;\n  border-bottom: 1px solid var(--border);\n  cursor: pointer;\n}\n.nudge-row[_ngcontent-%COMP%]:hover {\n  background: var(--surface-2);\n}\n.nudge-row.unread[_ngcontent-%COMP%] {\n  background: #fbfaff;\n}\n.nudge-row.unread[_ngcontent-%COMP%]   .strong[_ngcontent-%COMP%]::before {\n  content: "";\n  display: inline-block;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--primary);\n  margin-right: 6px;\n  vertical-align: 2px;\n}\n.sev[_ngcontent-%COMP%] {\n  font-size: 16px;\n  margin-top: 1px;\n}\n.sev-critical[_ngcontent-%COMP%] {\n  color: var(--danger);\n}\n.sev-warning[_ngcontent-%COMP%] {\n  color: var(--warning);\n}\n.sev-info[_ngcontent-%COMP%] {\n  color: var(--info);\n}\n.sev-success[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.d-block[_ngcontent-%COMP%] {\n  display: block;\n}\n.clamp2[_ngcontent-%COMP%] {\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n.menu-foot[_ngcontent-%COMP%], .menu-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  font-size: 13px;\n  font-weight: 550;\n  color: var(--text);\n  text-decoration: none;\n}\n.menu-foot[_ngcontent-%COMP%]:hover, .menu-item[_ngcontent-%COMP%]:hover {\n  background: var(--surface-2);\n  text-decoration: none;\n}\n.menu-foot[_ngcontent-%COMP%] {\n  justify-content: center;\n  color: var(--primary);\n}\n.panel-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  border-bottom: 1px solid var(--border);\n}\n.panel-chat[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n}\n@media (max-width: 900px) {\n  .shell[_ngcontent-%COMP%] {\n    grid-template-columns: 68px 1fr;\n  }\n  .shell[_ngcontent-%COMP%]   .lbl[_ngcontent-%COMP%], .shell[_ngcontent-%COMP%]   .brand-text[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .search[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=shell.component-BOU7OO5E.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShellComponent, { className: "ShellComponent", filePath: "src/app/layout/shell.component.ts", lineNumber: 29 });
})();

// src/app/app.routes.ts
var routes = [
  {
    path: "",
    title: "Sense: AI workbench for underwriters",
    loadComponent: () => import("./chunk-6S5BYYLT.js").then((m) => m.LandingComponent)
  },
  {
    path: "app",
    component: ShellComponent,
    // canActivate: [authGuard]  <- add once MSAL / SSO is wired (core/auth)
    children: [
      { path: "", pathMatch: "full", redirectTo: "dashboard" },
      {
        path: "dashboard",
        title: "Dashboard \xB7 Sense",
        loadComponent: () => import("./chunk-DGBG3MAT.js").then((m) => m.DashboardComponent)
      },
      {
        path: "inbox",
        title: "Inbox \xB7 Sense",
        loadComponent: () => import("./chunk-DT4HU5JG.js").then((m) => m.InboxComponent)
      },
      {
        path: "submissions",
        title: "Submissions \xB7 Sense",
        loadComponent: () => import("./chunk-XL6KVKJP.js").then((m) => m.SubmissionListComponent)
      },
      {
        path: "submissions/:id",
        title: "Submission \xB7 Sense",
        loadComponent: () => import("./chunk-I54CD4DX.js").then((m) => m.SubmissionDetailComponent)
      },
      {
        path: "sense",
        title: "Ask Sense",
        loadComponent: () => import("./chunk-ZLFNNBZB.js").then((m) => m.AgentComponent)
      },
      {
        path: "sense/:conversationId",
        title: "Ask Sense",
        loadComponent: () => import("./chunk-ZLFNNBZB.js").then((m) => m.AgentComponent)
      },
      {
        path: "approvals",
        title: "Approvals \xB7 Sense",
        loadComponent: () => import("./chunk-LTOQHOSV.js").then((m) => m.ApprovalsComponent)
      },
      {
        path: "nudges",
        title: "Nudges \xB7 Sense",
        loadComponent: () => import("./chunk-VXCLSBOZ.js").then((m) => m.NudgesComponent)
      },
      {
        path: "teams",
        title: "Teams \xB7 Sense",
        loadComponent: () => import("./chunk-JZVZTQI4.js").then((m) => m.TeamsComponent)
      },
      {
        path: "settings",
        title: "Settings \xB7 Sense",
        loadComponent: () => import("./chunk-E46YIZSK.js").then((m) => m.SettingsComponent)
      }
    ]
  },
  { path: "**", redirectTo: "" }
];

// src/app/core/auth/auth.service.ts
var AuthService = class _AuthService {
  constructor() {
    this.config = environment.microsoft;
  }
  getApiToken() {
    return __async(this, null, function* () {
      return null;
    });
  }
  getGraphToken() {
    return __async(this, arguments, function* (_scopes = this.config.scopes) {
      return null;
    });
  }
  signOut() {
    return __async(this, null, function* () {
      window.location.href = "/";
    });
  }
  static {
    this.\u0275fac = function AuthService_Factory(t) {
      return new (t || _AuthService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};

// src/app/core/api/http/mappers.ts
function mapSubmission(dto) {
  return dto;
}
function mapSubmissionListItem(dto) {
  return dto;
}

// src/app/core/api/http/sse.ts
function sseStream(url, init = {}) {
  return new Observable((subscriber) => {
    const controller = new AbortController();
    (() => __async(this, null, function* () {
      try {
        const res = yield fetch(url, {
          method: init.method ?? "GET",
          headers: __spreadValues({ Accept: "text/event-stream", "Content-Type": "application/json" }, init.headers),
          body: init.body !== void 0 ? JSON.stringify(init.body) : void 0,
          signal: controller.signal
        });
        if (!res.ok || !res.body)
          throw new Error(`SSE request failed: ${res.status}`);
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        for (; ; ) {
          const { value, done } = yield reader.read();
          if (done)
            break;
          buffer += decoder.decode(value, { stream: true });
          let idx;
          while ((idx = buffer.indexOf("\n\n")) >= 0) {
            const frame = buffer.slice(0, idx);
            buffer = buffer.slice(idx + 2);
            const data = frame.split("\n").filter((l) => l.startsWith("data:")).map((l) => l.slice(5).trim()).join("\n");
            if (data && data !== "[DONE]")
              subscriber.next(JSON.parse(data));
          }
        }
        subscriber.complete();
      } catch (err) {
        if (!controller.signal.aborted)
          subscriber.error(err);
      }
    }))();
    return () => controller.abort();
  });
}

// src/app/core/api/http/http-apis.ts
var API = environment.apiBaseUrl;
var HttpSubmissionsApi = class _HttpSubmissionsApi extends SubmissionsApi {
  constructor() {
    super(...arguments);
    this.http = inject(HttpClient);
  }
  list(q) {
    let params = new HttpParams();
    if (q.search)
      params = params.set("search", q.search);
    if (q.status && q.status !== "all")
      params = params.set("status", q.status);
    if (q.lob && q.lob !== "all")
      params = params.set("lob", q.lob);
    if (q.appetite && q.appetite !== "all")
      params = params.set("appetite", q.appetite);
    if (q.assignedToMe)
      params = params.set("mine", "true");
    if (q.sort)
      params = params.set("sort", `${String(q.sort.field)}:${q.sort.dir}`);
    params = params.set("page", q.page ?? 1).set("pageSize", q.pageSize ?? 50);
    return this.http.get(`${API}/submissions`, { params }).pipe(map((r) => __spreadProps(__spreadValues({}, r), { items: r.items.map(mapSubmissionListItem) })));
  }
  get(id) {
    return this.http.get(`${API}/submissions/${id}`).pipe(map(mapSubmission));
  }
  updateStatus(id, status, note) {
    return this.http.patch(`${API}/submissions/${id}/status`, { status, note }).pipe(map(mapSubmission));
  }
  updateField(id, key, value) {
    return this.http.patch(`${API}/submissions/${id}/fields/${key}`, { value }).pipe(map(mapSubmission));
  }
  resolveMissingInfo(id, missingId) {
    return this.http.post(`${API}/submissions/${id}/missing-info/${missingId}/resolve`, {}).pipe(map(mapSubmission));
  }
  addNote(id, text) {
    return this.http.post(`${API}/submissions/${id}/notes`, { text }).pipe(map(mapSubmission));
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275HttpSubmissionsApi_BaseFactory;
      return function HttpSubmissionsApi_Factory(t) {
        return (\u0275HttpSubmissionsApi_BaseFactory || (\u0275HttpSubmissionsApi_BaseFactory = \u0275\u0275getInheritedFactory(_HttpSubmissionsApi)))(t || _HttpSubmissionsApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HttpSubmissionsApi, factory: _HttpSubmissionsApi.\u0275fac });
  }
};
var HttpMailboxApi = class _HttpMailboxApi extends MailboxApi {
  constructor() {
    super(...arguments);
    this.http = inject(HttpClient);
    this.auth = inject(AuthService);
  }
  list() {
    return this.http.get(`${API}/mailbox/messages`);
  }
  get(id) {
    return this.http.get(`${API}/mailbox/messages/${id}`);
  }
  markRead(id, isRead) {
    return this.http.patch(`${API}/mailbox/messages/${id}`, { isRead });
  }
  process(messageId) {
    return this.http.post(`${API}/pipeline/runs`, { messageId }).pipe(switchMap(({ runId }) => from(this.auth.getApiToken()).pipe(switchMap((t) => sseStream(`${API}/pipeline/runs/${runId}/events`, { headers: t ? { Authorization: `Bearer ${t}` } : {} })))));
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275HttpMailboxApi_BaseFactory;
      return function HttpMailboxApi_Factory(t) {
        return (\u0275HttpMailboxApi_BaseFactory || (\u0275HttpMailboxApi_BaseFactory = \u0275\u0275getInheritedFactory(_HttpMailboxApi)))(t || _HttpMailboxApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HttpMailboxApi, factory: _HttpMailboxApi.\u0275fac });
  }
};
var HttpNudgesApi = class _HttpNudgesApi extends NudgesApi {
  constructor() {
    super(...arguments);
    this.http = inject(HttpClient);
    this.auth = inject(AuthService);
  }
  list() {
    return this.http.get(`${API}/nudges`);
  }
  stream() {
    return from(this.auth.getApiToken()).pipe(switchMap((t) => sseStream(`${API}/nudges/stream`, { headers: t ? { Authorization: `Bearer ${t}` } : {} })));
  }
  markRead(id) {
    return this.http.post(`${API}/nudges/${id}/read`, {});
  }
  markAllRead() {
    return this.http.post(`${API}/nudges/read-all`, {});
  }
  rules() {
    return this.http.get(`${API}/nudges/rules`);
  }
  updateRule(rule) {
    return this.http.put(`${API}/nudges/rules/${rule.id}`, rule);
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275HttpNudgesApi_BaseFactory;
      return function HttpNudgesApi_Factory(t) {
        return (\u0275HttpNudgesApi_BaseFactory || (\u0275HttpNudgesApi_BaseFactory = \u0275\u0275getInheritedFactory(_HttpNudgesApi)))(t || _HttpNudgesApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HttpNudgesApi, factory: _HttpNudgesApi.\u0275fac });
  }
};
var HttpActionsApi = class _HttpActionsApi extends ActionsApi {
  constructor() {
    super(...arguments);
    this.http = inject(HttpClient);
  }
  list(status) {
    return this.http.get(`${API}/actions`, { params: status ? { status } : {} });
  }
  get(id) {
    return this.http.get(`${API}/actions/${id}`);
  }
  updateDraft(id, draft) {
    return this.http.patch(`${API}/actions/${id}/draft`, draft);
  }
  approve(id) {
    return this.http.post(`${API}/actions/${id}/approve`, {});
  }
  reject(id, reason) {
    return this.http.post(`${API}/actions/${id}/reject`, { reason });
  }
  request(kind, submissionId, origin) {
    return this.http.post(`${API}/actions`, { kind, submissionId, origin });
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275HttpActionsApi_BaseFactory;
      return function HttpActionsApi_Factory(t) {
        return (\u0275HttpActionsApi_BaseFactory || (\u0275HttpActionsApi_BaseFactory = \u0275\u0275getInheritedFactory(_HttpActionsApi)))(t || _HttpActionsApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HttpActionsApi, factory: _HttpActionsApi.\u0275fac });
  }
};
var HttpAgentApi = class _HttpAgentApi extends AgentApi {
  constructor() {
    super(...arguments);
    this.http = inject(HttpClient);
    this.auth = inject(AuthService);
  }
  conversations() {
    return this.http.get(`${API}/agent/conversations`);
  }
  conversation(id) {
    return this.http.get(`${API}/agent/conversations/${id}`);
  }
  create(context, title) {
    return this.http.post(`${API}/agent/conversations`, __spreadValues({ title }, context));
  }
  remove(id) {
    return this.http.delete(`${API}/agent/conversations/${id}`);
  }
  upload(file) {
    const form = new FormData();
    form.append("file", file, file.name);
    return this.http.post(`${API}/agent/attachments`, form);
  }
  send(conversationId, text, context) {
    return from(this.auth.getApiToken()).pipe(switchMap((t) => sseStream(`${API}/agent/conversations/${conversationId}/messages`, {
      method: "POST",
      body: { text, context },
      headers: t ? { Authorization: `Bearer ${t}` } : {}
    })));
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275HttpAgentApi_BaseFactory;
      return function HttpAgentApi_Factory(t) {
        return (\u0275HttpAgentApi_BaseFactory || (\u0275HttpAgentApi_BaseFactory = \u0275\u0275getInheritedFactory(_HttpAgentApi)))(t || _HttpAgentApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HttpAgentApi, factory: _HttpAgentApi.\u0275fac });
  }
};
var HttpTeamsApi = class _HttpTeamsApi extends TeamsApi {
  constructor() {
    super(...arguments);
    this.http = inject(HttpClient);
  }
  chats() {
    return this.http.get(`${API}/teams/chats`);
  }
  send(chatId, text) {
    return this.http.post(`${API}/teams/chats/${chatId}/messages`, { text });
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275HttpTeamsApi_BaseFactory;
      return function HttpTeamsApi_Factory(t) {
        return (\u0275HttpTeamsApi_BaseFactory || (\u0275HttpTeamsApi_BaseFactory = \u0275\u0275getInheritedFactory(_HttpTeamsApi)))(t || _HttpTeamsApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HttpTeamsApi, factory: _HttpTeamsApi.\u0275fac });
  }
};
var HttpDashboardApi = class _HttpDashboardApi extends DashboardApi {
  constructor() {
    super(...arguments);
    this.http = inject(HttpClient);
  }
  summary(range) {
    return this.http.get(`${API}/dashboard/summary`, { params: { range } });
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275HttpDashboardApi_BaseFactory;
      return function HttpDashboardApi_Factory(t) {
        return (\u0275HttpDashboardApi_BaseFactory || (\u0275HttpDashboardApi_BaseFactory = \u0275\u0275getInheritedFactory(_HttpDashboardApi)))(t || _HttpDashboardApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HttpDashboardApi, factory: _HttpDashboardApi.\u0275fac });
  }
};
var HttpSettingsApi = class _HttpSettingsApi extends SettingsApi {
  constructor() {
    super(...arguments);
    this.http = inject(HttpClient);
  }
  currentUser() {
    return this.http.get(`${API}/me`);
  }
  integrations() {
    return this.http.get(`${API}/integrations`);
  }
  connect(id) {
    return this.http.post(`${API}/integrations/${id}/connect`, {});
  }
  disconnect(id) {
    return this.http.post(`${API}/integrations/${id}/disconnect`, {});
  }
  guidelines() {
    return this.http.get(`${API}/appetite/guidelines`);
  }
  updateGuideline(g) {
    return this.http.put(`${API}/appetite/guidelines/${g.id}`, g);
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275HttpSettingsApi_BaseFactory;
      return function HttpSettingsApi_Factory(t) {
        return (\u0275HttpSettingsApi_BaseFactory || (\u0275HttpSettingsApi_BaseFactory = \u0275\u0275getInheritedFactory(_HttpSettingsApi)))(t || _HttpSettingsApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HttpSettingsApi, factory: _HttpSettingsApi.\u0275fac });
  }
};

// src/app/core/mock-data/people.data.ts
var CURRENT_USER = {
  id: "u_alex",
  name: "Alex Morgan",
  initials: "AM",
  email: "alex.morgan@northbridge-demo.com",
  title: "Senior Property Underwriter",
  authorityLimit: 75e6,
  lobs: ["Commercial Property", "General Liability", "Cyber", "Commercial Auto", "Umbrella"]
};
var UNDERWRITERS = [
  { id: "u_alex", name: "Alex Morgan", initials: "AM", email: CURRENT_USER.email, title: "Senior Property Underwriter" },
  { id: "u_priya", name: "Priya Shah", initials: "PS", email: "priya.shah@northbridge-demo.com", title: "Casualty Underwriter" },
  { id: "u_daniel", name: "Daniel Kim", initials: "DK", email: "daniel.kim@northbridge-demo.com", title: "Underwriting Manager" },
  { id: "u_maria", name: "Maria Lopez", initials: "ML", email: "maria.lopez@northbridge-demo.com", title: "Cyber Underwriter" }
];
var BROKERS = [
  { name: "Jordan Ellis", agency: "Marsh & Partners", email: "jordan.ellis@marshpartners-demo.com", phone: "(404) 555-0142", tier: "Platinum", hitRatio: 0.34 },
  { name: "Sam Whitaker", agency: "Hightower Risk Advisors", email: "sam.w@hightower-demo.com", phone: "(312) 555-0198", tier: "Gold", hitRatio: 0.27 },
  { name: "Taylor Brooks", agency: "Crestline Insurance Brokers", email: "tbrooks@crestline-demo.com", phone: "(214) 555-0110", tier: "Gold", hitRatio: 0.22 },
  { name: "Casey Nguyen", agency: "Pacific Coast Wholesale", email: "casey@pcwholesale-demo.com", phone: "(415) 555-0176", tier: "Silver", hitRatio: 0.18 },
  { name: "Riley Chen", agency: "Atlantic Specialty Brokerage", email: "riley.chen@atlanticsb-demo.com", phone: "(201) 555-0163", tier: "Platinum", hitRatio: 0.31 },
  { name: "Morgan Reyes", agency: "Gulf South Risk", email: "mreyes@gulfsouth-demo.com", phone: "(504) 555-0121", tier: "New", hitRatio: 0.08 }
];

// src/app/core/api/mock/draft-builder.ts
var usd = (n) => "$" + Math.round(n).toLocaleString("en-US");
var firstName = (n) => n.split(" ")[0];
function buildActionDraft(kind, s, origin) {
  const base = {
    id: uid("act"),
    kind,
    submissionId: s.id,
    submissionRef: s.reference,
    insuredName: s.insuredName,
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    createdBy: "Sense Agent",
    origin,
    status: "pending"
  };
  const premium = s.indicatedPremium ?? Math.round(s.targetPremium * 1.05);
  const openMissing = s.missingInfo.filter((m) => !m.resolved);
  const manager = UNDERWRITERS.find((u) => u.id === "u_daniel");
  switch (kind) {
    case "quote":
      return __spreadProps(__spreadValues({}, base), {
        title: `Quote \u2013 ${s.insuredName}`,
        confidence: 0.9,
        effect: `Creates a quote in the rating system and emails the quote letter to ${s.broker.name} (${s.broker.agency}).`,
        draft: {
          to: [s.broker.email],
          cc: [CURRENT_USER.email],
          subject: `Quote \u2013 ${s.insuredName} \u2013 ${s.lob}`,
          attachments: [`Quote_${s.insuredName.split(" ")[0]}_${s.reference.slice(-5)}.pdf`],
          fields: [
            { label: "Premium", value: usd(premium) },
            { label: "Target", value: usd(s.targetPremium) },
            { label: "Limit", value: s.requestedLimit },
            ...s.coverages[0] ? [{ label: "Deductible", value: s.coverages[0].deductible }] : [],
            { label: "Valid until", value: "30 days" }
          ],
          body: `Hi ${firstName(s.broker.name)},

Thank you for the opportunity to quote **${s.insuredName}**. We are pleased to offer the following terms:

- **Premium:** ${usd(premium)} (excl. taxes & fees)
- **Limit:** ${s.requestedLimit}
` + s.coverages.slice(0, 3).map((c) => `- **${c.name}:** ${c.limit} \xB7 ded. ${c.deductible}`).join("\n") + (openMissing.length ? `

**Subject to:**
${openMissing.map((m, i) => `${i + 1}. ${m.field}`).join("\n")}` : "") + `

The full quote letter is attached. Terms are valid for 30 days.

Kind regards,
${CURRENT_USER.name}
${CURRENT_USER.title}`
        },
        reasoning: [
          `Indicated premium ${usd(premium)} vs. broker target ${usd(s.targetPremium)} (${((premium - s.targetPremium) / s.targetPremium * 100).toFixed(1)}%)`,
          `Appetite: ${s.appetite.summary}`,
          openMissing.length ? `${openMissing.length} missing item(s) converted to pre-bind subjectivities` : "No outstanding information"
        ]
      });
    case "decline_letter": {
      const failed = s.appetite.rules.filter((r) => r.result === "fail");
      return __spreadProps(__spreadValues({}, base), {
        title: `Decline letter \u2013 ${s.insuredName}`,
        confidence: failed.length ? 0.95 : 0.7,
        effect: `Sets status to Declined and replies to ${s.broker.name} in the original Outlook thread.`,
        draft: {
          to: [s.broker.email],
          subject: `RE: Submission \u2013 ${s.insuredName}`,
          fields: [{ label: "Decline reason", value: failed[0]?.rule ?? "Underwriting judgement" }],
          body: `Hi ${firstName(s.broker.name)},

Thank you for submitting **${s.insuredName}** for our consideration.

After careful review we are unable to offer terms on this risk. ${failed.length ? "The submission falls outside our current underwriting guidelines (" + failed.map((f) => f.rule.toLowerCase()).join("; ") + ")." : "The risk profile does not fit our current portfolio objectives."}

We appreciate you thinking of us and look forward to reviewing other opportunities with you.

Best regards,
${CURRENT_USER.name}`
        },
        reasoning: failed.length ? failed.map((f) => `${f.rule}: ${f.detail} (${f.guidelineRef})`) : ["No hard-rule failures \u2014 decline based on underwriter judgement"]
      });
    }
    case "referral_note":
      return __spreadProps(__spreadValues({}, base), {
        title: `Referral note \u2013 ${s.insuredName}`,
        confidence: 0.88,
        effect: `Posts the referral to ${manager.name} (UW Manager) in Teams and sets status to Referred.`,
        draft: {
          to: [manager.email],
          subject: `Referral \u2013 ${s.insuredName} \u2013 ${s.reference}`,
          fields: [
            { label: "TIV / Exposure", value: usd(s.tiv) },
            { label: "Indicated premium", value: usd(premium) },
            { label: "Triage", value: `${s.triage.score} (${s.triage.band})` },
            { label: "Appetite", value: s.appetite.fit }
          ],
          body: `**Referral requested for ${s.insuredName}** (${s.lob}, ${s.state})

**Why referral:** ${s.appetite.rules.filter((r) => r.result !== "pass").map((r) => r.detail).join("; ") || "Underwriter discretion"}

**Risk summary:** ${s.riskSummary.headline}.

**Strengths**
${s.riskSummary.strengths.map((x) => `- ${x}`).join("\n")}

**Concerns**
${s.riskSummary.concerns.map((x) => `- ${x}`).join("\n")}

**Recommendation:** approve at ${usd(premium)} with conditions above.

\u2014 ${CURRENT_USER.name}`
        },
        reasoning: ["Authority Matrix / soft-rule warnings require manager sign-off", "Summarised strengths & concerns for a fast decision"]
      });
    case "info_request":
      return __spreadProps(__spreadValues({}, base), {
        title: `Info request \u2013 ${s.insuredName}`,
        confidence: 0.93,
        effect: `Emails ${s.broker.name} requesting ${openMissing.length} item(s) and sets status to Awaiting Info.`,
        draft: {
          to: [s.broker.email],
          subject: `${s.insuredName} \u2013 additional information needed`,
          body: `Hi ${firstName(s.broker.name)},

Thanks for sending **${s.insuredName}**. To complete our review, could you please provide:

` + (openMissing.length ? openMissing.map((m, i) => `${i + 1}. **${m.field}** \u2014 ${m.reason}`).join("\n") : "1. Updated statement of values") + `

Once received we can turn around terms within 24 hours.

Thanks,
${firstName(CURRENT_USER.name)}`
        },
        reasoning: openMissing.map((m) => `${m.importance === "required" ? "Required" : "Recommended"}: ${m.field}`)
      });
    case "broker_email":
    case "status_update":
    default:
      return __spreadProps(__spreadValues({}, base), {
        title: `Broker follow-up \u2013 ${s.insuredName}`,
        confidence: 0.9,
        effect: `Sends a follow-up email to ${s.broker.name} in the existing Outlook thread.`,
        draft: {
          to: [s.broker.email],
          subject: `RE: ${s.insuredName}`,
          body: `Hi ${firstName(s.broker.name)},

Quick check-in on **${s.insuredName}**. ` + (s.status === "quoted" ? "Our quote is still open. Is there anything we can adjust to help you bind?" : openMissing.length ? `We are still waiting on: ${openMissing.map((m) => m.field).join(", ")}.` : "Please let us know if you need anything further from us.") + `

Thanks,
${firstName(CURRENT_USER.name)}`
        },
        reasoning: ["Follow-up cadence rule: 72h without broker response"]
      });
  }
}

// src/app/core/mock-data/actions.data.ts
var AGENT_ACTIONS = [
  {
    id: "act_quote_harborview",
    kind: "quote",
    title: "Quote \u2013 Harborview Cold Storage",
    submissionId: "sub_harborview",
    submissionRef: "SUB-2026-10482",
    insuredName: "Harborview Cold Storage LLC",
    createdAt: minutesAgo(40),
    createdBy: "Sense Agent",
    origin: "teams",
    status: "pending",
    confidence: 0.91,
    effect: "Creates quote QT-10482-01 in the rating system and emails the quote letter to Jordan Ellis (Marsh & Partners).",
    draft: {
      to: ["jordan.ellis@marshpartners-demo.com"],
      cc: ["alex.morgan@northbridge-demo.com"],
      subject: "Quote \u2013 Harborview Cold Storage LLC \u2013 Commercial Property",
      attachments: ["Quote_Harborview_QT-10482-01.pdf"],
      fields: [
        { label: "Premium", value: "$228,500" },
        { label: "TIV", value: "$48,200,000" },
        { label: "AOP Deductible", value: "$25,000" },
        { label: "Named Storm Ded.", value: "3% per location" },
        { label: "Flood", value: "$10M agg / $100K ded" },
        { label: "Valid until", value: "30 days" }
      ],
      body: "Hi Jordan,\n\nThank you for the opportunity to quote **Harborview Cold Storage LLC**. We are pleased to offer the following terms:\n\n- **Premium:** $228,500 (excl. taxes & fees)\n- **Limit:** $48.2M blanket building, contents & BI (12 months ALS)\n- **Deductibles:** $25,000 AOP \xB7 3% named storm per location \xB7 $100,000 flood\n- **Spoilage:** $2.5M sub-limit (ammonia contamination included)\n\n**Subject to:**\n1. Roof age confirmation for Locations 3 & 5 prior to binding\n2. Signed SOV\n\nThe full quote letter is attached. Terms are valid for 30 days.\n\nKind regards,\nAlex Morgan\nSenior Property Underwriter"
    },
    reasoning: [
      "Technical premium $228.5K vs. broker target $214K (+6.8%) \u2014 within the 10% negotiation band",
      "Applied 3% named-storm deductible per CAT-UG \xA71.2 for 34% coastal TIV",
      "Missing roof ages converted into a pre-bind subjectivity rather than blocking the quote"
    ]
  },
  {
    id: "act_decline_bayou",
    kind: "decline_letter",
    title: "Decline letter \u2013 Bayou Petrochem",
    submissionId: "sub_bayou",
    submissionRef: "SUB-2026-10479",
    insuredName: "Bayou Petrochem Services Inc.",
    createdAt: hoursAgo(1.2),
    createdBy: "Sense Agent",
    origin: "outlook",
    status: "pending",
    confidence: 0.96,
    effect: "Sets submission status to Declined (reason: Class \u2013 prohibited) and replies to Morgan Reyes in the original Outlook thread.",
    draft: {
      to: ["mreyes@gulfsouth-demo.com"],
      subject: "RE: Submission \u2013 Bayou Petrochem Services \u2013 $112M TIV",
      fields: [{ label: "Decline reason", value: "Class outside appetite" }, { label: "Secondary", value: "Tier 1 wind accumulation" }],
      body: "Hi Morgan,\n\nThank you for submitting **Bayou Petrochem Services Inc.** for our consideration.\n\nAfter careful review we are unable to offer terms on this risk. Petrochemical processing operations fall outside our current property underwriting appetite, and the location's coastal wind exposure exceeds our accumulation guidelines for the Gulf region.\n\nWe appreciate you thinking of us and look forward to reviewing other opportunities \u2014 we are actively growing in **cold storage, food processing and light manufacturing** in the Southeast.\n\nBest regards,\nAlex Morgan"
    },
    reasoning: ["Prohibited class (PROP-UG \xA72.4) \u2014 hard rule failure", "100% TIV in Tier 1 wind", "Kept tone constructive for a new broker relationship and pointed to target classes"]
  },
  {
    id: "act_referral_coastal",
    kind: "referral_note",
    title: "Referral note \u2013 Coastal Breeze Hospitality",
    submissionId: "sub_coastal",
    submissionRef: "SUB-2026-10471",
    insuredName: "Coastal Breeze Hospitality Group",
    createdAt: hoursAgo(26),
    createdBy: "Sense Agent",
    origin: "web",
    status: "sent",
    confidence: 0.88,
    decidedAt: hoursAgo(25.5),
    decidedBy: "Alex Morgan",
    effect: "Posts referral to Daniel Kim (UW Manager) in Teams and sets status to Referred.",
    draft: {
      to: ["daniel.kim@northbridge-demo.com"],
      subject: "Referral \u2013 Coastal Breeze Hospitality \u2013 $94M TIV",
      body: "**Referral requested:** TIV $94M exceeds my $75M authority.\n\n- Indicated premium $742K (target $690K)\n- 61% TIV within 1 mi of coast \u2014 propose 5% named-storm deductible on beachfront locations\n- Post-2002 construction, impact glazing\n\nRecommend: **approve** with wind deductible and $25M named-storm sub-limit."
    },
    reasoning: ["Authority Matrix requires manager approval above $75M", "Included mitigation proposal to speed decision"]
  },
  {
    id: "act_info_meridian",
    kind: "info_request",
    title: "Info request \u2013 Meridian Tech Campus",
    submissionId: "sub_meridian",
    submissionRef: "SUB-2026-10477",
    insuredName: "Meridian Tech Campus LP",
    createdAt: hoursAgo(2.5),
    createdBy: "Sense Agent",
    origin: "web",
    status: "pending",
    confidence: 0.93,
    effect: "Emails Casey Nguyen requesting the seismic PML study and sets status to Awaiting Info.",
    draft: {
      to: ["casey@pcwholesale-demo.com"],
      subject: "Meridian Tech Campus \u2013 additional information needed",
      body: "Hi Casey,\n\nThanks for sending Meridian Tech Campus. To complete our review of the $25M xs $25M layer, could you please provide:\n\n1. **Seismic PML study** (SEL/SUL) for all three buildings\n2. Confirmation of any seismic retrofits since 2010\n\nOnce received we can turn around an indication within 24 hours.\n\nThanks,\nAlex"
    },
    reasoning: ["CAT-UG \xA72.1 requires a PML study for EQ zone 1", "Bay Area EQ PML at 92% of budget \u2014 need accurate SEL"]
  },
  {
    id: "act_follow_ironclad",
    kind: "broker_email",
    title: "Broker follow-up \u2013 Ironclad Construction",
    submissionId: "sub_ironclad",
    submissionRef: "SUB-2026-10469",
    insuredName: "Ironclad Construction Co.",
    createdAt: hoursAgo(3),
    createdBy: "Sense Agent",
    origin: "teams",
    status: "pending",
    confidence: 0.9,
    effect: "Sends a follow-up email to Casey Nguyen in the existing Outlook thread.",
    draft: {
      to: ["casey@pcwholesale-demo.com"],
      subject: "RE: Ironclad Construction \u2013 outstanding items",
      body: "Hi Casey,\n\nFollowing up on our request from Monday for Ironclad Construction. We still need:\n\n- Residential work % (last 3 years and projected)\n- A sample subcontractor agreement showing AI & hold-harmless wording\n\nThe effective date is in 33 days \u2014 if we can get these by Friday we'll have terms to you early next week.\n\nThanks,\nAlex"
    },
    reasoning: ["Info outstanding 70h \u2014 SLA at risk", "Both items are hard requirements in GL-UG"]
  },
  {
    id: "act_quote_granite",
    kind: "quote",
    title: "Renewal quote \u2013 Granite Peak Manufacturing",
    submissionId: "sub_granite",
    submissionRef: "SUB-2026-10431",
    insuredName: "Granite Peak Manufacturing",
    createdAt: hoursAgo(100),
    createdBy: "Sense Agent",
    origin: "web",
    status: "sent",
    confidence: 0.94,
    decidedAt: hoursAgo(99),
    decidedBy: "Alex Morgan",
    effect: "Quote QT-10431-01 issued and emailed to broker.",
    draft: { to: ["sam.w@hightower-demo.com"], subject: "Renewal Quote \u2013 Granite Peak Manufacturing", body: "Renewal terms attached at **$146,800** (+8% vs. expiring, exposure +6%)." },
    reasoning: ["Rate change +1.9% net of exposure"]
  },
  {
    id: "act_decline_pinecrest_rej",
    kind: "broker_email",
    title: "Counter-offer \u2013 Pinecrest Charter Schools",
    submissionId: "sub_pinecrest",
    submissionRef: "SUB-2026-10415",
    insuredName: "Pinecrest Charter Schools",
    createdAt: hoursAgo(180),
    createdBy: "Sense Agent",
    origin: "outlook",
    status: "rejected",
    confidence: 0.62,
    decidedAt: hoursAgo(179),
    decidedBy: "Alex Morgan",
    effect: "Would have offered terms with A&M exclusion.",
    draft: { to: ["tbrooks@crestline-demo.com"], subject: "Pinecrest \u2013 terms with A&M exclusion", body: "Offer with abuse & molestation exclusion." },
    reasoning: ["Low confidence \u2014 class is excluded"]
  }
];

// src/app/core/mock-data/mailbox.data.ts
var SIG = (name, agency, phone) => `

Best regards,
${name}
${agency}
${phone}`;
var MAIL_MESSAGES = [
  {
    id: "msg_silverline",
    conversationId: "conv_silverline",
    from: { name: "Riley Chen", address: "riley.chen@atlanticsb-demo.com" },
    to: ["submissions@northbridge-demo.com"],
    subject: "New Submission \u2013 Silverline Marine Terminals \u2013 Property eff. 12/26",
    preview: "Please find attached the submission for Silverline Marine Terminals, a port terminal operator in Newark\u2026",
    body: "Hi team,\n\nPlease find attached the submission for Silverline Marine Terminals, a port terminal and warehouse operator at Port Newark, NJ. They are looking for a blanket property program with a TIV of approx. $61.5M across 4 locations.\n\nTarget premium is $248,000. Incumbent is non-renewing due to a portfolio exit from marine terminals. Clean loss history \u2014 loss runs attached.\n\nWe need terms by end of next week if possible." + SIG("Riley Chen", "Atlantic Specialty Brokerage", "(201) 555-0163"),
    receivedAt: minutesAgo(14),
    isRead: false,
    hasAttachments: true,
    importance: "high",
    categories: [],
    attachments: [
      { id: "a1", name: "Silverline_ACORD125_140.pdf", contentType: "application/pdf", sizeKb: 812 },
      { id: "a2", name: "Silverline_SOV_2026.xlsx", contentType: "application/vnd.ms-excel", sizeKb: 146 },
      { id: "a3", name: "Silverline_LossRuns_5yr.pdf", contentType: "application/pdf", sizeKb: 1290 }
    ],
    pipeline: { state: "queued" }
  },
  {
    id: "msg_cascade",
    conversationId: "conv_cascade",
    from: { name: "Casey Nguyen", address: "casey@pcwholesale-demo.com" },
    to: ["submissions@northbridge-demo.com"],
    subject: "Cascade Brewing Co. \u2013 property submission",
    preview: "Attached is a new property submission for Cascade Brewing \u2014 2 locations in Portland, OR\u2026",
    body: "Hello,\n\nAttached is a new property submission for Cascade Brewing Co. \u2014 production brewery and taproom, 2 locations in Portland, OR. TIV $14.8M. Target $61K.\n\nLet me know if you need anything else." + SIG("Casey Nguyen", "Pacific Coast Wholesale", "(415) 555-0176"),
    receivedAt: minutesAgo(38),
    isRead: false,
    hasAttachments: true,
    importance: "normal",
    categories: [],
    attachments: [
      { id: "a1", name: "Cascade_ACORD.pdf", contentType: "application/pdf", sizeKb: 640 },
      { id: "a2", name: "Cascade_SOV.xlsx", contentType: "application/vnd.ms-excel", sizeKb: 72 }
    ],
    pipeline: { state: "queued" }
  },
  {
    id: "msg_brightline",
    conversationId: "conv_brightline",
    from: { name: "Taylor Brooks", address: "tbrooks@crestline-demo.com" },
    to: ["submissions@northbridge-demo.com"],
    subject: "Cyber Submission: Brightline Dental Partners ($5M)",
    preview: "Looking for $5M cyber limits for Brightline Dental Partners, a 24-office dental group in Texas\u2026",
    body: "Hi,\n\nLooking for $5M cyber limits for Brightline Dental Partners, a 24-office dental group in Texas. Supplemental application and financials attached. They have MFA, EDR (CrowdStrike) and immutable backups.\n\nTarget premium around $58K." + SIG("Taylor Brooks", "Crestline Insurance Brokers", "(214) 555-0110"),
    receivedAt: hoursAgo(2),
    isRead: true,
    hasAttachments: true,
    importance: "normal",
    categories: ["Sense: Processed"],
    attachments: [
      { id: "a1", name: "Brightline_CyberApp.pdf", contentType: "application/pdf", sizeKb: 420, detectedType: "Supplemental App" },
      { id: "a2", name: "Brightline_Financials.pdf", contentType: "application/pdf", sizeKb: 980, detectedType: "Financials" }
    ],
    pipeline: { state: "completed", submissionId: "sub_brightline", classification: "New Business", confidence: 0.97 }
  },
  {
    id: "msg_harborview",
    conversationId: "conv_harborview",
    from: { name: "Jordan Ellis", address: "jordan.ellis@marshpartners-demo.com" },
    to: ["submissions@northbridge-demo.com"],
    subject: "Harborview Cold Storage \u2013 Property Submission \u2013 Target $214K",
    preview: "Sharing a great cold storage risk in Savannah \u2014 6 locations, $48.2M TIV, clean losses\u2026",
    body: "Team,\n\nSharing a great cold storage risk in Savannah \u2014 6 locations, $48.2M TIV, clean losses. Insured has a robust ammonia PSM program and backup generators at every site.\n\nTarget premium $214K. Effective in 3 weeks." + SIG("Jordan Ellis", "Marsh & Partners", "(404) 555-0142"),
    receivedAt: hoursAgo(5),
    isRead: true,
    hasAttachments: true,
    importance: "high",
    categories: ["Sense: Processed"],
    attachments: [
      { id: "a1", name: "Harborview_ACORD125.pdf", contentType: "application/pdf", sizeKb: 760, detectedType: "ACORD 125" },
      { id: "a2", name: "Harborview_SOV_2026.xlsx", contentType: "application/vnd.ms-excel", sizeKb: 210, detectedType: "SOV" },
      { id: "a3", name: "Harborview_LossRuns_5yr.pdf", contentType: "application/pdf", sizeKb: 1440, detectedType: "Loss Run" }
    ],
    pipeline: { state: "completed", submissionId: "sub_harborview", classification: "New Business", confidence: 0.99 }
  },
  {
    id: "msg_lakeshore_fu",
    conversationId: "conv_lakeshore",
    from: { name: "Sam Whitaker", address: "sam.w@hightower-demo.com" },
    to: ["alex.morgan@northbridge-demo.com"],
    subject: "RE: Lakeshore Logistics \u2013 info request",
    preview: "Thanks for the quick turnaround. MVRs are being pulled \u2014 expect them by Thursday. VIN schedule attached\u2026",
    body: "Thanks for the quick turnaround. MVRs are being pulled \u2014 expect them by Thursday. Vehicle schedule with VINs attached.\n\nCan you share an indication in the meantime?" + SIG("Sam Whitaker", "Hightower Risk Advisors", "(312) 555-0198"),
    receivedAt: hoursAgo(3),
    isRead: false,
    hasAttachments: true,
    importance: "normal",
    categories: ["Sense: Follow-up"],
    attachments: [{ id: "a1", name: "Lakeshore_VehicleSchedule.xlsx", contentType: "application/vnd.ms-excel", sizeKb: 88, detectedType: "Vehicle Schedule" }],
    pipeline: { state: "completed", submissionId: "sub_lakeshore", classification: "Broker Follow-up", confidence: 0.94 }
  },
  {
    id: "msg_bayou",
    conversationId: "conv_bayou",
    from: { name: "Morgan Reyes", address: "mreyes@gulfsouth-demo.com" },
    to: ["submissions@northbridge-demo.com"],
    subject: "Submission \u2013 Bayou Petrochem Services \u2013 $112M TIV",
    preview: "Please consider the attached submission for Bayou Petrochem Services in Lake Charles, LA\u2026",
    body: "Please consider the attached submission for Bayou Petrochem Services in Lake Charles, LA. $112M TIV across 4 processing units. Prior carrier non-renewed after the 2023 hurricane loss." + SIG("Morgan Reyes", "Gulf South Risk", "(504) 555-0121"),
    receivedAt: hoursAgo(9),
    isRead: true,
    hasAttachments: true,
    importance: "normal",
    categories: ["Sense: Processed"],
    attachments: [
      { id: "a1", name: "Bayou_ACORD.pdf", contentType: "application/pdf", sizeKb: 990, detectedType: "ACORD 140" },
      { id: "a2", name: "Bayou_SOV.xlsx", contentType: "application/vnd.ms-excel", sizeKb: 190, detectedType: "SOV" }
    ],
    pipeline: { state: "completed", submissionId: "sub_bayou", classification: "New Business", confidence: 0.98 }
  },
  {
    id: "msg_meridian",
    conversationId: "conv_meridian",
    from: { name: "Casey Nguyen", address: "casey@pcwholesale-demo.com" },
    to: ["submissions@northbridge-demo.com"],
    subject: "Meridian Tech Campus \u2013 $25M xs $25M property",
    preview: "Looking for excess participation on Meridian Tech Campus in San Jose\u2026",
    body: "Looking for excess participation on Meridian Tech Campus in San Jose. $25M xs $25M, EQ included." + SIG("Casey Nguyen", "Pacific Coast Wholesale", "(415) 555-0176"),
    receivedAt: hoursAgo(20),
    isRead: true,
    hasAttachments: true,
    importance: "normal",
    categories: ["Sense: Processed"],
    attachments: [{ id: "a1", name: "Meridian_Submission.pdf", contentType: "application/pdf", sizeKb: 1820, detectedType: "ACORD 140" }],
    pipeline: { state: "completed", submissionId: "sub_meridian", classification: "New Business", confidence: 0.96 }
  },
  {
    id: "msg_coastal",
    conversationId: "conv_coastal",
    from: { name: "Taylor Brooks", address: "tbrooks@crestline-demo.com" },
    to: ["submissions@northbridge-demo.com"],
    subject: "Coastal Breeze Hospitality \u2013 Property \u2013 5 hotels",
    preview: "Five-hotel schedule on the Grand Strand, $94M TIV\u2026",
    body: "Five-hotel schedule on the Grand Strand, $94M TIV. Post-2002 construction with impact glass throughout." + SIG("Taylor Brooks", "Crestline Insurance Brokers", "(214) 555-0110"),
    receivedAt: hoursAgo(30),
    isRead: true,
    hasAttachments: true,
    importance: "normal",
    categories: ["Sense: Processed"],
    attachments: [{ id: "a1", name: "CoastalBreeze_SOV.xlsx", contentType: "application/vnd.ms-excel", sizeKb: 160, detectedType: "SOV" }],
    pipeline: { state: "completed", submissionId: "sub_coastal", classification: "New Business", confidence: 0.97 }
  },
  {
    id: "msg_northwind",
    conversationId: "conv_northwind",
    from: { name: "Riley Chen", address: "riley.chen@atlanticsb-demo.com" },
    to: ["submissions@northbridge-demo.com"],
    subject: "Renewal \u2013 Northwind Pharma Distribution \u2013 exp. soon",
    preview: "Renewal submission attached. Updated SOV (+3.1% TIV). No losses this term\u2026",
    body: "Renewal submission attached. Updated SOV (+3.1% TIV). No losses this term. Please send renewal terms ASAP." + SIG("Riley Chen", "Atlantic Specialty Brokerage", "(201) 555-0163"),
    receivedAt: hoursAgo(52),
    isRead: true,
    hasAttachments: true,
    importance: "high",
    categories: ["Sense: Processed"],
    attachments: [{ id: "a1", name: "Northwind_SOV_Renewal.xlsx", contentType: "application/vnd.ms-excel", sizeKb: 98, detectedType: "SOV" }],
    pipeline: { state: "completed", submissionId: "sub_northwind", classification: "Renewal", confidence: 0.99 }
  },
  {
    id: "msg_newsletter",
    conversationId: "conv_news",
    from: { name: "Insurance Journal", address: "newsletter@ij-demo.com" },
    to: ["submissions@northbridge-demo.com"],
    subject: "This week in E&S: property rates soften in Q4",
    preview: "Property rates continued to moderate in Q4 as capacity returned to the market\u2026",
    body: "Property rates continued to moderate in Q4 as capacity returned to the market\u2026",
    receivedAt: hoursAgo(11),
    isRead: true,
    hasAttachments: false,
    importance: "low",
    categories: [],
    attachments: [],
    pipeline: { state: "not_submission", classification: "Other", confidence: 0.99 }
  },
  {
    id: "msg_lakeshore",
    conversationId: "conv_lakeshore",
    from: { name: "Sam Whitaker", address: "sam.w@hightower-demo.com" },
    to: ["submissions@northbridge-demo.com"],
    subject: "Lakeshore Logistics Group \u2013 Auto \u2013 85 units",
    preview: "New auto submission for Lakeshore Logistics \u2014 85 power units, dry van\u2026",
    body: "New auto submission for Lakeshore Logistics \u2014 85 power units, dry van, Joliet IL. Target $410K." + SIG("Sam Whitaker", "Hightower Risk Advisors", "(312) 555-0198"),
    receivedAt: hoursAgo(28),
    isRead: true,
    hasAttachments: true,
    importance: "normal",
    categories: ["Sense: Processed"],
    attachments: [{ id: "a1", name: "Lakeshore_AutoApp.pdf", contentType: "application/pdf", sizeKb: 540, detectedType: "Supplemental App" }],
    pipeline: { state: "completed", submissionId: "sub_lakeshore", classification: "New Business", confidence: 0.95 }
  }
];

// src/app/core/mock-data/nudges.data.ts
var NUDGES = [
  {
    id: "n1",
    type: "sla_breach",
    severity: "critical",
    at: minutesAgo(12),
    read: false,
    title: "SLA breached \u2013 Northwind Pharma renewal",
    body: "Renewal quote was due 4 hours ago. Sense has a renewal quote ready at +4.6% rate for your approval.",
    submissionId: "sub_northwind",
    submissionRef: "SUB-2026-10466",
    deliveredVia: ["teams", "web"],
    suggestedAction: { label: "Prepare renewal quote", kind: "quote" }
  },
  {
    id: "n2",
    type: "new_submission",
    severity: "info",
    at: minutesAgo(14),
    read: false,
    title: "New submission in Outlook \u2013 Silverline Marine Terminals",
    body: "Riley Chen (Platinum) sent a $61.5M property submission. Let Sense process it to extract the details and triage it.",
    deliveredVia: ["teams", "outlook", "web"],
    suggestedAction: { label: "Open inbox", kind: "open" }
  },
  {
    id: "n3",
    type: "pending_referral",
    severity: "warning",
    at: hoursAgo(2),
    read: false,
    title: "Referral pending 26h \u2013 Coastal Breeze Hospitality",
    body: "Daniel Kim has not responded to your referral ($94M TIV). Effective date is in 18 days.",
    submissionId: "sub_coastal",
    submissionRef: "SUB-2026-10471",
    deliveredVia: ["teams"],
    suggestedAction: { label: "Nudge Daniel in Teams", kind: "status_update" }
  },
  {
    id: "n4",
    type: "broker_follow_up",
    severity: "warning",
    at: hoursAgo(3),
    read: false,
    title: "Broker replied \u2013 Lakeshore Logistics",
    body: "Sam Whitaker sent the VIN schedule; MVRs expected Thursday. Broker is asking for an indication.",
    submissionId: "sub_lakeshore",
    submissionRef: "SUB-2026-10474",
    deliveredVia: ["outlook", "teams"],
    suggestedAction: { label: "Draft indication email", kind: "broker_email" }
  },
  {
    id: "n5",
    type: "sla_risk",
    severity: "warning",
    at: hoursAgo(1),
    read: false,
    title: "SLA at risk \u2013 Harborview Cold Storage (7h left)",
    body: "Hot submission (score 88). Quote is ready to prepare \u2014 2 missing items can be conditions.",
    submissionId: "sub_harborview",
    submissionRef: "SUB-2026-10482",
    deliveredVia: ["teams", "web"],
    suggestedAction: { label: "Prepare quote", kind: "quote" }
  },
  {
    id: "n6",
    type: "renewal_reminder",
    severity: "info",
    at: hoursAgo(6),
    read: true,
    title: "Renewal in 30 days \u2013 Evergreen Organic Foods",
    body: "Expiring premium $99.5K. No exposure changes reported yet. Request updated SOV?",
    submissionId: "sub_evergreen",
    submissionRef: "SUB-2026-10402",
    deliveredVia: ["outlook"],
    suggestedAction: { label: "Request renewal SOV", kind: "info_request" }
  },
  {
    id: "n7",
    type: "status_change",
    severity: "success",
    at: hoursAgo(8),
    read: true,
    title: "Bound \u2013 Evergreen Organic Foods",
    body: "Broker accepted the quote. Policy issued in policy admin.",
    submissionId: "sub_evergreen",
    submissionRef: "SUB-2026-10402",
    deliveredVia: ["teams", "web"]
  },
  {
    id: "n8",
    type: "broker_follow_up",
    severity: "info",
    at: hoursAgo(20),
    read: true,
    title: "Follow up due \u2013 Atlas Fitness quote",
    body: "Quote sent 3 days ago with no broker response. Sense can draft a check-in email.",
    submissionId: "sub_atlas",
    submissionRef: "SUB-2026-10452",
    deliveredVia: ["outlook"],
    suggestedAction: { label: "Draft follow-up", kind: "broker_email" }
  },
  {
    id: "n9",
    type: "approval_needed",
    severity: "warning",
    at: hoursAgo(1.5),
    read: false,
    title: "4 agent drafts waiting for your approval",
    body: "Quote, referral note, decline letter and info request are ready to review.",
    deliveredVia: ["teams", "web"],
    suggestedAction: { label: "Review approvals", kind: "open" }
  }
];
var LIVE_NUDGE_POOL = [
  {
    type: "status_change",
    severity: "success",
    title: "Broker accepted \u2013 Granite Peak Manufacturing",
    body: "Sam Whitaker requested to bind the renewal at $146.8K. Review bind conditions.",
    submissionId: "sub_granite",
    submissionRef: "SUB-2026-10431",
    deliveredVia: ["teams", "outlook", "web"]
  },
  {
    type: "sla_risk",
    severity: "warning",
    title: "SLA at risk \u2013 Ironclad Construction",
    body: "Info request outstanding for 70h. Broker follow-up recommended.",
    submissionId: "sub_ironclad",
    submissionRef: "SUB-2026-10469",
    deliveredVia: ["teams", "web"],
    suggestedAction: { label: "Draft follow-up", kind: "broker_email" }
  },
  {
    type: "pending_referral",
    severity: "info",
    title: "Daniel Kim commented on Coastal Breeze referral",
    body: '"OK to proceed at $742K with 5% named-storm deductible on beachfront locations."',
    submissionId: "sub_coastal",
    submissionRef: "SUB-2026-10471",
    deliveredVia: ["teams", "web"]
  },
  {
    type: "renewal_reminder",
    severity: "info",
    title: "Renewal in 45 days \u2013 Granite Peak Manufacturing",
    body: "Sense pre-filled the renewal with last year's terms and +6% exposure change.",
    submissionId: "sub_granite",
    submissionRef: "SUB-2026-10431",
    deliveredVia: ["outlook", "web"]
  }
];
var NUDGE_RULES = [
  { id: "r1", type: "sla_breach", name: "SLA breached", description: "Submission passed its SLA without a decision", enabled: true, channels: ["teams", "web"], threshold: "0h" },
  { id: "r2", type: "sla_risk", name: "SLA at risk", description: "Hot submissions approaching SLA", enabled: true, channels: ["teams", "web"], threshold: "8h before due" },
  { id: "r3", type: "pending_referral", name: "Pending referrals", description: "Referral awaiting manager decision", enabled: true, channels: ["teams"], threshold: "24h" },
  { id: "r4", type: "broker_follow_up", name: "Broker follow-ups", description: "Broker replied, or quote has had no response", enabled: true, channels: ["outlook", "teams"], threshold: "72h after quote" },
  { id: "r5", type: "renewal_reminder", name: "Renewal reminders", description: "Upcoming renewals without submission", enabled: true, channels: ["outlook", "web"], threshold: "90 / 60 / 30 days" },
  { id: "r6", type: "status_change", name: "Status changes", description: "Bound, declined, broker accepted, etc.", enabled: true, channels: ["teams", "web"] },
  { id: "r7", type: "new_submission", name: "New hot submissions", description: "Triage score \u2265 75 routed to you", enabled: true, channels: ["teams", "outlook", "web"], threshold: "score \u2265 75" },
  { id: "r8", type: "approval_needed", name: "Approvals waiting", description: "Agent drafts ready for one-click approval", enabled: true, channels: ["teams", "web"] }
];

// src/app/core/mock-data/settings.data.ts
var INTEGRATIONS = [
  {
    id: "outlook",
    name: "Microsoft Outlook",
    description: "Picks up submissions from your shared mailbox and sends broker emails",
    connected: true,
    account: "submissions@northbridge-demo.com",
    lastSyncAt: minutesAgo(1),
    health: "healthy",
    scopes: ["Mail.Read", "Mail.ReadWrite", "Mail.Send"]
  },
  {
    id: "teams",
    name: "Microsoft Teams",
    description: "Teams chats, nudges and one-click approvals inside Sense",
    connected: true,
    account: "Northbridge Underwriting",
    lastSyncAt: minutesAgo(2),
    health: "healthy",
    scopes: ["Chat.ReadWrite", "ChannelMessage.Send", "TeamsActivity.Send"]
  },
  {
    id: "policy_admin",
    name: "Policy Administration",
    description: "Push bound policies and pull renewals (Guidewire, Duck Creek\u2026)",
    connected: false,
    health: "disconnected"
  },
  {
    id: "rater",
    name: "Rating Engine",
    description: "Price quotes against your filed rating algorithms",
    connected: true,
    account: "Northbridge Rater",
    lastSyncAt: minutesAgo(9),
    health: "healthy"
  },
  {
    id: "cat_model",
    name: "CAT Modelling",
    description: "AAL / PML from Verisk, Moody\u2019s RMS or KatRisk",
    connected: true,
    account: "Verisk Touchstone",
    lastSyncAt: minutesAgo(30),
    health: "degraded"
  },
  {
    id: "data_enrichment",
    name: "Data Enrichment",
    description: "Company details, location hazards & web research",
    connected: true,
    account: "3 providers",
    lastSyncAt: minutesAgo(4),
    health: "healthy"
  }
];
var APPETITE_GUIDELINES = [
  { id: "g1", lob: "Commercial Property", rule: "Prohibited classes: petrochemical, fireworks, cannabis cultivation", type: "hard", enabled: true },
  { id: "g2", lob: "Commercial Property", rule: "TIV above personal authority requires referral", type: "hard", enabled: true },
  { id: "g3", lob: "Commercial Property", rule: "Coastal (\u2264 5 mi) TIV concentration < 40% of schedule", type: "soft", enabled: true },
  { id: "g4", lob: "Commercial Property", rule: "Sprinklered \u2265 75% of TIV", type: "soft", enabled: true },
  { id: "g5", lob: "Commercial Property", rule: "5-year loss ratio < 45%", type: "soft", enabled: true },
  { id: "g6", lob: "General Liability", rule: "Residential construction < 15% of receipts", type: "hard", enabled: true },
  { id: "g7", lob: "Commercial Auto", rule: "Fleet \u2264 150 power units; long-haul \u2264 40%", type: "hard", enabled: true },
  { id: "g8", lob: "Cyber", rule: "MFA on email & remote access is mandatory", type: "hard", enabled: true },
  { id: "g9", lob: "Umbrella", rule: "K-12 education excluded", type: "hard", enabled: true }
];

// src/app/core/mock-data/submission.factory.ts
var STREETS = ["Industrial Pkwy", "Commerce Dr", "Harbor Rd", "Market St", "Enterprise Blvd", "Riverside Ave", "Logistics Way", "Oak Ridge Rd"];
var CONSTRUCTIONS = ["Joisted Masonry", "Non-Combustible", "Masonry Non-Combustible", "Fire Resistive", "Frame"];
var DOCS_BY_LOB = {
  "Commercial Property": ["Broker Email", "ACORD 125", "ACORD 140", "SOV", "Loss Run"],
  "General Liability": ["Broker Email", "ACORD 125", "ACORD 126", "Loss Run", "Supplemental App"],
  "Workers Compensation": ["Broker Email", "ACORD 125", "Loss Run", "Financials"],
  "Commercial Auto": ["Broker Email", "ACORD 125", "Supplemental App", "Loss Run"],
  Cyber: ["Broker Email", "Supplemental App", "Financials", "Loss Run"],
  "Inland Marine": ["Broker Email", "ACORD 125", "SOV", "Loss Run"],
  Umbrella: ["Broker Email", "ACORD 125", "Prior Quote", "Loss Run"]
};
var COVERAGES_BY_LOB = {
  "Commercial Property": [
    { name: "Building & Contents", limit: "Blanket per SOV", deductible: "$25,000 AOP" },
    { name: "Business Income", limit: "12 months ALS", deductible: "72 hours" },
    { name: "Named Windstorm", limit: "Full limits", deductible: "3% TIV per location" },
    { name: "Flood", limit: "$10,000,000 annual agg", deductible: "$100,000" },
    { name: "Earth Movement", limit: "$10,000,000 annual agg", deductible: "5% min $100,000" }
  ],
  "General Liability": [
    { name: "Each Occurrence", limit: "$1,000,000", deductible: "$10,000 SIR" },
    { name: "General Aggregate", limit: "$2,000,000", deductible: "\u2014" },
    { name: "Products / Completed Ops", limit: "$2,000,000", deductible: "\u2014" },
    { name: "Personal & Advertising Injury", limit: "$1,000,000", deductible: "\u2014" }
  ],
  "Workers Compensation": [
    { name: "Statutory", limit: "Statutory", deductible: "\u2014" },
    { name: "Employer's Liability", limit: "$1M / $1M / $1M", deductible: "\u2014" }
  ],
  "Commercial Auto": [
    { name: "Combined Single Limit", limit: "$1,000,000", deductible: "\u2014" },
    { name: "Physical Damage", limit: "ACV", deductible: "$2,500" },
    { name: "Hired & Non-Owned", limit: "$1,000,000", deductible: "\u2014" }
  ],
  Cyber: [
    { name: "Network Security & Privacy", limit: "$5,000,000", deductible: "$50,000" },
    { name: "Business Interruption", limit: "$5,000,000", deductible: "12 hours" },
    { name: "Cyber Extortion", limit: "$2,500,000", deductible: "$50,000" },
    { name: "Regulatory Fines", limit: "$1,000,000", deductible: "$50,000" }
  ],
  "Inland Marine": [
    { name: "Contractors Equipment", limit: "Scheduled", deductible: "$5,000" },
    { name: "Motor Truck Cargo", limit: "$250,000", deductible: "$2,500" }
  ],
  Umbrella: [
    { name: "Each Occurrence", limit: "$10,000,000", deductible: "$10,000 SIR" },
    { name: "Aggregate", limit: "$10,000,000", deductible: "\u2014" }
  ]
};
function seededRandom(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++)
    h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h += 1831565813;
    let t = h;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function money(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}
function buildDocuments(s, rnd) {
  const slug = s.insuredName.split(" ")[0];
  return DOCS_BY_LOB[s.lob].map((type, i) => {
    const name = type === "Broker Email" ? `Email \u2013 ${s.insuredName}.eml` : type === "SOV" ? `${slug}_SOV_2026.xlsx` : type === "Loss Run" ? `${slug}_LossRuns_5yr.pdf` : `${slug}_${type.replace(/\s/g, "")}.pdf`;
    return {
      id: `${s.id}_doc${i}`,
      name,
      type,
      pages: type === "Broker Email" ? 1 : Math.round(2 + rnd() * 14),
      sizeKb: Math.round(80 + rnd() * 2400),
      confidence: +(0.82 + rnd() * 0.17).toFixed(2),
      extractedFields: Math.round(6 + rnd() * 40),
      receivedAt: hoursAgo(s.receivedHoursAgo)
    };
  });
}
function buildLocations(s, rnd) {
  const n = Math.min(s.locations, 8);
  const weights = Array.from({ length: n }, () => 0.4 + rnd());
  const total = weights.reduce((a, b) => a + b, 0);
  return weights.map((w, i) => ({
    id: `${s.id}_loc${i + 1}`,
    address: `${100 + Math.round(rnd() * 8800)} ${STREETS[Math.floor(rnd() * STREETS.length)]}`,
    city: s.city,
    state: s.state,
    tiv: Math.round(s.tiv * w / total / 1e3) * 1e3,
    occupancy: s.occupancy ?? s.industry,
    construction: s.construction ?? CONSTRUCTIONS[Math.floor(rnd() * CONSTRUCTIONS.length)],
    yearBuilt: 1968 + Math.round(rnd() * 52),
    sprinklered: rnd() > 0.25,
    floodZone: s.coastal ? rnd() > 0.5 ? "AE" : "X500" : rnd() > 0.85 ? "X500" : "X",
    distanceToCoastMi: s.coastal ? +(0.3 + rnd() * 6).toFixed(1) : Math.round(40 + rnd() * 300)
  }));
}
function buildLosses(s, rnd) {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const scale = s.lob === "Commercial Property" ? s.tiv * 12e-4 : s.targetPremium * 0.4;
  const factor = s.lossProfile === "clean" ? 0.15 : s.lossProfile === "moderate" ? 0.6 : 1.6;
  const descr = {
    clean: ["No losses reported", "Minor water damage", "No losses reported", "Glass breakage", "No losses reported"],
    moderate: ["Water damage \u2013 burst pipe", "Wind damage to roof", "Slip & fall claim", "Equipment breakdown", "Theft of inventory"],
    adverse: ["Fire \u2013 warehouse section", "Hail damage \u2013 multiple bldgs", "Named storm \u2013 roof & BI", "Large liability settlement", "Water intrusion \u2013 ongoing"]
  }[s.lossProfile];
  return Array.from({ length: 5 }, (_, i) => {
    const claims = s.lossProfile === "clean" ? Math.round(rnd() * 1.4) : Math.round(1 + rnd() * (s.lossProfile === "adverse" ? 5 : 3));
    const incurred = claims === 0 ? 0 : Math.round(scale * factor * (0.3 + rnd() * 1.4));
    return {
      year: year - 1 - i,
      claims,
      incurred,
      paid: Math.round(incurred * (0.55 + rnd() * 0.45)),
      largestLoss: claims === 0 ? 0 : Math.round(incurred * (0.5 + rnd() * 0.45)),
      description: claims === 0 ? "No losses reported" : descr[i]
    };
  });
}
function buildExtraction(s, docs, rnd) {
  const acord = docs.find((d) => d.type.startsWith("ACORD"))?.name ?? docs[1]?.name ?? docs[0].name;
  const email = docs[0].name;
  const sov = docs.find((d) => d.type === "SOV")?.name ?? acord;
  const conf = () => +(0.78 + rnd() * 0.21).toFixed(2);
  const broker = BROKERS[s.brokerIdx];
  const f = (key, label, value, source, group, page) => ({
    key,
    label,
    value,
    source,
    group,
    page,
    confidence: conf()
  });
  return [
    f("insured_name", "Named Insured", s.insuredName, acord, "Insured", 1),
    f("mailing_address", "Mailing Address", `${200 + Math.round(rnd() * 700)} Main St, ${s.city}, ${s.state}`, acord, "Insured", 1),
    f("fein", "FEIN", `${10 + Math.round(rnd() * 80)}-${1e6 + Math.round(rnd() * 8999999)}`, acord, "Insured", 1),
    f("naics", "NAICS", `${s.naics} \u2013 ${s.industry}`, acord, "Insured", 1),
    f("years", "Years in Business", `${s.years}`, acord, "Insured", 2),
    f("revenue", "Annual Revenue", money(s.revenue), acord, "Financials", 2),
    f("employees", "Employees", s.employees.toLocaleString("en-US"), acord, "Financials", 2),
    f("eff_date", "Proposed Effective", new Date(daysFromNow(s.effectiveInDays)).toLocaleDateString("en-US"), email, "Coverage"),
    f("limit", "Requested Limit", s.limit, email, "Coverage"),
    f("target_premium", "Target Premium", money(s.targetPremium), email, "Coverage"),
    ...s.expiringPremium ? [f("expiring", "Expiring Premium", money(s.expiringPremium), email, "Coverage")] : [],
    f("tiv", s.lob === "Commercial Property" ? "Total Insured Value" : "Exposure Base", money(s.tiv), sov, "Exposure", 1),
    f("locations", "Locations", `${s.locations}`, sov, "Exposure", 1),
    f("broker", "Producer", `${broker.name}, ${broker.agency}`, email, "Broker"),
    f("broker_email", "Producer Email", broker.email, email, "Broker")
  ];
}
function buildTimeline(s) {
  const broker = BROKERS[s.brokerIdx];
  const uw = UNDERWRITERS[s.uwIdx];
  const t0 = s.receivedHoursAgo;
  const events = [
    { id: `${s.id}_t1`, at: hoursAgo(t0), channel: "outlook", actor: broker.name, kind: "email", text: `Submission emailed to submissions inbox with ${DOCS_BY_LOB[s.lob].length - 1} attachments` },
    { id: `${s.id}_t2`, at: hoursAgo(t0 - 0.02), channel: "system", actor: "Sense", kind: "pipeline", text: "Classified as " + (s.isRenewal ? "Renewal" : "New Business") + " and extracted" },
    { id: `${s.id}_t3`, at: hoursAgo(t0 - 0.04), channel: "system", actor: "Sense", kind: "pipeline", text: `Triage score ${s.triage.score} \xB7 appetite ${s.appetite.fit === "in" ? "In appetite" : s.appetite.fit === "borderline" ? "Borderline" : "Out of appetite"}` },
    { id: `${s.id}_t4`, at: hoursAgo(t0 - 0.05), channel: "teams", actor: "Sense", kind: "nudge", text: `Routed to ${uw.name} and posted to Teams` }
  ];
  if (s.missing.length) {
    events.push({ id: `${s.id}_t5`, at: hoursAgo(t0 - 1), channel: "outlook", actor: "Sense Agent", kind: "agent", text: `Drafted info request for ${s.missing.length} missing item(s)` });
  }
  const statusText = {
    in_review: `${uw.name} opened the submission`,
    awaiting_info: "Info request approved & sent to broker",
    referred: "Referral note approved & sent to Underwriting Manager",
    quoted: "Quote approved & sent to broker",
    bound: "Bind order received \u2014 policy issued",
    declined: "Decline letter approved & sent to broker"
  };
  if (statusText[s.status]) {
    events.push({
      id: `${s.id}_t6`,
      at: hoursAgo(Math.max(0.3, t0 * 0.4)),
      channel: s.status === "in_review" ? "web" : "outlook",
      actor: s.status === "in_review" ? uw.name : uw.name,
      kind: s.status === "in_review" ? "status" : "approval",
      text: statusText[s.status]
    });
  }
  return events.sort((a, b) => +new Date(b.at) - +new Date(a.at));
}
function buildSubmission(s) {
  const rnd = seededRandom(s.id);
  const documents = buildDocuments(s, rnd);
  const fields = buildExtraction(s, documents, rnd);
  const band = s.triage.score >= 75 ? "hot" : s.triage.score >= 50 ? "warm" : "cold";
  return {
    id: s.id,
    reference: s.reference,
    insuredName: s.insuredName,
    lob: s.lob,
    status: s.status,
    priority: s.priority,
    isRenewal: !!s.isRenewal,
    priorPolicyNumber: s.isRenewal ? `NB-${s.reference.slice(-5)}-25` : void 0,
    broker: BROKERS[s.brokerIdx],
    underwriter: UNDERWRITERS[s.uwIdx],
    receivedAt: hoursAgo(s.receivedHoursAgo),
    effectiveDate: daysFromNow(s.effectiveInDays),
    slaDueAt: hoursFromNow(s.slaInHours),
    industry: s.industry,
    naics: s.naics,
    state: s.state,
    annualRevenue: s.revenue,
    employees: s.employees,
    yearsInBusiness: s.years,
    tiv: s.tiv,
    locationsCount: s.locations,
    requestedLimit: s.limit,
    targetPremium: s.targetPremium,
    expiringPremium: s.expiringPremium,
    indicatedPremium: s.indicatedPremium,
    triage: { score: s.triage.score, band, factors: s.triage.factors, recommendation: s.triage.recommendation },
    appetite: { fit: s.appetite.fit, score: s.appetite.score, summary: s.appetite.summary, rules: s.appetite.rules.map((r, i) => __spreadProps(__spreadValues({}, r), { id: `${s.id}_r${i}` })) },
    riskSummary: s.risk,
    extraction: {
      overallConfidence: +(fields.reduce((a, f) => a + f.confidence, 0) / fields.length).toFixed(2),
      fields
    },
    missingInfo: s.missing.map((m, i) => __spreadProps(__spreadValues({}, m), { id: `${s.id}_m${i}` })),
    documents,
    locations: s.lob === "Commercial Property" || s.lob === "Inland Marine" ? buildLocations(s, rnd) : [],
    lossHistory: buildLosses(s, rnd),
    coverages: COVERAGES_BY_LOB[s.lob],
    timeline: buildTimeline(s),
    sourceEmailId: s.sourceEmailId,
    tags: s.tags
  };
}

// src/app/core/mock-data/submissions.data.ts
var SUBMISSION_SEEDS = [
  {
    id: "sub_harborview",
    reference: "SUB-2026-10482",
    insuredName: "Harborview Cold Storage LLC",
    lob: "Commercial Property",
    status: "in_review",
    priority: "high",
    brokerIdx: 0,
    uwIdx: 0,
    receivedHoursAgo: 5,
    effectiveInDays: 21,
    slaInHours: 7,
    industry: "Refrigerated Warehousing",
    naics: "493120",
    state: "GA",
    city: "Savannah",
    revenue: 62e6,
    employees: 310,
    years: 18,
    tiv: 482e5,
    locations: 6,
    limit: "$48.2M blanket",
    targetPremium: 214e3,
    indicatedPremium: 228500,
    construction: "Masonry Non-Combustible",
    occupancy: "Cold storage warehouse",
    coastal: true,
    lossProfile: "clean",
    sourceEmailId: "msg_harborview",
    tags: ["Target class", "Platinum broker"],
    triage: {
      score: 88,
      recommendation: "Prioritise \u2014 target class from a Platinum broker with a clean 5-year loss history. Quote within 24h.",
      factors: [
        { label: "Target class (Cold storage)", impact: 18, detail: "Class 493120 is a 2026 growth target in the Southeast portfolio plan" },
        { label: "Loss history", impact: 14, detail: "5-yr loss ratio 6% \u2014 well below 45% threshold" },
        { label: "Broker relationship", impact: 10, detail: "Marsh & Partners \u2014 Platinum tier, 34% hit ratio" },
        { label: "Wind exposure", impact: -6, detail: "2 of 6 locations within 5 mi of coast (Tier 2 wind)" },
        { label: "Data completeness", impact: -3, detail: "Roof age missing on 2 locations" }
      ]
    },
    appetite: {
      fit: "in",
      score: 86,
      summary: "In appetite. All hard rules pass; one soft rule (coastal concentration) needs a deductible check.",
      rules: [
        { rule: "Occupancy class is eligible", result: "pass", detail: "Refrigerated warehousing \u2014 Preferred", guidelineRef: "PROP-UG \xA72.1" },
        { rule: "TIV within authority ($75M)", result: "pass", detail: "$48.2M TIV", guidelineRef: "Authority Matrix" },
        { rule: "Construction \u2265 Joisted Masonry", result: "pass", detail: "All locations MNC / Fire Resistive", guidelineRef: "PROP-UG \xA73.4" },
        { rule: "Sprinklered \u2265 75% TIV", result: "pass", detail: "91% of TIV sprinklered", guidelineRef: "PROP-UG \xA73.6" },
        { rule: "Coastal TIV concentration < 40%", result: "warn", detail: "34% of TIV within 5 mi \u2014 requires 3% named-storm deductible", guidelineRef: "CAT-UG \xA71.2" },
        { rule: "5-yr loss ratio < 45%", result: "pass", detail: "6% loss ratio", guidelineRef: "PROP-UG \xA75.1" }
      ]
    },
    risk: {
      headline: "Well-protected cold-storage portfolio with modest coastal wind exposure",
      narrative: "Harborview operates six refrigerated warehouses around the Port of Savannah. Buildings are predominantly masonry non-combustible (avg. year built 2004) with 91% of TIV sprinklered and ammonia refrigeration systems under a documented PSM program. Two locations (34% of TIV) sit within 5 miles of the coast, creating named-storm accumulation. Loss history is clean with one minor water claim in 5 years.",
      strengths: ["91% of TIV sprinklered with central-station alarms", "Clean 5-yr loss history (LR 6%)", "Documented ammonia PSM & backup generators", "Long-tenured management (18 yrs)"],
      concerns: ["34% TIV concentration in Tier 2 wind zone", "Spoilage / BI exposure from refrigeration failure", "Roof age missing on 2 locations"],
      catExposure: [
        { peril: "Named Windstorm", level: "High" },
        { peril: "Storm Surge", level: "Moderate" },
        { peril: "Flood", level: "Moderate" },
        { peril: "Earthquake", level: "Low" },
        { peril: "Severe Convective", level: "Moderate" }
      ]
    },
    missing: [
      { field: "Roof age \u2013 Loc 3 & Loc 5", importance: "required", reason: "Needed for wind rating and roof-age deductible" },
      { field: "Spoilage coverage limit", importance: "recommended", reason: "Broker did not specify a spoilage sub-limit" }
    ]
  },
  {
    id: "sub_northwind",
    reference: "SUB-2026-10466",
    insuredName: "Northwind Pharma Distribution",
    isRenewal: true,
    lob: "Commercial Property",
    status: "in_review",
    priority: "high",
    brokerIdx: 4,
    uwIdx: 0,
    receivedHoursAgo: 52,
    effectiveInDays: 9,
    slaInHours: -4,
    industry: "Pharmaceutical Wholesale",
    naics: "424210",
    state: "NJ",
    city: "Edison",
    revenue: 14e7,
    employees: 520,
    years: 27,
    tiv: 584e5,
    locations: 3,
    limit: "$58.4M blanket",
    targetPremium: 176e3,
    expiringPremium: 168200,
    indicatedPremium: 181900,
    construction: "Fire Resistive",
    occupancy: "Pharma distribution center",
    lossProfile: "clean",
    sourceEmailId: "msg_northwind",
    tags: ["Renewal", "SLA breached"],
    triage: {
      score: 84,
      recommendation: "Renewal of a profitable account \u2014 SLA already breached. Issue renewal quote today at +4.6% rate.",
      factors: [
        { label: "Renewal \u2013 4 yrs with us", impact: 16, detail: "Account loss ratio 11% since inception" },
        { label: "Construction quality", impact: 12, detail: "Fire resistive, ESFR sprinklers throughout" },
        { label: "Broker relationship", impact: 8, detail: "Atlantic Specialty \u2014 Platinum" },
        { label: "SLA breached", impact: -4, detail: "Renewal quote was due 4 hours ago" }
      ]
    },
    appetite: {
      fit: "in",
      score: 92,
      summary: "In appetite \u2014 renewal meets all guidelines.",
      rules: [
        { rule: "Occupancy class is eligible", result: "pass", detail: "Pharma wholesale \u2014 Preferred", guidelineRef: "PROP-UG \xA72.1" },
        { rule: "TIV within authority ($75M)", result: "pass", detail: "$58.4M TIV", guidelineRef: "Authority Matrix" },
        { rule: "Sprinklered \u2265 75% TIV", result: "pass", detail: "100% ESFR", guidelineRef: "PROP-UG \xA73.6" },
        { rule: "Rate adequacy vs. technical", result: "pass", detail: "Target premium at 97% of technical", guidelineRef: "Pricing Guide" }
      ]
    },
    risk: {
      headline: "Profitable renewal \u2014 fire-resistive pharma DCs with strong protection",
      narrative: "Three fire-resistive distribution centers in central New Jersey storing temperature-controlled pharmaceuticals. ESFR sprinklers, 24/7 security and FM-approved roofs. Exposure largely unchanged vs. expiring (+3.1% TIV). Account has been with us four years with an 11% loss ratio.",
      strengths: ["100% ESFR sprinklered", "Exposure stable vs. expiring", "4-year account LR 11%"],
      concerns: ["High-value stock concentration (theft)", "Temperature-control BI dependency"],
      catExposure: [
        { peril: "Named Windstorm", level: "Moderate" },
        { peril: "Flood", level: "Low" },
        { peril: "Earthquake", level: "Low" },
        { peril: "Severe Convective", level: "Moderate" }
      ]
    },
    missing: []
  },
  {
    id: "sub_bayou",
    reference: "SUB-2026-10479",
    insuredName: "Bayou Petrochem Services Inc.",
    lob: "Commercial Property",
    status: "in_review",
    priority: "medium",
    brokerIdx: 5,
    uwIdx: 0,
    receivedHoursAgo: 9,
    effectiveInDays: 30,
    slaInHours: 15,
    industry: "Petrochemical Processing",
    naics: "325110",
    state: "LA",
    city: "Lake Charles",
    revenue: 21e7,
    employees: 640,
    years: 9,
    tiv: 112e6,
    locations: 4,
    limit: "$112M blanket",
    targetPremium: 115e4,
    construction: "Non-Combustible",
    occupancy: "Petrochemical plant",
    coastal: true,
    lossProfile: "adverse",
    sourceEmailId: "msg_bayou",
    tags: ["Out of appetite", "Exceeds authority"],
    triage: {
      score: 24,
      recommendation: "Recommend decline \u2014 prohibited class with Tier 1 wind and adverse loss history.",
      factors: [
        { label: "Prohibited class", impact: -30, detail: "Petrochemical processing is excluded under PROP-UG \xA72.4" },
        { label: "Tier 1 wind", impact: -18, detail: "All locations within 15 mi of Gulf coast" },
        { label: "Loss history", impact: -14, detail: "5-yr LR 112% incl. 2023 named-storm loss" },
        { label: "TIV exceeds authority", impact: -8, detail: "$112M vs. $75M authority" },
        { label: "New broker", impact: -2, detail: "Gulf South Risk \u2014 first submission" }
      ]
    },
    appetite: {
      fit: "out",
      score: 14,
      summary: "Out of appetite \u2014 prohibited occupancy and Tier 1 wind accumulation.",
      rules: [
        { rule: "Occupancy class is eligible", result: "fail", detail: "Petrochemical processing \u2014 Prohibited", guidelineRef: "PROP-UG \xA72.4" },
        { rule: "TIV within authority ($75M)", result: "fail", detail: "$112M TIV", guidelineRef: "Authority Matrix" },
        { rule: "Coastal TIV concentration < 40%", result: "fail", detail: "100% of TIV in Tier 1 wind", guidelineRef: "CAT-UG \xA71.2" },
        { rule: "5-yr loss ratio < 45%", result: "fail", detail: "112% loss ratio", guidelineRef: "PROP-UG \xA75.1" },
        { rule: "Sprinklered \u2265 75% TIV", result: "warn", detail: "Deluge systems at 2 of 4 units", guidelineRef: "PROP-UG \xA73.6" }
      ]
    },
    risk: {
      headline: "Heavy-hazard petrochemical risk in Tier 1 wind \u2014 outside appetite",
      narrative: "Four processing units in Lake Charles, LA handling ethylene derivatives. Facility suffered a $9.8M named-storm loss in 2023 (Hurricane BI + roof). Process-safety documentation provided but recent OSHA citations noted in web intel. Exposure profile and class are outside our property guidelines.",
      strengths: ["Process safety management program in place", "On-site fire brigade"],
      concerns: ["Prohibited class", "100% TIV in Tier 1 wind zone", "2023 named-storm loss $9.8M", "OSHA citations (2025) found in web intel"],
      catExposure: [
        { peril: "Named Windstorm", level: "Severe" },
        { peril: "Storm Surge", level: "High" },
        { peril: "Flood", level: "High" },
        { peril: "Earthquake", level: "Low" }
      ]
    },
    missing: [{ field: "Process hazard analysis (PHA)", importance: "recommended", reason: "Only needed if referred to E&S partner" }]
  },
  {
    id: "sub_coastal",
    reference: "SUB-2026-10471",
    insuredName: "Coastal Breeze Hospitality Group",
    lob: "Commercial Property",
    status: "referred",
    priority: "high",
    brokerIdx: 2,
    uwIdx: 0,
    receivedHoursAgo: 30,
    effectiveInDays: 18,
    slaInHours: 10,
    industry: "Hotels & Resorts",
    naics: "721110",
    state: "SC",
    city: "Myrtle Beach",
    revenue: 88e6,
    employees: 900,
    years: 22,
    tiv: 94e6,
    locations: 5,
    limit: "$94M blanket",
    targetPremium: 69e4,
    indicatedPremium: 742e3,
    construction: "Masonry Non-Combustible",
    occupancy: "Beachfront hotel",
    coastal: true,
    lossProfile: "moderate",
    sourceEmailId: "msg_coastal",
    tags: ["Referral pending", "Exceeds authority"],
    triage: {
      score: 61,
      recommendation: "Attractive premium but exceeds authority and wind accumulation \u2014 referral to UW Manager required.",
      factors: [
        { label: "Premium size", impact: 12, detail: "$690K target \u2014 top-decile account" },
        { label: "Broker relationship", impact: 6, detail: "Crestline \u2014 Gold tier" },
        { label: "TIV exceeds authority", impact: -10, detail: "$94M vs. $75M personal authority" },
        { label: "Coastal wind", impact: -12, detail: "3 beachfront locations (Tier 1)" }
      ]
    },
    appetite: {
      fit: "borderline",
      score: 58,
      summary: "Borderline \u2014 eligible class but exceeds authority and coastal concentration.",
      rules: [
        { rule: "Occupancy class is eligible", result: "pass", detail: "Hospitality \u2014 Acceptable", guidelineRef: "PROP-UG \xA72.1" },
        { rule: "TIV within authority ($75M)", result: "fail", detail: "$94M \u2014 referral required", guidelineRef: "Authority Matrix" },
        { rule: "Coastal TIV concentration < 40%", result: "warn", detail: "61% within 1 mi of coast", guidelineRef: "CAT-UG \xA71.2" },
        { rule: "Construction \u2265 Joisted Masonry", result: "pass", detail: "MNC, post-2002 building code", guidelineRef: "PROP-UG \xA73.4" }
      ]
    },
    risk: {
      headline: "Large beachfront hospitality schedule \u2014 premium-attractive, wind-heavy",
      narrative: "Five hotels along the Grand Strand, three directly beachfront. Buildings were constructed post-2002 to modern wind codes with impact-rated glazing. Moderate loss history driven by a 2024 wind claim ($1.2M). Requires referral given TIV above personal authority.",
      strengths: ["Post-2002 wind-code construction", "Impact glazing & roof straps", "Strong revenue & occupancy"],
      concerns: ["61% TIV within 1 mi of coast", "Exceeds personal authority", "2024 wind claim $1.2M"],
      catExposure: [
        { peril: "Named Windstorm", level: "Severe" },
        { peril: "Storm Surge", level: "High" },
        { peril: "Flood", level: "High" },
        { peril: "Earthquake", level: "Moderate" }
      ]
    },
    missing: [{ field: "Wind mitigation inspection reports", importance: "required", reason: "Needed to apply wind credits" }]
  },
  {
    id: "sub_granite",
    reference: "SUB-2026-10431",
    insuredName: "Granite Peak Manufacturing",
    isRenewal: true,
    lob: "Commercial Property",
    status: "quoted",
    priority: "medium",
    brokerIdx: 1,
    uwIdx: 0,
    receivedHoursAgo: 120,
    effectiveInDays: 26,
    slaInHours: 40,
    industry: "Metal Fabrication",
    naics: "332710",
    state: "OH",
    city: "Columbus",
    revenue: 54e6,
    employees: 280,
    years: 31,
    tiv: 365e5,
    locations: 4,
    limit: "$36.5M blanket",
    targetPremium: 142e3,
    expiringPremium: 131400,
    indicatedPremium: 146800,
    construction: "Non-Combustible",
    occupancy: "Machine shop",
    lossProfile: "clean",
    tags: ["Renewal", "Quoted"],
    triage: {
      score: 82,
      recommendation: "Quoted at +8% \u2014 awaiting broker response.",
      factors: [
        { label: "Renewal \u2013 6 yrs", impact: 14, detail: "Account LR 18%" },
        { label: "Inland location", impact: 8, detail: "No coastal/quake exposure" },
        { label: "Hot work exposure", impact: -4, detail: "Welding operations at 3 locations" }
      ]
    },
    appetite: {
      fit: "in",
      score: 84,
      summary: "In appetite.",
      rules: [
        { rule: "Occupancy class is eligible", result: "pass", detail: "Metalworking \u2014 Acceptable", guidelineRef: "PROP-UG \xA72.1" },
        { rule: "Hot-work permit program", result: "pass", detail: "Documented", guidelineRef: "PROP-UG \xA74.2" }
      ]
    },
    risk: {
      headline: "Long-standing manufacturing renewal with good housekeeping",
      narrative: "Four non-combustible fabrication plants in central Ohio. Strong hot-work controls and recent sprinkler upgrades. Exposure up 6% from new CNC equipment.",
      strengths: ["6-year account history", "Sprinkler upgrades in 2025"],
      concerns: ["Hot work", "Severe convective storm (hail)"],
      catExposure: [{ peril: "Severe Convective", level: "High" }, { peril: "Earthquake", level: "Low" }, { peril: "Flood", level: "Low" }]
    },
    missing: []
  },
  {
    id: "sub_lakeshore",
    reference: "SUB-2026-10474",
    insuredName: "Lakeshore Logistics Group",
    lob: "Commercial Auto",
    status: "awaiting_info",
    priority: "medium",
    brokerIdx: 1,
    uwIdx: 1,
    receivedHoursAgo: 28,
    effectiveInDays: 15,
    slaInHours: 30,
    industry: "General Freight Trucking",
    naics: "484121",
    state: "IL",
    city: "Joliet",
    revenue: 38e6,
    employees: 160,
    years: 12,
    tiv: 85e5,
    locations: 2,
    limit: "$1M CSL",
    targetPremium: 41e4,
    lossProfile: "moderate",
    sourceEmailId: "msg_lakeshore",
    tags: ["Awaiting broker"],
    triage: {
      score: 63,
      recommendation: "Workable fleet once MVRs are received \u2014 follow up with broker.",
      factors: [
        { label: "Fleet size sweet spot", impact: 10, detail: "85 power units" },
        { label: "Radius of operations", impact: -6, detail: "35% long-haul (>500 mi)" },
        { label: "Missing MVRs", impact: -8, detail: "Driver MVRs not provided" }
      ]
    },
    appetite: {
      fit: "borderline",
      score: 61,
      summary: "Borderline pending driver MVR review.",
      rules: [
        { rule: "Fleet \u2264 150 power units", result: "pass", detail: "85 units", guidelineRef: "AUTO-UG \xA71.1" },
        { rule: "Long-haul \u2264 40%", result: "pass", detail: "35%", guidelineRef: "AUTO-UG \xA71.4" },
        { rule: "Driver MVR review", result: "warn", detail: "MVRs missing", guidelineRef: "AUTO-UG \xA72.2" },
        { rule: "CSA BASIC scores", result: "warn", detail: "Unsafe Driving percentile 62%", guidelineRef: "AUTO-UG \xA72.5" }
      ]
    },
    risk: {
      headline: "Mid-size regional fleet \u2014 telematics in place, driver data outstanding",
      narrative: "Dry-van carrier with 85 power units out of Joliet, IL. Telematics and dash cams across the fleet. Two at-fault accidents in the last 3 years. MVRs needed before indication.",
      strengths: ["Fleet-wide telematics", "Dedicated safety director"],
      concerns: ["CSA Unsafe Driving 62%", "Missing MVRs", "2 at-fault accidents (3 yrs)"],
      catExposure: [{ peril: "Severe Convective", level: "Moderate" }]
    },
    missing: [
      { field: "Driver MVRs (all drivers)", importance: "required", reason: "Required by AUTO-UG \xA72.2", requestedAt: "" },
      { field: "Vehicle schedule with VINs", importance: "required", reason: "Needed for physical damage rating", requestedAt: "" },
      { field: "IFTA mileage by state", importance: "recommended", reason: "Supports radius verification" }
    ]
  },
  {
    id: "sub_brightline",
    reference: "SUB-2026-10485",
    insuredName: "Brightline Dental Partners",
    lob: "Cyber",
    status: "new",
    priority: "medium",
    brokerIdx: 2,
    uwIdx: 3,
    receivedHoursAgo: 2,
    effectiveInDays: 25,
    slaInHours: 46,
    industry: "Dental Practice Group",
    naics: "621210",
    state: "TX",
    city: "Austin",
    revenue: 42e6,
    employees: 380,
    years: 8,
    tiv: 42e6,
    locations: 24,
    limit: "$5M aggregate",
    targetPremium: 58e3,
    lossProfile: "clean",
    sourceEmailId: "msg_brightline",
    tags: ["New"],
    triage: {
      score: 79,
      recommendation: "Good cyber hygiene for healthcare \u2014 quote with ransomware sub-limit.",
      factors: [
        { label: "MFA & EDR deployed", impact: 14, detail: "MFA on email/remote access, CrowdStrike EDR" },
        { label: "Healthcare PHI", impact: -6, detail: "~410K patient records" },
        { label: "Immutable backups", impact: 8, detail: "Offline backups tested quarterly" }
      ]
    },
    appetite: {
      fit: "in",
      score: 80,
      summary: "In appetite with standard healthcare conditions.",
      rules: [
        { rule: "MFA on remote access & email", result: "pass", detail: "Confirmed in supplemental app", guidelineRef: "CYB-UG \xA73.1" },
        { rule: "EDR deployed", result: "pass", detail: "CrowdStrike Falcon", guidelineRef: "CYB-UG \xA73.3" },
        { rule: "Revenue \u2264 $250M", result: "pass", detail: "$42M", guidelineRef: "CYB-UG \xA71.1" },
        { rule: "PHI record count", result: "warn", detail: "410K records \u2014 ransomware co-insurance applies", guidelineRef: "CYB-UG \xA74.2" }
      ]
    },
    risk: {
      headline: "Healthcare cyber risk with strong controls",
      narrative: "24-office dental group managing ~410K patient records. Good control environment: MFA, EDR, immutable backups, annual pen-test. No prior incidents.",
      strengths: ["MFA + EDR", "Tested immutable backups", "No prior incidents"],
      concerns: ["PHI volume", "Third-party practice-management vendor dependency"],
      catExposure: [{ peril: "Ransomware", level: "Moderate" }, { peril: "Data Breach", level: "Moderate" }]
    },
    missing: [{ field: "Incident response plan", importance: "recommended", reason: "Credit available if tested IRP provided" }]
  },
  {
    id: "sub_meridian",
    reference: "SUB-2026-10477",
    insuredName: "Meridian Tech Campus LP",
    lob: "Commercial Property",
    status: "in_review",
    priority: "medium",
    brokerIdx: 3,
    uwIdx: 0,
    receivedHoursAgo: 20,
    effectiveInDays: 40,
    slaInHours: 28,
    industry: "Office / R&D Campus",
    naics: "531120",
    state: "CA",
    city: "San Jose",
    revenue: 31e6,
    employees: 45,
    years: 14,
    tiv: 68e6,
    locations: 3,
    limit: "$25M xs $25M",
    targetPremium: 205e3,
    construction: "Fire Resistive",
    occupancy: "Office / R&D",
    lossProfile: "clean",
    sourceEmailId: "msg_meridian",
    tags: ["Earthquake"],
    triage: {
      score: 62,
      recommendation: "Consider excess layer participation with EQ sub-limit.",
      factors: [
        { label: "Clean loss history", impact: 10, detail: "No losses in 5 years" },
        { label: "Earthquake zone", impact: -14, detail: "Within 6 mi of Hayward fault" },
        { label: "Excess layer", impact: 4, detail: "Attaching at $25M reduces frequency" }
      ]
    },
    appetite: {
      fit: "borderline",
      score: 64,
      summary: "Borderline \u2014 EQ accumulation in Bay Area portfolio near cap.",
      rules: [
        { rule: "Occupancy class is eligible", result: "pass", detail: "Office \u2014 Preferred", guidelineRef: "PROP-UG \xA72.1" },
        { rule: "EQ zone PML within budget", result: "warn", detail: "Bay Area EQ PML at 92% of budget", guidelineRef: "CAT-UG \xA72.1" },
        { rule: "Construction \u2265 Joisted Masonry", result: "pass", detail: "Fire resistive, post-1994", guidelineRef: "PROP-UG \xA73.4" }
      ]
    },
    risk: {
      headline: "Modern R&D campus, clean history \u2014 earthquake accumulation is the constraint",
      narrative: "Three post-1994 fire-resistive buildings with seismic bracing. Tenants are mostly tech R&D firms. EQ is the dominant peril; our Bay Area PML is near budget.",
      strengths: ["Post-1994 seismic code", "Clean 5-yr history"],
      concerns: ["EQ accumulation", "High-value lab equipment"],
      catExposure: [{ peril: "Earthquake", level: "Severe" }, { peril: "Wildfire", level: "Moderate" }, { peril: "Flood", level: "Low" }]
    },
    missing: [{ field: "Seismic PML study", importance: "required", reason: "Required for EQ zone 1 risks" }]
  },
  {
    id: "sub_ironclad",
    reference: "SUB-2026-10469",
    insuredName: "Ironclad Construction Co.",
    lob: "General Liability",
    status: "awaiting_info",
    priority: "low",
    brokerIdx: 3,
    uwIdx: 1,
    receivedHoursAgo: 70,
    effectiveInDays: 33,
    slaInHours: 20,
    industry: "Commercial General Contractor",
    naics: "236220",
    state: "AZ",
    city: "Phoenix",
    revenue: 74e6,
    employees: 210,
    years: 16,
    tiv: 74e6,
    locations: 1,
    limit: "$1M / $2M",
    targetPremium: 265e3,
    lossProfile: "moderate",
    tags: ["Broker follow-up due"],
    triage: {
      score: 55,
      recommendation: "Need residential % and subcontractor agreements before quoting.",
      factors: [
        { label: "Commercial GC", impact: 8, detail: "Mostly commercial projects" },
        { label: "Residential work", impact: -10, detail: "Unknown residential %" },
        { label: "Subcontracted cost", impact: -4, detail: "62% subcontracted" }
      ]
    },
    appetite: {
      fit: "borderline",
      score: 57,
      summary: "Borderline until residential share confirmed (< 15%).",
      rules: [
        { rule: "Residential work < 15%", result: "warn", detail: "Not disclosed", guidelineRef: "GL-UG \xA73.2" },
        { rule: "Sub agreements with AI/HH", result: "warn", detail: "Not provided", guidelineRef: "GL-UG \xA73.5" },
        { rule: "No wrap-up participation", result: "pass", detail: "Confirmed", guidelineRef: "GL-UG \xA73.7" }
      ]
    },
    risk: {
      headline: "Commercial GC with high subcontracting \u2014 contract terms outstanding",
      narrative: "Phoenix-based GC building tilt-up warehouses and retail. 62% of costs subcontracted. Need contract templates and residential split.",
      strengths: ["Experienced safety program (EMR 0.82)"],
      concerns: ["Residential % unknown", "High subcontracting"],
      catExposure: [{ peril: "Severe Convective", level: "Low" }]
    },
    missing: [
      { field: "Residential work %", importance: "required", reason: "GL-UG \xA73.2 hard limit", requestedAt: "" },
      { field: "Subcontractor agreement sample", importance: "required", reason: "Verify AI / hold-harmless", requestedAt: "" }
    ]
  },
  {
    id: "sub_evergreen",
    reference: "SUB-2026-10402",
    insuredName: "Evergreen Organic Foods",
    lob: "Commercial Property",
    status: "bound",
    priority: "low",
    brokerIdx: 3,
    uwIdx: 0,
    receivedHoursAgo: 260,
    effectiveInDays: 3,
    slaInHours: 100,
    industry: "Food Processing",
    naics: "311991",
    state: "WA",
    city: "Tacoma",
    revenue: 46e6,
    employees: 230,
    years: 11,
    tiv: 224e5,
    locations: 2,
    limit: "$22.4M blanket",
    targetPremium: 96e3,
    indicatedPremium: 99500,
    lossProfile: "clean",
    tags: ["Bound"],
    triage: {
      score: 76,
      recommendation: "Bound.",
      factors: [{ label: "Target class", impact: 12, detail: "Food processing growth target" }, { label: "Earthquake", impact: -6, detail: "Cascadia exposure" }]
    },
    appetite: { fit: "in", score: 78, summary: "In appetite.", rules: [{ rule: "Occupancy class is eligible", result: "pass", detail: "Food processing", guidelineRef: "PROP-UG \xA72.1" }] },
    risk: {
      headline: "Food processor with good protection",
      narrative: "Two plants in Tacoma. Bound at $99.5K.",
      strengths: ["Sprinklered"],
      concerns: ["EQ"],
      catExposure: [{ peril: "Earthquake", level: "High" }]
    },
    missing: []
  },
  {
    id: "sub_pinecrest",
    reference: "SUB-2026-10415",
    insuredName: "Pinecrest Charter Schools",
    lob: "Umbrella",
    status: "declined",
    priority: "low",
    brokerIdx: 2,
    uwIdx: 1,
    receivedHoursAgo: 190,
    effectiveInDays: 12,
    slaInHours: 60,
    industry: "Charter Schools",
    naics: "611110",
    state: "FL",
    city: "Orlando",
    revenue: 28e6,
    employees: 520,
    years: 7,
    tiv: 28e6,
    locations: 6,
    limit: "$10M xs $1M",
    targetPremium: 88e3,
    lossProfile: "adverse",
    tags: ["Declined"],
    triage: {
      score: 31,
      recommendation: "Declined \u2014 abuse & molestation exposure.",
      factors: [{ label: "A&M exposure", impact: -20, detail: "Schools with minors" }, { label: "Loss history", impact: -10, detail: "Two open liability claims" }]
    },
    appetite: { fit: "out", score: 22, summary: "Out of appetite.", rules: [{ rule: "Education class", result: "fail", detail: "K-12 excluded from umbrella", guidelineRef: "UMB-UG \xA72.3" }] },
    risk: {
      headline: "K-12 umbrella \u2014 excluded class",
      narrative: "Declined per umbrella guidelines.",
      strengths: [],
      concerns: ["A&M"],
      catExposure: []
    },
    missing: []
  },
  {
    id: "sub_atlas",
    reference: "SUB-2026-10452",
    insuredName: "Atlas Fitness Clubs",
    lob: "General Liability",
    status: "quoted",
    priority: "medium",
    brokerIdx: 0,
    uwIdx: 1,
    receivedHoursAgo: 98,
    effectiveInDays: 19,
    slaInHours: 22,
    industry: "Fitness Centers",
    naics: "713940",
    state: "CO",
    city: "Denver",
    revenue: 26e6,
    employees: 340,
    years: 10,
    tiv: 26e6,
    locations: 12,
    limit: "$1M / $3M",
    targetPremium: 118e3,
    indicatedPremium: 124e3,
    lossProfile: "moderate",
    tags: ["Quoted", "Follow-up due"],
    triage: {
      score: 66,
      recommendation: "Quoted \u2014 broker follow-up due tomorrow.",
      factors: [{ label: "Platinum broker", impact: 10, detail: "Marsh & Partners" }, { label: "Slip & fall frequency", impact: -6, detail: "9 claims / 5 yrs" }]
    },
    appetite: { fit: "in", score: 70, summary: "In appetite with waiver program.", rules: [{ rule: "Signed member waivers", result: "pass", detail: "Digital waivers", guidelineRef: "GL-UG \xA74.1" }] },
    risk: {
      headline: "12-club fitness chain with waiver program",
      narrative: "Quoted at $124K.",
      strengths: ["Waiver program"],
      concerns: ["Slip & fall frequency"],
      catExposure: []
    },
    missing: []
  }
];
var PENDING_EMAIL_SEEDS = {
  msg_silverline: {
    id: "sub_silverline",
    reference: "SUB-2026-10488",
    insuredName: "Silverline Marine Terminals",
    lob: "Commercial Property",
    status: "new",
    priority: "high",
    brokerIdx: 4,
    uwIdx: 0,
    receivedHoursAgo: 0.3,
    effectiveInDays: 28,
    slaInHours: 47,
    industry: "Marine Cargo Handling",
    naics: "488320",
    state: "NJ",
    city: "Newark",
    revenue: 75e6,
    employees: 410,
    years: 21,
    tiv: 615e5,
    locations: 4,
    limit: "$61.5M blanket",
    targetPremium: 248e3,
    construction: "Non-Combustible",
    occupancy: "Port terminal & warehouse",
    coastal: true,
    lossProfile: "clean",
    sourceEmailId: "msg_silverline",
    tags: ["New", "Platinum broker"],
    triage: {
      score: 77,
      recommendation: "Good fit \u2014 confirm flood elevation certificates before quoting.",
      factors: [
        { label: "Platinum broker", impact: 10, detail: "Atlantic Specialty \u2014 31% hit ratio" },
        { label: "Clean loss history", impact: 12, detail: "LR 9% over 5 yrs" },
        { label: "Flood exposure", impact: -8, detail: "2 locations in Zone AE" }
      ]
    },
    appetite: {
      fit: "in",
      score: 74,
      summary: "In appetite; flood sub-limit required for AE locations.",
      rules: [
        { rule: "Occupancy class is eligible", result: "pass", detail: "Marine terminal \u2014 Acceptable", guidelineRef: "PROP-UG \xA72.1" },
        { rule: "TIV within authority ($75M)", result: "pass", detail: "$61.5M", guidelineRef: "Authority Matrix" },
        { rule: "Flood zone AE exposure", result: "warn", detail: "2 of 4 locations \u2014 elevation certs needed", guidelineRef: "CAT-UG \xA73.1" }
      ]
    },
    risk: {
      headline: "Port terminal with clean history; flood is the key peril",
      narrative: "Four non-combustible terminal and warehouse buildings at Port Newark. Clean 5-year history. Two locations in FEMA Zone AE \u2014 elevation certificates required.",
      strengths: ["Clean loss history", "Non-combustible construction", "24/7 security"],
      concerns: ["Zone AE flood", "Storm surge"],
      catExposure: [{ peril: "Flood", level: "High" }, { peril: "Storm Surge", level: "High" }, { peril: "Named Windstorm", level: "Moderate" }]
    },
    missing: [{ field: "Flood elevation certificates", importance: "required", reason: "Zone AE locations" }]
  },
  msg_cascade: {
    id: "sub_cascade",
    reference: "SUB-2026-10489",
    insuredName: "Cascade Brewing Co.",
    lob: "Commercial Property",
    status: "new",
    priority: "medium",
    brokerIdx: 3,
    uwIdx: 0,
    receivedHoursAgo: 0.2,
    effectiveInDays: 35,
    slaInHours: 48,
    industry: "Breweries",
    naics: "312120",
    state: "OR",
    city: "Portland",
    revenue: 19e6,
    employees: 120,
    years: 13,
    tiv: 148e5,
    locations: 2,
    limit: "$14.8M blanket",
    targetPremium: 61e3,
    construction: "Joisted Masonry",
    occupancy: "Brewery & taproom",
    lossProfile: "moderate",
    sourceEmailId: "msg_cascade",
    tags: ["New"],
    triage: {
      score: 68,
      recommendation: "Workable \u2014 verify equipment breakdown & spoilage needs.",
      factors: [
        { label: "Target class", impact: 8, detail: "Craft beverage program" },
        { label: "Earthquake", impact: -6, detail: "Portland Hills fault" }
      ]
    },
    appetite: {
      fit: "in",
      score: 72,
      summary: "In appetite.",
      rules: [{ rule: "Occupancy class is eligible", result: "pass", detail: "Brewery \u2014 Acceptable", guidelineRef: "PROP-UG \xA72.1" }]
    },
    risk: {
      headline: "Regional craft brewery with taproom",
      narrative: "Production brewery and taproom. Moderate EQ.",
      strengths: ["Sprinklered production facility"],
      concerns: ["Liquor liability (separate)", "EQ"],
      catExposure: [{ peril: "Earthquake", level: "High" }]
    },
    missing: [{ field: "Equipment schedule", importance: "recommended", reason: "Brewing equipment values" }]
  }
};

// src/app/core/mock-data/teams.data.ts
var SENSE = { name: "Sense", initials: "S", isBot: true };
var ME = { name: "Alex Morgan", initials: "AM" };
var TEAMS_CHATS = [
  {
    id: "tc_sense",
    name: "Sense",
    kind: "bot",
    preview: "SLA breached \u2013 Northwind Pharma renewal",
    updatedAt: minutesAgo(12),
    unread: 3,
    messages: [
      {
        id: "tm1",
        from: SENSE,
        at: hoursAgo(3),
        card: {
          kind: "summary",
          title: "Good morning, Alex \u2600\uFE0F",
          subtitle: "Your underwriting briefing",
          facts: [
            { label: "Open submissions", value: "9" },
            { label: "SLA at risk", value: "2" },
            { label: "Approvals waiting", value: "4" },
            { label: "New since yesterday", value: "3" }
          ],
          actions: [{ label: "Open dashboard", route: "/app/dashboard" }]
        }
      },
      {
        id: "tm2",
        from: SENSE,
        at: minutesAgo(40),
        card: {
          kind: "approval",
          accent: "primary",
          title: "Quote ready for approval",
          subtitle: "Harborview Cold Storage LLC \xB7 SUB-2026-10482",
          facts: [{ label: "Premium", value: "$228,500" }, { label: "Target", value: "$214,000" }, { label: "Confidence", value: "91%" }],
          body: "Prepared from your request in this chat. Missing roof ages added as pre-bind subjectivities.",
          actions: [
            { label: "Approve & send", style: "primary", actionId: "act_quote_harborview" },
            { label: "Review", route: "/app/approvals" }
          ]
        }
      },
      { id: "tm3", from: ME, at: minutesAgo(30), text: "Anything else urgent?" },
      {
        id: "tm4",
        from: SENSE,
        at: minutesAgo(12),
        card: {
          kind: "nudge",
          accent: "danger",
          title: "SLA breached \u2013 Northwind Pharma renewal",
          subtitle: "SUB-2026-10466 \xB7 Atlantic Specialty Brokerage",
          body: "Renewal quote was due 4 hours ago. Account LR 11%. Suggested renewal at +4.6% ($181.9K).",
          actions: [
            { label: "Prepare renewal quote", style: "primary" },
            { label: "Open in Sense", route: "/app/submissions/sub_northwind" }
          ]
        }
      }
    ]
  },
  {
    id: "tc_channel",
    name: "Property UW \xB7 Southeast",
    kind: "channel",
    preview: "Sense: New hot submission routed to Alex",
    updatedAt: hoursAgo(5),
    unread: 0,
    messages: [
      {
        id: "tc1",
        from: SENSE,
        at: hoursAgo(5),
        card: {
          kind: "submission",
          accent: "success",
          title: "New hot submission routed to Alex Morgan",
          subtitle: "Harborview Cold Storage LLC \xB7 Commercial Property \xB7 GA",
          facts: [{ label: "TIV", value: "$48.2M" }, { label: "Triage", value: "88 \xB7 Hot" }, { label: "Appetite", value: "In appetite" }, { label: "Broker", value: "Marsh & Partners" }],
          actions: [{ label: "Open submission", route: "/app/submissions/sub_harborview" }]
        }
      },
      { id: "tc2", from: { name: "Daniel Kim", initials: "DK" }, at: hoursAgo(4.5), text: "Nice one. Cold storage is exactly what we want in Savannah. \u{1F44D}" }
    ]
  },
  {
    id: "tc_daniel",
    name: "Daniel Kim",
    kind: "person",
    preview: "Will look at Coastal Breeze this afternoon",
    updatedAt: hoursAgo(20),
    unread: 0,
    messages: [
      {
        id: "td1",
        from: SENSE,
        at: hoursAgo(26),
        card: {
          kind: "approval",
          accent: "warning",
          title: "Referral from Alex Morgan",
          subtitle: "Coastal Breeze Hospitality Group \xB7 $94M TIV",
          body: "TIV exceeds $75M authority. Recommend approve with 5% named-storm deductible on beachfront locations.",
          actions: [{ label: "Approve referral", style: "primary" }, { label: "Decline", style: "danger" }]
        }
      },
      { id: "td2", from: { name: "Daniel Kim", initials: "DK" }, at: hoursAgo(20), text: "Will look at Coastal Breeze this afternoon" }
    ]
  }
];

// src/app/core/api/mock/mock-db.ts
var clone = (v) => structuredClone(v);
var MockDb = class _MockDb {
  static {
    this.KEY = "sense.mockdb.v1";
  }
  static {
    this.TABLES = ["submissions", "mail", "nudges", "nudgeRules", "actions", "conversations", "teams", "integrations", "guidelines"];
  }
  constructor() {
    this.submissions = SUBMISSION_SEEDS.map(buildSubmission);
    this.mail = clone(MAIL_MESSAGES);
    this.nudges = clone(NUDGES);
    this.nudgeRules = clone(NUDGE_RULES);
    this.actions = clone(AGENT_ACTIONS);
    this.conversations = clone(CONVERSATIONS);
    this.teams = clone(TEAMS_CHATS);
    this.integrations = clone(INTEGRATIONS);
    this.guidelines = clone(APPETITE_GUIDELINES);
    this.resetting = false;
    try {
      const raw = sessionStorage.getItem(_MockDb.KEY);
      if (raw)
        Object.assign(this, JSON.parse(raw));
    } catch {
    }
    window.addEventListener("beforeunload", () => this.persist());
  }
  persist() {
    if (this.resetting)
      return;
    try {
      const snap = Object.fromEntries(_MockDb.TABLES.map((t) => [t, this[t]]));
      sessionStorage.setItem(_MockDb.KEY, JSON.stringify(snap));
    } catch {
    }
  }
  /** Reset demo data (Settings › Workspace can call this). */
  reset() {
    this.resetting = true;
    try {
      sessionStorage.removeItem(_MockDb.KEY);
    } catch {
    }
    window.location.reload();
  }
  submission(id) {
    const s = this.submissions.find((x) => x.id === id);
    if (!s)
      throw new Error(`Submission ${id} not found`);
    return s;
  }
  findSubmissionByText(text) {
    const t = text.toLowerCase();
    return this.submissions.find((s) => t.includes(s.reference.toLowerCase()) || t.includes(s.insuredName.toLowerCase()) || t.includes(s.insuredName.split(" ")[0].toLowerCase()));
  }
  toListItem(s) {
    return {
      id: s.id,
      reference: s.reference,
      insuredName: s.insuredName,
      lob: s.lob,
      status: s.status,
      priority: s.priority,
      isRenewal: s.isRenewal,
      broker: s.broker,
      underwriter: s.underwriter,
      receivedAt: s.receivedAt,
      effectiveDate: s.effectiveDate,
      slaDueAt: s.slaDueAt,
      state: s.state,
      tiv: s.tiv,
      targetPremium: s.targetPremium,
      tags: s.tags,
      triageScore: s.triage.score,
      triageBand: s.triage.band,
      appetiteFit: s.appetite.fit,
      missingCount: s.missingInfo.filter((m) => !m.resolved).length
    };
  }
  static {
    this.\u0275fac = function MockDb_Factory(t) {
      return new (t || _MockDb)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MockDb, factory: _MockDb.\u0275fac, providedIn: "root" });
  }
};
function respond(value, ms = environment.mock.latencyMs) {
  return of(clone(value)).pipe(latency(ms));
}
function latency(ms = environment.mock.latencyMs) {
  return delay(ms * (0.6 + Math.random() * 0.8));
}

// src/app/core/api/mock/mock-actions.api.ts
var STATUS_ON_APPROVE = {
  quote: "quoted",
  decline_letter: "declined",
  referral_note: "referred",
  info_request: "awaiting_info"
};
var MockActionsApi = class _MockActionsApi extends ActionsApi {
  constructor() {
    super(...arguments);
    this.db = inject(MockDb);
  }
  list(status) {
    return defer(() => {
      const items = status ? this.db.actions.filter((a) => a.status === status) : this.db.actions;
      return respond([...items].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)));
    });
  }
  get(id) {
    return defer(() => respond(this.find(id)));
  }
  updateDraft(id, draft) {
    return defer(() => {
      const a = this.find(id);
      a.draft = structuredClone(draft);
      return respond(a, 150);
    });
  }
  approve(id) {
    return defer(() => {
      const a = this.find(id);
      a.status = "sent";
      a.decidedAt = (/* @__PURE__ */ new Date()).toISOString();
      a.decidedBy = CURRENT_USER.name;
      const s = this.db.submissions.find((x) => x.id === a.submissionId);
      if (s) {
        const next = STATUS_ON_APPROVE[a.kind];
        if (next)
          s.status = next;
        if (a.kind === "info_request")
          s.missingInfo.forEach((m) => m.requestedAt ??= (/* @__PURE__ */ new Date()).toISOString());
        const premium = a.draft.fields?.find((f) => f.label === "Premium")?.value;
        if (a.kind === "quote" && premium)
          s.indicatedPremium = Number(premium.replace(/[^0-9]/g, ""));
        s.timeline.unshift({
          id: uid("t"),
          at: a.decidedAt,
          channel: a.origin,
          actor: CURRENT_USER.name,
          kind: "approval",
          text: `Approved: ${a.title}. ${a.effect}`
        });
      }
      this.db.nudges.unshift({
        id: uid("n"),
        type: "status_change",
        severity: "success",
        at: a.decidedAt,
        read: true,
        title: `Sent \u2013 ${a.title}`,
        body: a.effect,
        submissionId: a.submissionId,
        submissionRef: a.submissionRef,
        deliveredVia: ["web"]
      });
      return respond(a, 700);
    });
  }
  reject(id, reason) {
    return defer(() => {
      const a = this.find(id);
      a.status = "rejected";
      a.decidedAt = (/* @__PURE__ */ new Date()).toISOString();
      a.decidedBy = CURRENT_USER.name;
      if (reason)
        a.reasoning = [...a.reasoning, `Rejected: ${reason}`];
      return respond(a, 250);
    });
  }
  request(kind, submissionId, origin) {
    return defer(() => {
      const action = buildActionDraft(kind, this.db.submission(submissionId), origin);
      this.db.actions.unshift(action);
      return respond(action, 1200);
    });
  }
  find(id) {
    const a = this.db.actions.find((x) => x.id === id);
    if (!a)
      throw new Error(`Action ${id} not found`);
    return a;
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275MockActionsApi_BaseFactory;
      return function MockActionsApi_Factory(t) {
        return (\u0275MockActionsApi_BaseFactory || (\u0275MockActionsApi_BaseFactory = \u0275\u0275getInheritedFactory(_MockActionsApi)))(t || _MockActionsApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MockActionsApi, factory: _MockActionsApi.\u0275fac });
  }
};

// src/app/core/api/mock/mock-agent.api.ts
var usd2 = (n) => "$" + Math.round(n).toLocaleString("en-US");
var usdM = (n) => "$" + (n / 1e6).toFixed(1) + "M";
var hoursLeft = (iso) => Math.round((+new Date(iso) - Date.now()) / 36e5);
var MockAgentApi = class _MockAgentApi extends AgentApi {
  constructor() {
    super(...arguments);
    this.db = inject(MockDb);
    this.uploads = /* @__PURE__ */ new Map();
  }
  upload(file) {
    return defer(() => {
      const att = { id: uid("att"), name: file.name, size: file.size, contentType: file.type || "application/octet-stream" };
      this.uploads.set(att.id, att);
      return respond(att, 500 + Math.min(file.size / 2e4, 1500));
    });
  }
  conversations() {
    return defer(() => respond([...this.db.conversations].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))));
  }
  conversation(id) {
    return defer(() => respond(this.db.conversations.find((c) => c.id === id), 150));
  }
  create(context, title = "New conversation") {
    return defer(() => {
      const conv = {
        id: uid("c"),
        title,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        channel: context.channel,
        submissionId: context.submissionId,
        messages: []
      };
      this.db.conversations.unshift(conv);
      return respond(conv, 100);
    });
  }
  remove(id) {
    return defer(() => {
      this.db.conversations = this.db.conversations.filter((c) => c.id !== id);
      return respond(void 0, 100);
    });
  }
  send(conversationId, text, context) {
    return defer(() => {
      const conv = this.db.conversations.find((c) => c.id === conversationId);
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const attachments = (context.attachmentIds ?? []).map((id) => this.uploads.get(id)).filter((a) => !!a);
      const plan = this.withExtras(this.plan(text, context), text, context, attachments);
      const assistantId = uid("m");
      const steps = plan.steps.map((s) => __spreadProps(__spreadValues({ id: uid("s") }, s), { status: "running" }));
      const action = plan.actionKind && plan.submission ? buildActionDraft(plan.actionKind, plan.submission, context.channel) : void 0;
      if (action)
        this.db.actions.unshift(action);
      if (conv) {
        conv.messages.push({
          id: uid("m"),
          role: "user",
          content: text,
          at: now,
          attachments: attachments.length ? attachments : void 0,
          webSearch: context.webSearch || void 0
        });
        const msg = {
          id: assistantId,
          role: "assistant",
          content: plan.content,
          at: now,
          steps: steps.map((s) => __spreadProps(__spreadValues({}, s), { status: "done" })),
          actionIds: action ? [action.id] : void 0,
          citations: plan.citations
        };
        conv.messages.push(msg);
        conv.updatedAt = now;
        if (conv.title === "New conversation")
          conv.title = text.length > 48 ? text.slice(0, 45) + "\u2026" : text;
      }
      const events = [];
      for (const st of steps) {
        events.push({ e: { type: "step", step: __spreadProps(__spreadValues({}, st), { status: "running" }) }, wait: 150 });
        events.push({ e: { type: "step", step: __spreadProps(__spreadValues({}, st), { status: "done" }) }, wait: 450 + Math.random() * 400 });
      }
      const tokens = plan.content.match(/\S+\s*|\n+/g) ?? [plan.content];
      for (let i = 0; i < tokens.length; i += 3) {
        events.push({ e: { type: "token", text: tokens.slice(i, i + 3).join("") }, wait: 28 });
      }
      plan.citations?.forEach((c) => events.push({ e: { type: "citation", citation: c }, wait: 0 }));
      if (action)
        events.push({ e: { type: "action", action: structuredClone(action) }, wait: 250 });
      events.push({ e: { type: "done", messageId: assistantId }, wait: 50 });
      return from(events).pipe(concatMap(({ e, wait }) => of(e).pipe(delay(wait))));
    });
  }
  /* ---------------------------------------------------------------- intents */
  plan(raw, ctx) {
    const text = raw.toLowerCase();
    const sub = this.db.findSubmissionByText(raw) ?? (ctx.submissionId ? this.db.submissions.find((s) => s.id === ctx.submissionId) : void 0);
    const cite = (s) => ({ label: s.reference, submissionId: s.id });
    const has = (...w) => w.some((x) => text.includes(x));
    if (has("decline")) {
      if (!sub)
        return this.needSubmission("draft a decline letter");
      return {
        submission: sub,
        actionKind: "decline_letter",
        citations: [cite(sub)],
        steps: [
          { tool: "get_submission", label: `Read ${sub.reference}` },
          { tool: "check_appetite", label: "Checked underwriting guidelines" },
          { tool: "draft_decline_letter", label: "Drafted decline letter" }
        ],
        content: `I drafted a decline letter for **${sub.insuredName}**.

` + (sub.appetite.fit === "out" ? `It is **out of appetite**:
${sub.appetite.rules.filter((r) => r.result === "fail").map((r) => `- ${r.rule}: ${r.detail}`).join("\n")}` : `Note: this risk is **${sub.appetite.fit === "in" ? "in appetite" : "borderline"}** (score ${sub.appetite.score}). Make sure the decline is intentional.`) + `

The letter replies in the broker's original Outlook thread and keeps the relationship positive. **Nothing is sent until you approve it.**`
      };
    }
    if (has("referral", "refer ")) {
      if (!sub)
        return this.needSubmission("write a referral note");
      return {
        submission: sub,
        actionKind: "referral_note",
        citations: [cite(sub)],
        steps: [
          { tool: "get_submission", label: `Read ${sub.reference}` },
          { tool: "check_authority", label: `Checked authority (${usdM(CURRENT_USER.authorityLimit)})` },
          { tool: "draft_referral", label: "Drafted referral note for UW Manager" }
        ],
        content: `The referral note for **${sub.insuredName}** is ready.

- **Exposure:** ${usdM(sub.tiv)} ${sub.tiv > CURRENT_USER.authorityLimit ? "(**exceeds** your authority)" : "(within your authority)"}
- **Triage:** ${sub.triage.score} (${sub.triage.band}) \xB7 **Appetite:** ${sub.appetite.fit}
- **Key concern:** ${sub.riskSummary.concerns[0] ?? "\u2014"}

On approval I'll post it to Daniel Kim in Teams and set the status to *Referred*.`
      };
    }
    if (has("quote", "price", "pricing")) {
      if (!sub)
        return this.needSubmission("prepare a quote");
      const premium = sub.indicatedPremium ?? Math.round(sub.targetPremium * 1.05);
      return {
        submission: sub,
        actionKind: "quote",
        citations: [cite(sub), { label: "Rating engine", doc: "Rater API v3" }],
        steps: [
          { tool: "get_submission", label: `Read ${sub.reference}` },
          { tool: "run_rater", label: "Priced in rating engine" },
          { tool: "check_guidelines", label: "Applied deductible & sub-limit guidelines" },
          { tool: "draft_quote", label: "Generated quote letter" }
        ],
        content: `I prepared a quote for **${sub.insuredName}**:

| | |
|---|---|
| Indicated premium | **${usd2(premium)}** |
| Broker target | ${usd2(sub.targetPremium)} |
| Difference | ${((premium - sub.targetPremium) / sub.targetPremium * 100).toFixed(1)}% |
| Limit | ${sub.requestedLimit} |

` + (sub.missingInfo.filter((m) => !m.resolved).length ? `I added ${sub.missingInfo.filter((m) => !m.resolved).length} missing item(s) as **pre-bind subjectivities** rather than holding the quote.

` : "") + `Review the draft below. Approving creates the quote and emails ${sub.broker.name}.`
      };
    }
    if (has("missing", "request info", "information", "outstanding")) {
      if (!sub)
        return this.needSubmission("check missing information");
      const open = sub.missingInfo.filter((m) => !m.resolved);
      return {
        submission: sub,
        actionKind: open.length ? "info_request" : void 0,
        citations: [cite(sub)],
        steps: [{ tool: "get_submission", label: `Read ${sub.reference}` }, { tool: "completeness_check", label: "Ran completeness check" }],
        content: open.length ? `**${sub.insuredName}** has ${open.length} open item(s):

${open.map((m) => `- **${m.field}** (${m.importance}): ${m.reason}`).join("\n")}

I drafted an info request to ${sub.broker.name}. Approve it to send.` : `Good news: **${sub.insuredName}** has no outstanding information. Extraction confidence is ${Math.round(sub.extraction.overallConfidence * 100)}%.`
      };
    }
    if (has("follow up", "follow-up", "nudge broker", "chase")) {
      if (!sub)
        return this.needSubmission("draft a broker follow-up");
      return {
        submission: sub,
        actionKind: "broker_email",
        citations: [cite(sub)],
        steps: [{ tool: "get_email_thread", label: "Read Outlook thread" }, { tool: "draft_email", label: "Drafted follow-up email" }],
        content: `I drafted a follow-up to **${sub.broker.name}** (${sub.broker.agency}) on ${sub.insuredName}. It replies in the existing thread.`
      };
    }
    if (has("appetite", "eligible", "guideline")) {
      if (!sub)
        return this.needSubmission("check appetite");
      return {
        submission: sub,
        citations: [cite(sub)],
        steps: [{ tool: "check_appetite", label: "Evaluated appetite rules" }],
        content: `**${sub.insuredName}**: ${sub.appetite.summary}

| Rule | Result | Detail |
|---|---|---|
` + sub.appetite.rules.map((r) => `| ${r.rule} | ${r.result === "pass" ? "\u2705 Pass" : r.result === "warn" ? "\u26A0\uFE0F Warn" : "\u274C Fail"} | ${r.detail} |`).join("\n")
      };
    }
    if (has("triage", "score", "why")) {
      if (!sub)
        return this.needSubmission("explain the triage score");
      return {
        submission: sub,
        citations: [cite(sub)],
        steps: [{ tool: "get_triage", label: "Loaded triage model output" }],
        content: `**${sub.insuredName}** scored **${sub.triage.score}/100 (${sub.triage.band})**.

` + sub.triage.factors.map((f) => `- ${f.impact > 0 ? "\u25B2" : "\u25BC"} **${f.label}** (${f.impact > 0 ? "+" : ""}${f.impact}): ${f.detail}`).join("\n") + `

**Recommendation:** ${sub.triage.recommendation}`
      };
    }
    if (has("sla", "breach", "overdue", "at risk")) {
      const open = this.openSubs().sort((a, b) => +new Date(a.slaDueAt) - +new Date(b.slaDueAt)).slice(0, 5);
      return {
        citations: open.map(cite),
        steps: [{ tool: "list_submissions", label: "Listed open submissions" }, { tool: "check_sla", label: "Checked SLA timers" }],
        content: `Here are the submissions closest to their SLA:

| Submission | Status | SLA |
|---|---|---|
` + open.map((s) => {
          const h = hoursLeft(s.slaDueAt);
          return `| ${s.insuredName} | ${s.status.replace("_", " ")} | ${h < 0 ? `**breached ${-h}h ago**` : `${h}h left`} |`;
        }).join("\n") + `

I can prepare the next action for any of these. For example: *"Prepare a quote for ${open[0]?.insuredName}"*.`
      };
    }
    if (has("focus", "today", "briefing", "morning", "priorit")) {
      const open = this.openSubs().sort((a, b) => b.triage.score - a.triage.score);
      const pending = this.db.actions.filter((a) => a.status === "pending").length;
      return {
        citations: open.slice(0, 3).map(cite),
        steps: [
          { tool: "list_submissions", label: `Checked ${open.length} open submissions` },
          { tool: "check_sla", label: "Checked SLA timers" },
          { tool: "list_actions", label: `Found ${pending} drafts awaiting approval` }
        ],
        content: `Here's your focus list, ${CURRENT_USER.name.split(" ")[0]}:

` + open.slice(0, 4).map((s, i) => {
          const h = hoursLeft(s.slaDueAt);
          return `${i + 1}. **${s.insuredName}**: score ${s.triage.score}, ${s.appetite.fit === "in" ? "in appetite" : s.appetite.fit}, ${h < 0 ? "**SLA breached**" : `${h}h to SLA`}`;
        }).join("\n") + `

You also have **${pending} agent drafts** waiting in Approvals.`
      };
    }
    if (has("coastal", "portfolio", "exposure", "accumulation", "how much", "total")) {
      const open = this.openSubs();
      const byState = /* @__PURE__ */ new Map();
      open.forEach((s) => byState.set(s.state, (byState.get(s.state) ?? 0) + s.tiv));
      return {
        steps: [{ tool: "portfolio_query", label: "Aggregated open pipeline exposure" }],
        content: `Open pipeline exposure by state:

| State | TIV / Exposure |
|---|---|
` + [...byState.entries()].sort((a, b) => b[1] - a[1]).map(([st, v]) => `| ${st} | ${usdM(v)} |`).join("\n") + `

Total: **${usdM(open.reduce((a, s) => a + s.tiv, 0))}** across ${open.length} submissions.`
      };
    }
    if (sub) {
      return {
        submission: sub,
        citations: [cite(sub), ...sub.documents.slice(1, 3).map((d) => ({ label: d.name, doc: d.name, submissionId: sub.id }))],
        steps: [{ tool: "get_submission", label: `Read ${sub.reference}` }, { tool: "summarise", label: "Summarised risk" }],
        content: `### ${sub.insuredName}
${sub.riskSummary.narrative}

**Strengths**
${sub.riskSummary.strengths.map((x) => `- ${x}`).join("\n")}

**Concerns**
${sub.riskSummary.concerns.map((x) => `- ${x}`).join("\n")}

Triage **${sub.triage.score}** \xB7 Appetite **${sub.appetite.fit}** \xB7 Target ${usd2(sub.targetPremium)}

Want me to prepare a quote, referral note or decline letter?`
      };
    }
    return {
      steps: [],
      content: `I can help you work your book. Try:

- *"What should I focus on today?"*
- *"Summarise Harborview Cold Storage"*
- *"Prepare a quote for Northwind Pharma"*
- *"Draft a decline letter for Bayou Petrochem"*
- *"What's missing on Lakeshore Logistics?"*
- *"Which submissions are at risk of breaching SLA?"*

Anything I draft (quotes, referral notes, letters, emails) waits for your one-click approval before it is sent.`
    };
  }
  /**
   * Layers attached files and web search on top of the intent plan:
   * extra tool steps up front, an extra paragraph, and web citations with a url.
   */
  withExtras(plan, raw, ctx, files) {
    if (!files.length && !ctx.webSearch)
      return plan;
    const sub = plan.submission ?? this.db.findSubmissionByText(raw) ?? (ctx.submissionId ? this.db.submissions.find((s) => s.id === ctx.submissionId) : void 0);
    const steps = [...plan.steps];
    const citations = [...plan.citations ?? []];
    const extra = [];
    const generic = plan.steps.length === 0;
    if (files.length) {
      steps.unshift(...files.map((f) => ({ tool: "read_attachment", label: `Read ${f.name}` })));
      citations.push(...files.map((f) => ({ label: f.name, doc: f.name })));
      const list = files.map((f) => `**${f.name}**`).join(", ");
      extra.push(generic ? `I read ${list}${sub ? ` in the context of **${sub.insuredName}**` : ""}. I can:

- Extract the fields (ACORD, SOV, loss runs) and compare them with ${sub ? "the submission" : "an existing submission"}
- Check the risk against your appetite guidelines
- Flag anything missing or inconsistent

What would you like me to do with ${files.length > 1 ? "them" : "it"}?` : `I also reviewed ${list}.`);
    }
    if (ctx.webSearch) {
      const query = sub ? `${sub.insuredName} ${sub.state}` : raw.slice(0, 80);
      steps.push({ tool: "web_search", label: `Searched the web for "${query}"` });
      citations.push({ label: `Web results: ${query}`, url: `https://www.bing.com/search?q=${encodeURIComponent(query)}` });
      extra.push(sub ? `**From the web** (verify before relying on it):

- Public information about **${sub.insuredName}** is consistent with the stated industry (${sub.industry}).
- No recent news of major losses, litigation or regulatory action turned up in the search.
- Open the web results below to review the sources.` : `**From the web:** I searched for "${query}". Open the web results below to review the sources, and verify anything before relying on it.`);
    }
    const content = (generic ? extra : [plan.content, ...extra]).join("\n\n");
    return __spreadProps(__spreadValues({}, plan), { steps, citations, content });
  }
  needSubmission(what) {
    const open = this.openSubs().slice(0, 4);
    return {
      steps: [],
      content: `Which submission should I ${what} for? For example:

${open.map((s) => `- ${s.insuredName} (${s.reference})`).join("\n")}`
    };
  }
  openSubs() {
    return this.db.submissions.filter((s) => !["bound", "declined"].includes(s.status));
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275MockAgentApi_BaseFactory;
      return function MockAgentApi_Factory(t) {
        return (\u0275MockAgentApi_BaseFactory || (\u0275MockAgentApi_BaseFactory = \u0275\u0275getInheritedFactory(_MockAgentApi)))(t || _MockAgentApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MockAgentApi, factory: _MockAgentApi.\u0275fac });
  }
};

// src/app/core/api/mock/mock-mailbox.api.ts
var MockMailboxApi = class _MockMailboxApi extends MailboxApi {
  constructor() {
    super(...arguments);
    this.db = inject(MockDb);
  }
  list() {
    return defer(() => respond([...this.db.mail].sort((a, b) => +new Date(b.receivedAt) - +new Date(a.receivedAt))));
  }
  get(id) {
    return defer(() => respond(this.db.mail.find((m) => m.id === id)));
  }
  markRead(id, isRead) {
    return defer(() => {
      const m = this.db.mail.find((x) => x.id === id);
      if (m)
        m.isRead = isRead;
      return respond(void 0, 80);
    });
  }
  /** Simulates the server-side ingestion pipeline, emitting progress per stage. */
  process(messageId) {
    return defer(() => {
      const mail = this.db.mail.find((m) => m.id === messageId);
      const seed = PENDING_EMAIL_SEEDS[messageId];
      const existing = mail.pipeline.submissionId ? this.db.submissions.find((s) => s.id === mail.pipeline.submissionId) : void 0;
      mail.pipeline.state = "processing";
      if (mail.pipeline.classification === "Other" || !seed && !existing) {
        return this.steps([
          ["received", `Picked up email from ${mail.from.name}`],
          ["classify", "Not a submission (newsletter or other). Skipped", void 0, "failed"]
        ]).pipe(tap({ complete: () => mail.pipeline.state = "not_submission" }));
      }
      const target = existing ?? buildSubmission(seed);
      const attachments = mail.attachments.length;
      return this.steps([
        ["received", `Picked up email with ${attachments} attachment(s)`],
        ["classify", `${target.isRenewal ? "Renewal" : "New Business"} \xB7 ${target.lob}`],
        ["extract", `Read ${target.documents.length} documents and captured ${target.extraction.fields.length} details`, { fields: target.extraction.fields.length }],
        ["enrich", `Mapped ${target.locationsCount} location(s) and added CAT scores & company details`],
        ["appetite", `${target.appetite.fit === "in" ? "In appetite" : target.appetite.fit === "borderline" ? "Borderline" : "Out of appetite"} \xB7 ${target.appetite.rules.filter((r) => r.result === "pass").length}/${target.appetite.rules.length} rules passed`],
        ["triage", `Triage score ${target.triage.score} (${target.triage.band}) \xB7 ${target.missingInfo.length} missing item(s)`],
        ["route", `Assigned to ${target.underwriter.name} \xB7 posted to Teams`, void 0, "done", target.id]
      ]).pipe(tap({
        complete: () => {
          if (!existing) {
            target.status = "new";
            this.db.submissions.unshift(target);
            this.db.nudges.unshift({
              id: uid("n"),
              type: "new_submission",
              severity: target.triage.band === "hot" ? "warning" : "info",
              title: `New submission triaged \u2013 ${target.insuredName}`,
              body: `Score ${target.triage.score} \xB7 ${target.appetite.fit === "in" ? "In appetite" : "Borderline"} \xB7 ${target.missingInfo.length} missing item(s).`,
              at: (/* @__PURE__ */ new Date()).toISOString(),
              read: false,
              submissionId: target.id,
              submissionRef: target.reference,
              deliveredVia: ["teams", "web"],
              suggestedAction: { label: "Open submission", kind: "open" }
            });
          }
          mail.pipeline = { state: "completed", submissionId: target.id, classification: target.isRenewal ? "Renewal" : "New Business", confidence: 0.97 };
          mail.categories = ["Sense: Processed"];
          mail.attachments.forEach((a) => {
            const n = a.name.toLowerCase();
            a.detectedType = n.includes("sov") ? "SOV" : n.includes("loss") ? "Loss Run" : n.includes("acord") ? "ACORD 125 / 140" : n.includes("app") ? "Supplemental App" : "Supporting doc";
          });
        }
      }));
    });
  }
  steps(defs) {
    return from(defs).pipe(concatMap(([stage, message, detail, status, submissionId]) => from([
      { stage, status: "running", message: "Working\u2026", at: (/* @__PURE__ */ new Date()).toISOString() },
      { stage, status: status ?? "done", message, detail, submissionId, at: (/* @__PURE__ */ new Date()).toISOString() }
    ]).pipe(concatMap((e, i) => of(e).pipe(delay(i === 0 ? 120 : 650 + Math.random() * 500))))));
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275MockMailboxApi_BaseFactory;
      return function MockMailboxApi_Factory(t) {
        return (\u0275MockMailboxApi_BaseFactory || (\u0275MockMailboxApi_BaseFactory = \u0275\u0275getInheritedFactory(_MockMailboxApi)))(t || _MockMailboxApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MockMailboxApi, factory: _MockMailboxApi.\u0275fac });
  }
};

// src/app/core/api/mock/mock-misc.api.ts
var MockDashboardApi = class _MockDashboardApi extends DashboardApi {
  constructor() {
    super(...arguments);
    this.db = inject(MockDb);
  }
  summary(range) {
    return defer(() => {
      const subs = this.db.submissions;
      const m = range === "7d" ? 0.3 : range === "30d" ? 1 : 2.8;
      const count = (st) => subs.filter((s) => st.includes(s.status)).length;
      const statusCounts = {};
      subs.forEach((s) => statusCounts[s.status] = (statusCounts[s.status] ?? 0) + 1);
      const byLobMap = /* @__PURE__ */ new Map();
      subs.forEach((s) => {
        const cur = byLobMap.get(s.lob) ?? { count: 0, premium: 0 };
        byLobMap.set(s.lob, { count: cur.count + 1, premium: cur.premium + s.targetPremium });
      });
      const open = subs.filter((s) => !["bound", "declined"].includes(s.status));
      const slaAtRisk = open.filter((s) => +new Date(s.slaDueAt) - Date.now() < 12 * 36e5).length;
      const scale = (n) => Math.round(n * m);
      const summary = {
        kpis: [
          { id: "received", label: "Submissions received", value: scale(142) + subs.length, format: "number", delta: 12.4, trend: [18, 22, 19, 27, 24, 31, 29, 34], goodWhen: "up" },
          { id: "quoted", label: "Quote ratio", value: 41.6, format: "percent", delta: 5.2, trend: [33, 35, 34, 38, 37, 40, 39, 41.6], goodWhen: "up" },
          { id: "tat", label: "Avg. time to quote", value: 19.4, format: "hours", delta: -38.1, trend: [42, 38, 33, 30, 27, 24, 21, 19.4], goodWhen: "down" },
          { id: "gwp", label: "Bound premium", value: scale(482e4), format: "currency", delta: 18.9, trend: [2.1, 2.6, 2.4, 3.1, 3.5, 3.9, 4.3, 4.8], goodWhen: "up" }
        ],
        funnel: [
          { stage: "Received", count: scale(142) + subs.length },
          { stage: "In appetite", count: scale(98) + count(["in_review", "quoted", "bound", "referred"]) },
          { stage: "Quoted", count: scale(59) + count(["quoted", "bound"]) },
          { stage: "Bound", count: scale(21) + count(["bound"]) }
        ],
        byLob: [...byLobMap.entries()].map(([lob, v]) => ({ lob, count: scale(v.count * 9), premium: v.premium * 9 * m })).sort((a, b) => b.count - a.count),
        appetiteMix: ["in", "borderline", "out"].map((fit) => ({ fit, count: scale(subs.filter((s) => s.appetite.fit === fit).length * 10) })),
        triageMix: ["hot", "warm", "cold"].map((band) => ({ band, count: scale(subs.filter((s) => s.triage.band === band).length * 10) })),
        weeklyVolume: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"].map((label, i) => ({
          label,
          received: Math.round((26 + i * 2.4 + Math.sin(i) * 5) * m),
          quoted: Math.round((10 + i * 1.6 + Math.cos(i) * 3) * m)
        })),
        statusCounts,
        slaAtRisk,
        automation: { autoExtracted: 96, avgExtractionConfidence: 0.93, hoursSaved: scale(186) }
      };
      return respond(summary, 450);
    });
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275MockDashboardApi_BaseFactory;
      return function MockDashboardApi_Factory(t) {
        return (\u0275MockDashboardApi_BaseFactory || (\u0275MockDashboardApi_BaseFactory = \u0275\u0275getInheritedFactory(_MockDashboardApi)))(t || _MockDashboardApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MockDashboardApi, factory: _MockDashboardApi.\u0275fac });
  }
};
var MockTeamsApi = class _MockTeamsApi extends TeamsApi {
  constructor() {
    super(...arguments);
    this.db = inject(MockDb);
  }
  chats() {
    return defer(() => respond(this.db.teams));
  }
  send(chatId, text) {
    return defer(() => {
      const msg = { id: uid("tm"), from: { name: CURRENT_USER.name, initials: CURRENT_USER.initials }, at: (/* @__PURE__ */ new Date()).toISOString(), text };
      const chat = this.db.teams.find((c) => c.id === chatId);
      chat?.messages.push(msg);
      if (chat) {
        chat.preview = text;
        chat.updatedAt = msg.at;
      }
      return respond(msg, 120);
    });
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275MockTeamsApi_BaseFactory;
      return function MockTeamsApi_Factory(t) {
        return (\u0275MockTeamsApi_BaseFactory || (\u0275MockTeamsApi_BaseFactory = \u0275\u0275getInheritedFactory(_MockTeamsApi)))(t || _MockTeamsApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MockTeamsApi, factory: _MockTeamsApi.\u0275fac });
  }
};
var MockSettingsApi = class _MockSettingsApi extends SettingsApi {
  constructor() {
    super(...arguments);
    this.db = inject(MockDb);
  }
  currentUser() {
    return respond(CURRENT_USER, 50);
  }
  integrations() {
    return defer(() => respond(this.db.integrations));
  }
  connect(id) {
    return defer(() => {
      const i = this.db.integrations.find((x) => x.id === id);
      Object.assign(i, { connected: true, health: "healthy", lastSyncAt: minutesAgo(0), account: i.account ?? "Connected account" });
      return respond(i, 900);
    });
  }
  disconnect(id) {
    return defer(() => {
      const i = this.db.integrations.find((x) => x.id === id);
      Object.assign(i, { connected: false, health: "disconnected" });
      return respond(i, 400);
    });
  }
  guidelines() {
    return defer(() => respond(this.db.guidelines));
  }
  updateGuideline(g) {
    return defer(() => {
      const i = this.db.guidelines.findIndex((x) => x.id === g.id);
      if (i >= 0)
        this.db.guidelines[i] = structuredClone(g);
      else
        this.db.guidelines.push(structuredClone(g));
      return respond(g, 150);
    });
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275MockSettingsApi_BaseFactory;
      return function MockSettingsApi_Factory(t) {
        return (\u0275MockSettingsApi_BaseFactory || (\u0275MockSettingsApi_BaseFactory = \u0275\u0275getInheritedFactory(_MockSettingsApi)))(t || _MockSettingsApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MockSettingsApi, factory: _MockSettingsApi.\u0275fac });
  }
};

// src/app/core/api/mock/mock-nudges.api.ts
var MockNudgesApi = class _MockNudgesApi extends NudgesApi {
  constructor() {
    super(...arguments);
    this.db = inject(MockDb);
    this.poolIndex = 0;
    this.live$ = interval(environment.mock.nudgeIntervalMs).pipe(map(() => {
      const tpl = LIVE_NUDGE_POOL[this.poolIndex++ % LIVE_NUDGE_POOL.length];
      return __spreadProps(__spreadValues({}, tpl), { id: uid("n"), at: (/* @__PURE__ */ new Date()).toISOString(), read: false });
    }), tap((n) => this.db.nudges.unshift(n)), share());
  }
  list() {
    return defer(() => respond(this.db.nudges));
  }
  stream() {
    return this.live$;
  }
  markRead(id) {
    return defer(() => {
      const n = this.db.nudges.find((x) => x.id === id);
      if (n)
        n.read = true;
      return respond(void 0, 60);
    });
  }
  markAllRead() {
    return defer(() => {
      this.db.nudges.forEach((n) => n.read = true);
      return respond(void 0, 60);
    });
  }
  rules() {
    return defer(() => respond(this.db.nudgeRules));
  }
  updateRule(rule) {
    return defer(() => {
      const i = this.db.nudgeRules.findIndex((r) => r.id === rule.id);
      this.db.nudgeRules[i] = structuredClone(rule);
      return respond(rule, 120);
    });
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275MockNudgesApi_BaseFactory;
      return function MockNudgesApi_Factory(t) {
        return (\u0275MockNudgesApi_BaseFactory || (\u0275MockNudgesApi_BaseFactory = \u0275\u0275getInheritedFactory(_MockNudgesApi)))(t || _MockNudgesApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MockNudgesApi, factory: _MockNudgesApi.\u0275fac });
  }
};

// src/app/core/api/mock/mock-submissions.api.ts
var MockSubmissionsApi = class _MockSubmissionsApi extends SubmissionsApi {
  constructor() {
    super(...arguments);
    this.db = inject(MockDb);
  }
  list(q) {
    return defer(() => {
      let items = this.db.submissions.map((s) => this.db.toListItem(s));
      const search = q.search?.trim().toLowerCase();
      if (search) {
        items = items.filter((s) => [s.insuredName, s.reference, s.broker.name, s.broker.agency, s.lob, s.state].some((v) => v.toLowerCase().includes(search)));
      }
      if (q.status && q.status !== "all")
        items = items.filter((s) => s.status === q.status);
      if (q.lob && q.lob !== "all")
        items = items.filter((s) => s.lob === q.lob);
      if (q.appetite && q.appetite !== "all")
        items = items.filter((s) => s.appetiteFit === q.appetite);
      if (q.assignedToMe)
        items = items.filter((s) => s.underwriter.id === CURRENT_USER.id);
      const sort = q.sort ?? { field: "receivedAt", dir: "desc" };
      items.sort((a, b) => {
        const av = a[sort.field];
        const bv = b[sort.field];
        const r = av > bv ? 1 : av < bv ? -1 : 0;
        return sort.dir === "asc" ? r : -r;
      });
      const page = q.page ?? 1;
      const pageSize = q.pageSize ?? 50;
      return respond({ items: items.slice((page - 1) * pageSize, page * pageSize), total: items.length, page, pageSize });
    });
  }
  get(id) {
    return defer(() => respond(this.db.submission(id)));
  }
  updateStatus(id, status, note) {
    return defer(() => {
      const s = this.db.submission(id);
      s.status = status;
      s.timeline.unshift({
        id: uid("t"),
        at: (/* @__PURE__ */ new Date()).toISOString(),
        channel: "web",
        actor: CURRENT_USER.name,
        kind: "status",
        text: `Status changed to ${status.replace("_", " ")}${note ? ` \u2014 ${note}` : ""}`
      });
      return respond(s);
    });
  }
  updateField(id, key, value) {
    return defer(() => {
      const s = this.db.submission(id);
      const f = s.extraction.fields.find((x) => x.key === key);
      if (f) {
        f.value = value;
        f.edited = true;
        f.confidence = 1;
      }
      return respond(s);
    });
  }
  resolveMissingInfo(id, missingId) {
    return defer(() => {
      const s = this.db.submission(id);
      const m = s.missingInfo.find((x) => x.id === missingId);
      if (m)
        m.resolved = true;
      return respond(s);
    });
  }
  addNote(id, text) {
    return defer(() => {
      const s = this.db.submission(id);
      s.timeline.unshift({ id: uid("t"), at: (/* @__PURE__ */ new Date()).toISOString(), channel: "web", actor: CURRENT_USER.name, kind: "note", text });
      return respond(s);
    });
  }
  static {
    this.\u0275fac = /* @__PURE__ */ (() => {
      let \u0275MockSubmissionsApi_BaseFactory;
      return function MockSubmissionsApi_Factory(t) {
        return (\u0275MockSubmissionsApi_BaseFactory || (\u0275MockSubmissionsApi_BaseFactory = \u0275\u0275getInheritedFactory(_MockSubmissionsApi)))(t || _MockSubmissionsApi);
      };
    })();
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MockSubmissionsApi, factory: _MockSubmissionsApi.\u0275fac });
  }
};

// src/app/core/api/api.providers.ts
function provideApis(useMock = environment.useMockApi) {
  return [
    { provide: SubmissionsApi, useClass: useMock ? MockSubmissionsApi : HttpSubmissionsApi },
    { provide: MailboxApi, useClass: useMock ? MockMailboxApi : HttpMailboxApi },
    { provide: NudgesApi, useClass: useMock ? MockNudgesApi : HttpNudgesApi },
    { provide: ActionsApi, useClass: useMock ? MockActionsApi : HttpActionsApi },
    { provide: AgentApi, useClass: useMock ? MockAgentApi : HttpAgentApi },
    { provide: TeamsApi, useClass: useMock ? MockTeamsApi : HttpTeamsApi },
    { provide: DashboardApi, useClass: useMock ? MockDashboardApi : HttpDashboardApi },
    { provide: SettingsApi, useClass: useMock ? MockSettingsApi : HttpSettingsApi }
  ];
}

// src/app/core/auth/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const auth = inject(AuthService);
  const isGraph = req.url.startsWith(environment.microsoft.graphBaseUrl);
  const isApi = req.url.startsWith(environment.apiBaseUrl);
  if (!isGraph && !isApi)
    return next(req);
  return from(isGraph ? auth.getGraphToken() : auth.getApiToken()).pipe(switchMap((token) => next(token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}`, "X-Tenant-Id": environment.tenant.id } }) : req.clone({ setHeaders: { "X-Tenant-Id": environment.tenant.id } }))));
};

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding(), withInMemoryScrolling({ scrollPositionRestoration: "top", anchorScrolling: "enabled" })),
    provideHttpClient(withInterceptors([authInterceptor])),
    // Mock vs. real backend is decided here (see environment.useMockApi)
    provideApis()
  ]
};

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  static {
    this.\u0275fac = function AppComponent_Factory(t) {
      return new (t || _AppComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "router-outlet");
      }
    }, dependencies: [RouterOutlet], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 10 });
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
//# sourceMappingURL=main-UXLGDX3Z.js.map
