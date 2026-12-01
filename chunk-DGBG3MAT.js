import {
  ICONS,
  NudgeCenterStore
} from "./chunk-TOO66MYD.js";
import {
  SensePanelService,
  SessionStore
} from "./chunk-SNNTU25B.js";
import {
  BarChartComponent,
  DonutComponent,
  FunnelComponent,
  SparklineComponent
} from "./chunk-4CS72IVH.js";
import {
  ApprovalsStore
} from "./chunk-CUOWKMJZ.js";
import "./chunk-2WDW2IRU.js";
import {
  ACTION_META,
  APPETITE_META,
  AppetitePillComponent,
  BAND_META,
  ChannelPillComponent,
  SlaBadgeComponent,
  StatusPillComponent,
  TriageBadgeComponent
} from "./chunk-YEC4QQEV.js";
import {
  AgoPipe,
  DashboardApi,
  MailboxApi,
  MoneyPipe,
  SubmissionsApi
} from "./chunk-6XHDBENQ.js";
import {
  Router,
  RouterLink
} from "./chunk-GVTWDDCV.js";
import {
  NgClass,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate3,
  ɵɵtextInterpolate6
} from "./chunk-7TRY75ZQ.js";

// src/app/features/dashboard/dashboard.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.lob;
var _c0 = () => ["7d", "30d", "90d"];
var _c1 = () => [];
var _c2 = () => [1, 2, 3, 4];
var _c3 = (a0) => ["/app/submissions", a0];
var _c4 = () => ["/app/nudges"];
var _c5 = () => ({ key: "received", label: "Received", color: "#c9c3fb" });
var _c6 = () => ({ key: "quoted", label: "Quoted", color: "#5245e4" });
var _c7 = (a0, a1) => [a0, a1];
var _c8 = (a0) => ({ id: a0 });
function DashboardComponent_For_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 61);
    \u0275\u0275listener("click", function DashboardComponent_For_12_Template_button_click_0_listener() {
      const r_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setRange(r_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.range() === r_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r2 === "7d" ? "7 days" : r_r2 === "30d" ? "30 days" : "90 days");
  }
}
function DashboardComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "b", 62);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275text(2, " has breached its SLA. ");
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.breached()[0].insuredName);
  }
}
function DashboardComponent_Conditional_42_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 63)(1, "div", 64)(2, "span", 65);
    \u0275\u0275element(3, "i", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 67);
    \u0275\u0275element(5, "i", 66);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 68);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 64)(10, "span", 69);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "sense-sparkline", 70);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const k_r4 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r2.kpiIcon(k_r4.id));
    \u0275\u0275advance();
    \u0275\u0275classProp("good", ctx_r2.isGood(k_r4))("bad", !ctx_r2.isGood(k_r4));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", k_r4.delta >= 0 ? "bi-arrow-up-right" : "bi-arrow-down-right");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", k_r4.delta > 0 ? "+" : "", "", k_r4.delta.toFixed(1), "% ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.formatKpi(k_r4));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(k_r4.label);
    \u0275\u0275advance();
    \u0275\u0275property("data", k_r4.trend)("width", 90)("height", 28)("color", ctx_r2.isGood(k_r4) ? "#12a46b" : "#e5484d");
  }
}
function DashboardComponent_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DashboardComponent_Conditional_42_For_1_Template, 13, 14, "div", 63, _forTrack0);
  }
  if (rf & 2) {
    \u0275\u0275repeater(ctx.kpis);
  }
}
function DashboardComponent_Conditional_43_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71);
    \u0275\u0275element(1, "div", 72);
    \u0275\u0275elementEnd();
  }
}
function DashboardComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DashboardComponent_Conditional_43_For_1_Template, 2, 0, "div", 71, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c2));
  }
}
function DashboardComponent_Conditional_70_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 73);
    \u0275\u0275element(2, "div", 74);
    \u0275\u0275elementEnd()();
  }
}
function DashboardComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DashboardComponent_Conditional_70_For_1_Template, 3, 0, "tr", null, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c2));
  }
}
function DashboardComponent_For_72_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 75);
    \u0275\u0275listener("click", function DashboardComponent_For_72_Template_tr_click_0_listener() {
      const s_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.open(s_r6.id));
    });
    \u0275\u0275elementStart(1, "td")(2, "div", 14);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 76);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275element(7, "sense-triage", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275element(9, "sense-appetite", 78);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275element(11, "sense-status", 79);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 80);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275element(16, "sense-sla", 81);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r6 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r6.insuredName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", s_r6.lob, " \xB7 ", s_r6.state, " \xB7 ", s_r6.broker.agency, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("score", s_r6.triageScore)("band", s_r6.triageBand);
    \u0275\u0275advance(2);
    \u0275\u0275property("fit", s_r6.appetiteFit);
    \u0275\u0275advance(2);
    \u0275\u0275property("status", s_r6.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(14, 11, s_r6.tiv, "compact"));
    \u0275\u0275advance(3);
    \u0275\u0275property("dueAt", s_r6.slaDueAt)("closed", s_r6.status === "quoted");
  }
}
function DashboardComponent_For_82_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 66);
  }
  if (rf & 2) {
    const c_r9 = ctx.$implicit;
    \u0275\u0275property("ngClass", c_r9 === "teams" ? "bi-microsoft-teams" : c_r9 === "outlook" ? "bi-microsoft" : "bi-window");
  }
}
function DashboardComponent_For_82_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 82);
    \u0275\u0275listener("click", function DashboardComponent_For_82_Template_a_click_0_listener() {
      const n_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.nudges.markRead(n_r8.id));
    });
    \u0275\u0275elementStart(1, "span", 83);
    \u0275\u0275element(2, "i", 66);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 13)(4, "span", 84);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 85);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "ago");
    \u0275\u0275repeaterCreate(9, DashboardComponent_For_82_For_10_Template, 1, 1, "i", 66, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const n_r8 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", n_r8.submissionId ? \u0275\u0275pureFunction1(9, _c3, n_r8.submissionId) : \u0275\u0275pureFunction0(11, _c4));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "sev-" + n_r8.severity);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.icons[n_r8.type]);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("unread", !n_r8.read);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r8.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind1(8, 7, n_r8.at), " \xB7 ");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(n_r8.deliveredVia);
  }
}
function DashboardComponent_Conditional_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "sense-bar-chart", 44);
  }
  if (rf & 2) {
    \u0275\u0275property("data", ctx.weeklyVolume)("series", \u0275\u0275pureFunction2(4, _c7, \u0275\u0275pureFunction0(2, _c5), \u0275\u0275pureFunction0(3, _c6)));
  }
}
function DashboardComponent_Conditional_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 86);
  }
}
function DashboardComponent_Conditional_100_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "sense-funnel", 46);
  }
  if (rf & 2) {
    \u0275\u0275property("data", ctx.funnel);
  }
}
function DashboardComponent_Conditional_101_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 87);
  }
}
function DashboardComponent_Conditional_102_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 47)(1, "div")(2, "div", 42);
    \u0275\u0275text(3, "Auto-extracted");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 14);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "div", 42);
    \u0275\u0275text(8, "Avg. confidence");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 14);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div")(12, "div", 42);
    \u0275\u0275text(13, "UW hours saved");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 14);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r10 = ctx;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", s_r10.automation.autoExtracted, "%");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", (s_r10.automation.avgExtractionConfidence * 100).toFixed(0), "%");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("", s_r10.automation.hoursSaved, "h");
  }
}
function DashboardComponent_Conditional_110_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "sense-donut", 50);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("segments", ctx_r2.appetiteSegments());
  }
}
function DashboardComponent_Conditional_111_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 88);
  }
}
function DashboardComponent_Conditional_118_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "sense-donut", 52);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("segments", ctx_r2.triageSegments());
  }
}
function DashboardComponent_Conditional_119_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 88);
  }
}
function DashboardComponent_For_127_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 55)(1, "div", 89)(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 90);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 91);
    \u0275\u0275element(7, "span");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(l_r11.lob);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r11.count);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", l_r11.count / ctx_r2.lobMax() * 100, "%");
  }
}
function DashboardComponent_For_138_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 59)(1, "span", 92);
    \u0275\u0275element(2, "i", 66);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 93);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 94);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 95);
    \u0275\u0275element(9, "sense-channel", 96);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "ago");
    \u0275\u0275elementStart(12, "span", 97);
    \u0275\u0275text(13, "Review ");
    \u0275\u0275element(14, "i", 32);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const a_r12 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("queryParams", \u0275\u0275pureFunction1(11, _c8, a_r12.id));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.actionMeta[a_r12.kind].pill);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.actionMeta[a_r12.kind].icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.actionMeta[a_r12.kind].label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r12.insuredName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r12.effect);
    \u0275\u0275advance(2);
    \u0275\u0275property("channel", a_r12.origin)("iconOnly", true);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(11, 9, a_r12.createdAt), " ");
  }
}
function DashboardComponent_ForEmpty_139_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275element(1, "i", 98);
    \u0275\u0275text(2, "Nothing waiting. You're all caught up.");
    \u0275\u0275elementEnd();
  }
}
var DashboardComponent = class _DashboardComponent {
  constructor() {
    this.dashboardApi = inject(DashboardApi);
    this.submissionsApi = inject(SubmissionsApi);
    this.mailboxApi = inject(MailboxApi);
    this.router = inject(Router);
    this.session = inject(SessionStore);
    this.approvals = inject(ApprovalsStore);
    this.nudges = inject(NudgeCenterStore);
    this.panel = inject(SensePanelService);
    this.icons = ICONS;
    this.actionMeta = ACTION_META;
    this.range = signal("30d");
    this.summary = signal(null);
    this.queue = signal([]);
    this.queueLoading = signal(true);
    this.mail = signal([]);
    this.greeting = (() => {
      const h = (/* @__PURE__ */ new Date()).getHours();
      return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
    })();
    this.today = (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    this.firstName = computed(() => this.session.user()?.name.split(" ")[0] ?? "");
    this.queuedMail = computed(() => this.mail().filter((m) => m.pipeline.state === "queued"));
    this.slaRisk = computed(() => this.queue().filter((s) => +new Date(s.slaDueAt) - Date.now() < 12 * 36e5 && !["bound", "declined", "quoted"].includes(s.status)));
    this.breached = computed(() => this.queue().filter((s) => +new Date(s.slaDueAt) < Date.now() && !["bound", "declined", "quoted"].includes(s.status)));
    this.appetiteSegments = computed(() => (this.summary()?.appetiteMix ?? []).map((a) => ({
      label: APPETITE_META[a.fit].label,
      value: a.count,
      color: a.fit === "in" ? "#12a46b" : a.fit === "borderline" ? "#f0a020" : "#e5484d"
    })));
    this.triageSegments = computed(() => (this.summary()?.triageMix ?? []).map((t) => ({ label: BAND_META[t.band].label, value: t.count, color: BAND_META[t.band].color })));
    this.lobMax = computed(() => Math.max(1, ...(this.summary()?.byLob ?? []).map((l) => l.count)));
  }
  ngOnInit() {
    this.load();
    this.submissionsApi.list({ assignedToMe: true, sort: { field: "triageScore", dir: "desc" }, pageSize: 50 }).subscribe((r) => {
      this.queue.set(r.items);
      this.queueLoading.set(false);
    });
    this.mailboxApi.list().subscribe((m) => this.mail.set(m));
  }
  load() {
    this.summary.set(null);
    this.dashboardApi.summary(this.range()).subscribe((s) => this.summary.set(s));
  }
  setRange(r) {
    this.range.set(r);
    this.load();
  }
  openQueue() {
    return this.queue().filter((s) => !["bound", "declined"].includes(s.status)).slice(0, 7);
  }
  open(id) {
    this.router.navigate(["/app/submissions", id]);
  }
  formatKpi(k) {
    switch (k.format) {
      case "currency":
        return k.value >= 1e6 ? `$${(k.value / 1e6).toFixed(2)}M` : `$${Math.round(k.value / 1e3)}K`;
      case "percent":
        return `${k.value.toFixed(1)}%`;
      case "hours":
        return `${k.value.toFixed(1)}h`;
      default:
        return k.value.toLocaleString("en-US");
    }
  }
  isGood(k) {
    return k.goodWhen === "up" ? k.delta >= 0 : k.delta <= 0;
  }
  kpiIcon(id) {
    return { received: "bi-inboxes", quoted: "bi-file-earmark-check", tat: "bi-stopwatch", gwp: "bi-cash-stack" }[id] ?? "bi-graph-up";
  }
  static {
    this.\u0275fac = function DashboardComponent_Factory(t) {
      return new (t || _DashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["sense-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 140, vars: 24, consts: [[1, "page"], [1, "page-header"], [1, "eyebrow"], [1, "mt-4"], [1, "subtitle"], [1, "row"], [1, "segmented"], [3, "active"], ["routerLink", "/app/inbox", 1, "btn"], [1, "bi", "bi-envelope-paper"], [1, "briefing", "fade-up"], [1, "sense-mark", "bm"], [1, "bi", "bi-stars"], [1, "grow"], [1, "strong"], [1, "muted", "small", "mt-4"], [1, "row", "wrap", "mt-12"], ["routerLink", "/app/inbox", 1, "chip"], [1, "bi", "bi-microsoft", 2, "color", "var(--outlook)"], ["routerLink", "/app/approvals", 1, "chip"], [1, "bi", "bi-shield-check"], ["routerLink", "/app/submissions", 1, "chip"], [1, "bi", "bi-alarm"], ["routerLink", "/app/nudges", 1, "chip"], [1, "bi", "bi-bell"], [1, "btn", "btn-primary", 3, "click"], [1, "grid", "grid-4", "mt-16"], [1, "split", "mt-16"], [1, "card"], [1, "card-header"], [1, "bi", "bi-lightning-charge"], ["routerLink", "/app/submissions", 1, "btn", "btn-ghost", "btn-sm"], [1, "bi", "bi-arrow-right"], [1, "table-wrap"], [1, "table"], [1, "right"], [1, "clickable"], ["routerLink", "/app/nudges", 1, "btn", "btn-ghost", "btn-sm"], [1, "nudge-list"], [1, "nudge", 3, "routerLink"], [1, "grid", "charts", "mt-16"], [1, "bi", "bi-bar-chart"], [1, "xs", "faint"], [1, "card-body"], [3, "data", "series"], [1, "bi", "bi-funnel"], [3, "data"], [1, "auto", "mt-16"], [1, "grid", "grid-3", "mt-16"], [1, "bi", "bi-bullseye"], ["centerLabel", "submissions", 3, "segments"], [1, "bi", "bi-thermometer-half"], ["centerLabel", "scored", 3, "segments"], [1, "bi", "bi-layers"], [1, "card-body", "lob"], [1, "lob-row"], [1, "card", "mt-16"], ["routerLink", "/app/approvals", 1, "btn", "btn-ghost", "btn-sm"], [1, "approvals"], ["routerLink", "/app/approvals", 1, "appr", 3, "queryParams"], [1, "empty"], [3, "click"], [1, "text-danger"], [1, "card", "kpi", "fade-up"], [1, "row-between"], [1, "kpi-icon"], [1, "bi", 3, "ngClass"], [1, "delta"], [1, "kpi-val", "num"], [1, "muted", "small"], [3, "data", "width", "height", "color"], [1, "card", "kpi"], [1, "skeleton", 2, "height", "90px"], ["colspan", "6"], [1, "skeleton", 2, "height", "18px"], [1, "clickable", 3, "click"], [1, "xs", "muted"], [3, "score", "band"], [3, "fit"], [3, "status"], [1, "right", "num"], [3, "dueAt", "closed"], [1, "nudge", 3, "click", "routerLink"], [1, "nicon", 3, "ngClass"], [1, "small", "strong", "d-block"], [1, "xs", "muted", "d-block"], [1, "skeleton", 2, "height", "220px"], [1, "skeleton", 2, "height", "160px"], [1, "skeleton", 2, "height", "128px"], [1, "row-between", "small"], [1, "strong", "num"], [1, "progress"], [1, "pill", 3, "ngClass"], [1, "strong", "small", "mt-8"], [1, "xs", "muted", "mt-4", "clamp2"], [1, "row", "xs", "faint", "mt-8"], [3, "channel", "iconOnly"], [1, "ml-auto", "text-primary", "strong"], [1, "bi", "bi-check2-all"]], template: function DashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "div", 2);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Here's what's happening across your submissions.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 5)(10, "div", 6);
        \u0275\u0275repeaterCreate(11, DashboardComponent_For_12_Template, 2, 3, "button", 7, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "a", 8);
        \u0275\u0275element(14, "i", 9);
        \u0275\u0275text(15, "Inbox");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(16, "section", 10)(17, "span", 11);
        \u0275\u0275element(18, "i", 12);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(19, "div", 13)(20, "div", 14);
        \u0275\u0275text(21, "Sense briefing");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "p", 15);
        \u0275\u0275template(23, DashboardComponent_Conditional_23_Template, 3, 1);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "div", 16)(26, "a", 17);
        \u0275\u0275element(27, "i", 18);
        \u0275\u0275text(28);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "a", 19);
        \u0275\u0275element(30, "i", 20);
        \u0275\u0275text(31);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "a", 21);
        \u0275\u0275element(33, "i", 22);
        \u0275\u0275text(34);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "a", 23);
        \u0275\u0275element(36, "i", 24);
        \u0275\u0275text(37);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(38, "button", 25);
        \u0275\u0275listener("click", function DashboardComponent_Template_button_click_38_listener() {
          return ctx.panel.show({ prompt: "What should I focus on today?" });
        });
        \u0275\u0275element(39, "i", 12);
        \u0275\u0275text(40, "Plan my day");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(41, "section", 26);
        \u0275\u0275template(42, DashboardComponent_Conditional_42_Template, 2, 0)(43, DashboardComponent_Conditional_43_Template, 2, 1);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "section", 27)(45, "div", 28)(46, "div", 29)(47, "h3");
        \u0275\u0275element(48, "i", 30);
        \u0275\u0275text(49, "My priority queue");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "a", 31);
        \u0275\u0275text(51, "View all ");
        \u0275\u0275element(52, "i", 32);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(53, "div", 33)(54, "table", 34)(55, "thead")(56, "tr")(57, "th");
        \u0275\u0275text(58, "Insured");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(59, "th");
        \u0275\u0275text(60, "Triage");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(61, "th");
        \u0275\u0275text(62, "Appetite");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(63, "th");
        \u0275\u0275text(64, "Status");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(65, "th", 35);
        \u0275\u0275text(66, "TIV");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(67, "th");
        \u0275\u0275text(68, "SLA");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(69, "tbody");
        \u0275\u0275template(70, DashboardComponent_Conditional_70_Template, 2, 1);
        \u0275\u0275repeaterCreate(71, DashboardComponent_For_72_Template, 17, 14, "tr", 36, _forTrack0);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(73, "div", 28)(74, "div", 29)(75, "h3");
        \u0275\u0275element(76, "i", 24);
        \u0275\u0275text(77, "Proactive nudges");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(78, "a", 37);
        \u0275\u0275text(79, "All");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(80, "div", 38);
        \u0275\u0275repeaterCreate(81, DashboardComponent_For_82_Template, 11, 12, "a", 39, _forTrack0);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(83, "section", 40)(84, "div", 28)(85, "div", 29)(86, "h3");
        \u0275\u0275element(87, "i", 41);
        \u0275\u0275text(88, "Submission volume");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(89, "span", 42);
        \u0275\u0275text(90, "last 8 weeks");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(91, "div", 43);
        \u0275\u0275template(92, DashboardComponent_Conditional_92_Template, 1, 7, "sense-bar-chart", 44)(93, DashboardComponent_Conditional_93_Template, 1, 0);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(94, "div", 28)(95, "div", 29)(96, "h3");
        \u0275\u0275element(97, "i", 45);
        \u0275\u0275text(98, "Conversion funnel");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(99, "div", 43);
        \u0275\u0275template(100, DashboardComponent_Conditional_100_Template, 1, 1, "sense-funnel", 46)(101, DashboardComponent_Conditional_101_Template, 1, 0)(102, DashboardComponent_Conditional_102_Template, 16, 3, "div", 47);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(103, "section", 48)(104, "div", 28)(105, "div", 29)(106, "h3");
        \u0275\u0275element(107, "i", 49);
        \u0275\u0275text(108, "Appetite fit");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(109, "div", 43);
        \u0275\u0275template(110, DashboardComponent_Conditional_110_Template, 1, 1, "sense-donut", 50)(111, DashboardComponent_Conditional_111_Template, 1, 0);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(112, "div", 28)(113, "div", 29)(114, "h3");
        \u0275\u0275element(115, "i", 51);
        \u0275\u0275text(116, "Triage mix");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(117, "div", 43);
        \u0275\u0275template(118, DashboardComponent_Conditional_118_Template, 1, 1, "sense-donut", 52)(119, DashboardComponent_Conditional_119_Template, 1, 0);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(120, "div", 28)(121, "div", 29)(122, "h3");
        \u0275\u0275element(123, "i", 53);
        \u0275\u0275text(124, "By line of business");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(125, "div", 54);
        \u0275\u0275repeaterCreate(126, DashboardComponent_For_127_Template, 8, 4, "div", 55, _forTrack1);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(128, "section", 56)(129, "div", 29)(130, "h3");
        \u0275\u0275element(131, "i", 20);
        \u0275\u0275text(132, "Waiting for your approval");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(133, "a", 57);
        \u0275\u0275text(134, "Open approvals ");
        \u0275\u0275element(135, "i", 32);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(136, "div", 58);
        \u0275\u0275repeaterCreate(137, DashboardComponent_For_138_Template, 15, 13, "a", 59, _forTrack0, false, DashboardComponent_ForEmpty_139_Template, 3, 0, "div", 60);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_9_0;
        let tmp_13_0;
        let tmp_14_0;
        let tmp_15_0;
        let tmp_18_0;
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.today);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate2("", ctx.greeting, ", ", ctx.firstName(), " \u{1F44B}");
        \u0275\u0275advance(5);
        \u0275\u0275repeater(\u0275\u0275pureFunction0(22, _c0));
        \u0275\u0275advance(12);
        \u0275\u0275conditional(23, ctx.breached().length ? 23 : -1);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate6(" ", ctx.queuedMail().length, " new email", ctx.queuedMail().length === 1 ? "" : "s", " waiting to be processed, ", ctx.approvals.pendingCount(), " draft", ctx.approvals.pendingCount() === 1 ? "" : "s", " ready for approval and ", ctx.slaRisk().length, " submission", ctx.slaRisk().length === 1 ? "" : "s", " due within 12h. ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate1("", ctx.queuedMail().length, " new in Outlook");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("", ctx.approvals.pendingCount(), " approvals waiting");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("", ctx.slaRisk().length, " SLA at risk");
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("", ctx.nudges.unreadCount(), " unread nudges");
        \u0275\u0275advance(5);
        \u0275\u0275conditional(42, (tmp_9_0 = ctx.summary()) ? 42 : 43, tmp_9_0);
        \u0275\u0275advance(28);
        \u0275\u0275conditional(70, ctx.queueLoading() ? 70 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.openQueue());
        \u0275\u0275advance(10);
        \u0275\u0275repeater(ctx.nudges.nudges().slice(0, 6));
        \u0275\u0275advance(11);
        \u0275\u0275conditional(92, (tmp_13_0 = ctx.summary()) ? 92 : 93, tmp_13_0);
        \u0275\u0275advance(8);
        \u0275\u0275conditional(100, (tmp_14_0 = ctx.summary()) ? 100 : 101, tmp_14_0);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(102, (tmp_15_0 = ctx.summary()) ? 102 : -1, tmp_15_0);
        \u0275\u0275advance(8);
        \u0275\u0275conditional(110, ctx.summary() ? 110 : 111);
        \u0275\u0275advance(8);
        \u0275\u0275conditional(118, ctx.summary() ? 118 : 119);
        \u0275\u0275advance(8);
        \u0275\u0275repeater((tmp_18_0 = (tmp_18_0 = ctx.summary()) == null ? null : tmp_18_0.byLob) !== null && tmp_18_0 !== void 0 ? tmp_18_0 : \u0275\u0275pureFunction0(23, _c1));
        \u0275\u0275advance(11);
        \u0275\u0275repeater(ctx.approvals.pending().slice(0, 4));
      }
    }, dependencies: [NgClass, RouterLink, AgoPipe, MoneyPipe, StatusPillComponent, AppetitePillComponent, TriageBadgeComponent, SlaBadgeComponent, ChannelPillComponent, SparklineComponent, DonutComponent, BarChartComponent, FunnelComponent], styles: ['\n\n.briefing[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 18px 20px;\n  border-radius: var(--radius-lg);\n  border: 1px solid var(--primary-100);\n  background:\n    linear-gradient(\n      110deg,\n      #f6f4ff 0%,\n      #ffffff 55%,\n      #effbfa 100%);\n}\n.briefing[_ngcontent-%COMP%]   .chip[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.bm[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  font-size: 18px;\n  border-radius: 11px;\n}\n.kpi[_ngcontent-%COMP%] {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.kpi-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--primary-50);\n  color: var(--primary);\n  font-size: 15px;\n}\n.kpi-val[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n.delta[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 650;\n  padding: 2px 7px;\n  border-radius: 999px;\n  display: inline-flex;\n  gap: 3px;\n  align-items: center;\n}\n.delta.good[_ngcontent-%COMP%] {\n  background: var(--success-50);\n  color: var(--success);\n}\n.delta.bad[_ngcontent-%COMP%] {\n  background: var(--danger-50);\n  color: var(--danger);\n}\n.split[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr);\n  gap: 16px;\n}\n.charts[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);\n}\n@media (max-width: 1100px) {\n  .split[_ngcontent-%COMP%], .charts[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.nudge-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.nudge[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  padding: 11px 16px;\n  border-bottom: 1px solid var(--border);\n  color: var(--text);\n  text-decoration: none;\n}\n.nudge[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.nudge[_ngcontent-%COMP%]:hover {\n  background: var(--surface-2);\n  text-decoration: none;\n}\n.nudge[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  margin-right: 2px;\n}\n.nicon[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 9px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  font-size: 14px;\n}\n.nicon.sev-critical[_ngcontent-%COMP%] {\n  background: var(--danger-50);\n  color: var(--danger);\n}\n.nicon.sev-warning[_ngcontent-%COMP%] {\n  background: var(--warning-50);\n  color: var(--warning);\n}\n.nicon.sev-info[_ngcontent-%COMP%] {\n  background: var(--info-50);\n  color: var(--info);\n}\n.nicon.sev-success[_ngcontent-%COMP%] {\n  background: var(--success-50);\n  color: var(--success);\n}\n.unread[_ngcontent-%COMP%]::before {\n  content: "";\n  display: inline-block;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--primary);\n  margin-right: 6px;\n  vertical-align: 2px;\n}\n.d-block[_ngcontent-%COMP%] {\n  display: block;\n}\n.auto[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n  padding-top: 14px;\n  border-top: 1px solid var(--border);\n}\n.lob[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.lob-row[_ngcontent-%COMP%]   .progress[_ngcontent-%COMP%] {\n  margin-top: 5px;\n}\n.approvals[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 12px;\n  padding: 16px;\n}\n.appr[_ngcontent-%COMP%] {\n  display: block;\n  padding: 14px;\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  color: var(--text);\n  text-decoration: none;\n  transition: border-color 0.15s, box-shadow 0.15s;\n}\n.appr[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary-200);\n  box-shadow: var(--shadow);\n  text-decoration: none;\n}\n.clamp2[_ngcontent-%COMP%] {\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n/*# sourceMappingURL=dashboard.component-CFBZCFYB.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src/app/features/dashboard/dashboard.component.ts", lineNumber: 22 });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-DGBG3MAT.js.map
