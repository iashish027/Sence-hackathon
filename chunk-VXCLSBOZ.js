import {
  ICONS,
  NudgeCenterStore
} from "./chunk-TOO66MYD.js";
import {
  ApprovalsStore
} from "./chunk-CUOWKMJZ.js";
import {
  ToastService
} from "./chunk-2WDW2IRU.js";
import {
  ChannelPillComponent
} from "./chunk-YEC4QQEV.js";
import {
  AgoPipe,
  NudgesApi
} from "./chunk-6XHDBENQ.js";
import {
  Router,
  RouterLink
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
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-7TRY75ZQ.js";

// src/app/features/nudges/nudges.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _c0 = (a0) => ["/app/submissions", a0];
function NudgesComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 4);
    \u0275\u0275element(1, "i", 30);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r0.criticalCount(), " critical");
  }
}
function NudgesComponent_For_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function NudgesComponent_For_16_Template_button_click_0_listener() {
      const f_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.active.set(f_r3.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 32);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r0.active() === f_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", f_r3.label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.counts()[f_r3.id]);
  }
}
function NudgesComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275element(1, "div", 33)(2, "div", 33)(3, "div", 33);
    \u0275\u0275elementEnd();
  }
}
function NudgesComponent_Conditional_22_For_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 42);
  }
}
function NudgesComponent_Conditional_22_For_1_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "sense-channel", 48);
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    \u0275\u0275property("channel", c_r4);
  }
}
function NudgesComponent_Conditional_22_For_1_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 49);
    \u0275\u0275element(1, "i", 54);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c0, n_r5.submissionId));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r5.submissionRef);
  }
}
function NudgesComponent_Conditional_22_For_1_Conditional_21_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 56);
    \u0275\u0275text(1, "Preparing\u2026 ");
  }
}
function NudgesComponent_Conditional_22_For_1_Conditional_21_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 38);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    const sa_r7 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", sa_r7.kind === "open" ? "bi-box-arrow-up-right" : "bi-stars");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", sa_r7.label, " ");
  }
}
function NudgesComponent_Conditional_22_For_1_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 55);
    \u0275\u0275listener("click", function NudgesComponent_Conditional_22_For_1_Conditional_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const n_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.runSuggested(n_r5));
    });
    \u0275\u0275template(1, NudgesComponent_Conditional_22_For_1_Conditional_21_Conditional_1_Template, 2, 0)(2, NudgesComponent_Conditional_22_For_1_Conditional_21_Conditional_2_Template, 2, 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r5 = \u0275\u0275nextContext().$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", ctx_r0.busyId() === n_r5.id);
    \u0275\u0275advance();
    \u0275\u0275conditional(1, ctx_r0.busyId() === n_r5.id ? 1 : 2);
  }
}
function NudgesComponent_Conditional_22_For_1_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275listener("click", function NudgesComponent_Conditional_22_For_1_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const n_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.store.markRead(n_r5.id));
    });
    \u0275\u0275element(1, "i", 58);
    \u0275\u0275elementEnd();
  }
}
function NudgesComponent_Conditional_22_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article", 36)(1, "span", 37);
    \u0275\u0275element(2, "i", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 39)(4, "div", 40)(5, "div", 41);
    \u0275\u0275template(6, NudgesComponent_Conditional_22_For_1_Conditional_6_Template, 1, 0, "span", 42);
    \u0275\u0275elementStart(7, "span", 43);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "span", 44);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "ago");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "p", 45);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 46)(15, "span", 47);
    \u0275\u0275text(16, "Delivered via");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(17, NudgesComponent_Conditional_22_For_1_For_18_Template, 1, 1, "sense-channel", 48, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(19, NudgesComponent_Conditional_22_For_1_Conditional_19_Template, 3, 4, "a", 49);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 50);
    \u0275\u0275template(21, NudgesComponent_Conditional_22_For_1_Conditional_21_Template, 3, 2, "button", 51);
    \u0275\u0275elementStart(22, "div", 52);
    \u0275\u0275template(23, NudgesComponent_Conditional_22_For_1_Conditional_23_Template, 2, 0, "button", 53);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_20_0;
    const n_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("unread", !n_r5.read);
    \u0275\u0275property("ngClass", "sev-" + n_r5.severity);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.icons[n_r5.type]);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(6, !n_r5.read ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(11, 11, n_r5.at));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(n_r5.body);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(n_r5.deliveredVia);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(19, n_r5.submissionId ? 19 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(21, (tmp_20_0 = n_r5.suggestedAction) ? 21 : -1, tmp_20_0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(23, !n_r5.read ? 23 : -1);
  }
}
function NudgesComponent_Conditional_22_ForEmpty_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "i", 59);
    \u0275\u0275text(2, "No nudges here. You're all caught up.");
    \u0275\u0275elementEnd();
  }
}
function NudgesComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, NudgesComponent_Conditional_22_For_1_Template, 24, 13, "article", 34, _forTrack0, false, NudgesComponent_Conditional_22_ForEmpty_2_Template, 3, 0, "div", 35);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.items());
  }
}
function NudgesComponent_For_31_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 65);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xB7 ", r_r10.threshold, "");
  }
}
function NudgesComponent_For_31_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 68);
    \u0275\u0275listener("click", function NudgesComponent_For_31_For_10_Template_button_click_0_listener() {
      const c_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const r_r10 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleChannel(r_r10, c_r12.id));
    });
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r12 = ctx.$implicit;
    const r_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("on", r_r10.channels.includes(c_r12.id));
    \u0275\u0275property("disabled", !r_r10.enabled)("title", c_r12.label);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", c_r12.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", c_r12.label, " ");
  }
}
function NudgesComponent_For_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 60)(1, "div", 61)(2, "span", 62);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 63);
    \u0275\u0275listener("click", function NudgesComponent_For_31_Template_button_click_4_listener() {
      const r_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleRule(r_r10));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 64);
    \u0275\u0275text(6);
    \u0275\u0275template(7, NudgesComponent_For_31_Conditional_7_Template, 2, 1, "span", 65);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 66);
    \u0275\u0275repeaterCreate(9, NudgesComponent_For_31_For_10_Template, 3, 6, "button", 67, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r10 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("off", !r_r10.enabled);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r10.name);
    \u0275\u0275advance();
    \u0275\u0275classProp("on", r_r10.enabled);
    \u0275\u0275attribute("aria-label", "Toggle " + r_r10.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", r_r10.description, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(7, r_r10.threshold ? 7 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r0.channels);
  }
}
function NudgesComponent_ForEmpty_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20);
    \u0275\u0275element(1, "div", 69)(2, "div", 69);
    \u0275\u0275elementEnd();
  }
}
var FILTERS = [
  { id: "all", label: "All", types: null },
  { id: "sla", label: "SLA", types: ["sla_breach", "sla_risk"] },
  { id: "referral", label: "Referrals", types: ["pending_referral"] },
  { id: "broker", label: "Broker follow-ups", types: ["broker_follow_up"] },
  { id: "renewal", label: "Renewals", types: ["renewal_reminder"] },
  { id: "status", label: "Status changes", types: ["status_change", "approval_needed"] },
  { id: "new", label: "New submissions", types: ["new_submission"] }
];
var NudgesComponent = class _NudgesComponent {
  constructor() {
    this.store = inject(NudgeCenterStore);
    this.api = inject(NudgesApi);
    this.approvals = inject(ApprovalsStore);
    this.toast = inject(ToastService);
    this.router = inject(Router);
    this.icons = ICONS;
    this.filters = FILTERS;
    this.channels = [
      { id: "teams", label: "Teams", icon: "bi-microsoft-teams" },
      { id: "outlook", label: "Outlook", icon: "bi-microsoft" },
      { id: "web", label: "Sense", icon: "bi-window" }
    ];
    this.active = signal("all");
    this.unreadOnly = signal(false);
    this.rules = signal([]);
    this.busyId = signal(null);
    this.counts = computed(() => {
      const list = this.store.nudges();
      const out = {};
      for (const f of FILTERS)
        out[f.id] = f.types ? list.filter((n) => f.types.includes(n.type)).length : list.length;
      return out;
    });
    this.items = computed(() => {
      const f = FILTERS.find((x) => x.id === this.active());
      return this.store.nudges().filter((n) => !f.types || f.types.includes(n.type)).filter((n) => !this.unreadOnly() || !n.read);
    });
    this.criticalCount = computed(() => this.store.nudges().filter((n) => n.severity === "critical" && !n.read).length);
  }
  ngOnInit() {
    this.api.rules().subscribe((r) => this.rules.set(r));
  }
  runSuggested(n) {
    const sa = n.suggestedAction;
    if (!sa)
      return;
    this.store.markRead(n.id);
    if (sa.kind === "open") {
      if (n.submissionId)
        this.router.navigate(["/app/submissions", n.submissionId]);
      else if (n.type === "approval_needed")
        this.router.navigateByUrl("/app/approvals");
      else if (n.type === "new_submission")
        this.router.navigateByUrl("/app/inbox");
      else
        this.router.navigateByUrl("/app/dashboard");
      return;
    }
    if (!n.submissionId)
      return;
    this.busyId.set(n.id);
    this.approvals.request(sa.kind, n.submissionId, "web").subscribe({
      next: (a) => {
        this.busyId.set(null);
        this.toast.success("Draft ready for approval", `${a.title}: review it in Approvals.`);
        this.router.navigateByUrl("/app/approvals");
      },
      error: () => {
        this.busyId.set(null);
        this.toast.error("Sense could not prepare the draft");
      }
    });
  }
  toggleRule(rule) {
    this.saveRule(__spreadProps(__spreadValues({}, rule), { enabled: !rule.enabled }));
  }
  toggleChannel(rule, ch) {
    const channels = rule.channels.includes(ch) ? rule.channels.filter((c) => c !== ch) : [...rule.channels, ch];
    this.saveRule(__spreadProps(__spreadValues({}, rule), { channels }));
  }
  saveRule(rule) {
    this.rules.update((l) => l.map((r) => r.id === rule.id ? rule : r));
    this.api.updateRule(rule).subscribe();
  }
  static {
    this.\u0275fac = function NudgesComponent_Factory(t) {
      return new (t || _NudgesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NudgesComponent, selectors: [["sense-nudges"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 60, vars: 6, consts: [[1, "page"], [1, "page-header"], [1, "subtitle"], [1, "row"], [1, "pill", "pill-danger"], [1, "btn", 3, "click", "disabled"], [1, "bi", "bi-check2-all"], [1, "layout"], [1, "col", "gap-16", "min0"], [1, "row", "wrap", "gap-8"], [1, "chip", 3, "active"], [1, "row", "ml-auto", "small", "muted", "unread-toggle"], ["aria-label", "Unread only", 1, "switch", 3, "click"], [1, "card"], [1, "card-body", "col", "gap-12"], [1, "col", "gap-16"], [1, "card-header"], [1, "bi", "bi-sliders"], [1, "rules"], [1, "rule", 3, "off"], [1, "card-body", "col", "gap-8"], [1, "bi", "bi-broadcast"], [1, "card-body", "col", "gap-12", "small"], [1, "how"], [1, "hi", "pill-primary"], [1, "bi", "bi-lightning-charge"], [1, "hi", "pill-teams"], [1, "bi", "bi-microsoft-teams"], [1, "hi", "pill-outlook"], [1, "bi", "bi-microsoft"], [1, "bi", "bi-alarm-fill"], [1, "chip", 3, "click"], [1, "count"], [1, "skeleton", 2, "height", "56px"], [1, "nudge", "fade-up", 3, "unread", "ngClass"], [1, "empty"], [1, "nudge", "fade-up", 3, "ngClass"], [1, "ic"], [1, "bi", 3, "ngClass"], [1, "grow", "min0"], [1, "row-between", "wrap"], [1, "row", "gap-8", "min0"], ["title", "Unread", 1, "dot"], [1, "strong"], [1, "xs", "faint", "nowrap"], [1, "small", "muted", "mt-4"], [1, "row", "wrap", "gap-8", "mt-8"], [1, "xs", "faint"], [3, "channel"], [1, "xs", "ref", 3, "routerLink"], [1, "acts"], [1, "btn", "btn-soft", "btn-sm", 3, "disabled"], [1, "row", "gap-4"], ["title", "Mark read", 1, "btn", "btn-ghost", "btn-sm", "btn-icon"], [1, "bi", "bi-folder2-open"], [1, "btn", "btn-soft", "btn-sm", 3, "click", "disabled"], [1, "bi", "bi-arrow-repeat", "spin"], ["title", "Mark read", 1, "btn", "btn-ghost", "btn-sm", "btn-icon", 3, "click"], [1, "bi", "bi-check2"], [1, "bi", "bi-bell-slash"], [1, "rule"], [1, "row-between"], [1, "strong", "small"], [1, "switch", 3, "click"], [1, "xs", "muted", "mt-4"], [1, "faint"], [1, "row", "gap-4", "mt-8"], [1, "ch-toggle", 3, "on", "disabled", "title"], [1, "ch-toggle", 3, "click", "disabled", "title"], [1, "skeleton", 2, "height", "48px"]], template: function NudgesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1");
        \u0275\u0275text(4, "Nudges");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p", 2);
        \u0275\u0275text(6, " Proactive alerts Sense raises for you: SLA breaches, referrals, broker follow-ups, renewals and status changes. ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "div", 3);
        \u0275\u0275template(8, NudgesComponent_Conditional_8_Template, 3, 1, "span", 4);
        \u0275\u0275elementStart(9, "button", 5);
        \u0275\u0275listener("click", function NudgesComponent_Template_button_click_9_listener() {
          return ctx.store.markAllRead();
        });
        \u0275\u0275element(10, "i", 6);
        \u0275\u0275text(11, "Mark all read ");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(12, "div", 7)(13, "section", 8)(14, "div", 9);
        \u0275\u0275repeaterCreate(15, NudgesComponent_For_16_Template, 4, 4, "button", 10, _forTrack0);
        \u0275\u0275elementStart(17, "label", 11)(18, "button", 12);
        \u0275\u0275listener("click", function NudgesComponent_Template_button_click_18_listener() {
          return ctx.unreadOnly.set(!ctx.unreadOnly());
        });
        \u0275\u0275elementEnd();
        \u0275\u0275text(19, " Unread only ");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 13);
        \u0275\u0275template(21, NudgesComponent_Conditional_21_Template, 4, 0, "div", 14)(22, NudgesComponent_Conditional_22_Template, 3, 1);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "aside", 15)(24, "div", 13)(25, "div", 16)(26, "h3");
        \u0275\u0275element(27, "i", 17);
        \u0275\u0275text(28, "Delivery rules");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "div", 18);
        \u0275\u0275repeaterCreate(30, NudgesComponent_For_31_Template, 11, 8, "div", 19, _forTrack0, false, NudgesComponent_ForEmpty_32_Template, 3, 0, "div", 20);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(33, "div", 13)(34, "div", 16)(35, "h3");
        \u0275\u0275element(36, "i", 21);
        \u0275\u0275text(37, "How nudges reach you");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(38, "div", 22)(39, "div", 23)(40, "span", 24);
        \u0275\u0275element(41, "i", 25);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "div")(43, "b");
        \u0275\u0275text(44, "In Sense:");
        \u0275\u0275elementEnd();
        \u0275\u0275text(45, " nudges appear here and in the bell the moment something needs your attention.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(46, "div", 23)(47, "span", 26);
        \u0275\u0275element(48, "i", 27);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "div")(50, "b");
        \u0275\u0275text(51, "Teams:");
        \u0275\u0275elementEnd();
        \u0275\u0275text(52, " Sense messages you with one-click buttons to approve, prepare or open.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(53, "div", 23)(54, "span", 28);
        \u0275\u0275element(55, "i", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "div")(57, "b");
        \u0275\u0275text(58, "Outlook:");
        \u0275\u0275elementEnd();
        \u0275\u0275text(59, " summary emails and reminders in the broker's original thread.");
        \u0275\u0275elementEnd()()()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275conditional(8, ctx.criticalCount() > 0 ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", ctx.store.unreadCount() === 0);
        \u0275\u0275advance(6);
        \u0275\u0275repeater(ctx.filters);
        \u0275\u0275advance(3);
        \u0275\u0275classProp("on", ctx.unreadOnly());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(21, ctx.store.loading() ? 21 : 22);
        \u0275\u0275advance(9);
        \u0275\u0275repeater(ctx.rules());
      }
    }, dependencies: [NgClass, RouterLink, AgoPipe, ChannelPillComponent], styles: ["\n\n.layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 340px;\n  gap: 20px;\n  align-items: start;\n}\n@media (max-width: 1100px) {\n  .layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.min0[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.nowrap[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.gap-8[_ngcontent-%COMP%] {\n  gap: 8px;\n}\n.unread-toggle[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.nudge[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  padding: 16px 18px;\n  border-bottom: 1px solid var(--border);\n  border-left: 3px solid transparent;\n}\n.nudge[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.nudge.unread[_ngcontent-%COMP%] {\n  background: #fcfbff;\n}\n.nudge.sev-critical[_ngcontent-%COMP%] {\n  border-left-color: var(--danger);\n}\n.nudge.sev-critical[_ngcontent-%COMP%]   .ic[_ngcontent-%COMP%] {\n  background: var(--danger-50);\n  color: var(--danger);\n}\n.nudge.sev-warning[_ngcontent-%COMP%] {\n  border-left-color: var(--warning);\n}\n.nudge.sev-warning[_ngcontent-%COMP%]   .ic[_ngcontent-%COMP%] {\n  background: var(--warning-50);\n  color: var(--warning);\n}\n.nudge.sev-info[_ngcontent-%COMP%]   .ic[_ngcontent-%COMP%] {\n  background: var(--info-50);\n  color: var(--info);\n}\n.nudge.sev-success[_ngcontent-%COMP%]   .ic[_ngcontent-%COMP%] {\n  background: var(--success-50);\n  color: var(--success);\n}\n.ic[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 16px;\n  flex-shrink: 0;\n  background: var(--surface-3);\n}\n.dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--primary);\n  flex-shrink: 0;\n}\n.ref[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px;\n  border-radius: 6px;\n  background: var(--surface-3);\n  color: var(--text-2);\n}\n.ref[_ngcontent-%COMP%]:hover {\n  color: var(--primary);\n  text-decoration: none;\n}\n.acts[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 6px;\n  flex-shrink: 0;\n}\n@media (max-width: 720px) {\n  .nudge[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .acts[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    width: 100%;\n  }\n}\n.rules[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.rule[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  border-bottom: 1px solid var(--border);\n}\n.rule[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.rule.off[_ngcontent-%COMP%] {\n  opacity: 0.6;\n}\n.ch-toggle[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 24px;\n  padding: 0 8px;\n  border-radius: 6px;\n  border: 1px solid var(--border);\n  background: var(--surface);\n  color: var(--text-3);\n  font-size: 11.5px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.ch-toggle.on[_ngcontent-%COMP%] {\n  background: var(--primary-50);\n  border-color: var(--primary-200);\n  color: var(--primary);\n}\n.ch-toggle[_ngcontent-%COMP%]:disabled {\n  cursor: not-allowed;\n}\n.how[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n  color: var(--text-2);\n}\n.hi[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n/*# sourceMappingURL=nudges.component-2HP5L32H.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NudgesComponent, { className: "NudgesComponent", filePath: "src/app/features/nudges/nudges.component.ts", lineNumber: 36 });
})();
export {
  NudgesComponent
};
//# sourceMappingURL=chunk-VXCLSBOZ.js.map
