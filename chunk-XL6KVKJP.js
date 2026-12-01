import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-A5BCGTKP.js";
import {
  AppetitePillComponent,
  STATUS_META,
  SlaBadgeComponent,
  StatusPillComponent,
  TriageBadgeComponent
} from "./chunk-YEC4QQEV.js";
import {
  AgoPipe,
  MoneyPipe,
  SubmissionsApi
} from "./chunk-6XHDBENQ.js";
import {
  Router,
  RouterLink
} from "./chunk-GVTWDDCV.js";
import {
  InputFlags,
  Subject,
  computed,
  debounceTime,
  effect,
  inject,
  input,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵtextInterpolate3
} from "./chunk-7TRY75ZQ.js";

// src/app/features/submissions/submission-list.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _c0 = () => [1, 2, 3, 4, 5, 6];
var _c1 = () => ["quoted", "bound", "declined"];
function SubmissionListComponent_For_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 32);
    \u0275\u0275listener("click", function SubmissionListComponent_For_14_Template_button_click_0_listener() {
      const s_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.set(ctx_r2.status, s_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 33);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r2.status() === s_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r2 === "all" ? "All" : ctx_r2.statusMeta[s_r2].label, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.statusCounts()[s_r2] || 0);
  }
}
function SubmissionListComponent_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r4 = ctx.$implicit;
    \u0275\u0275property("value", l_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r4 === "all" ? "All lines of business" : l_r4);
  }
}
function SubmissionListComponent_Conditional_85_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 34);
    \u0275\u0275element(2, "div", 35);
    \u0275\u0275elementEnd()();
  }
}
function SubmissionListComponent_Conditional_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, SubmissionListComponent_Conditional_85_For_1_Template, 3, 0, "tr", null, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c0));
  }
}
function SubmissionListComponent_For_87_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1, "Renewal");
    \u0275\u0275elementEnd();
  }
}
function SubmissionListComponent_For_87_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 46);
    \u0275\u0275element(1, "i", 49);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r6.missingCount);
  }
}
function SubmissionListComponent_For_87_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 50);
    \u0275\u0275element(1, "i", 51);
    \u0275\u0275elementEnd();
  }
}
function SubmissionListComponent_For_87_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 36);
    \u0275\u0275listener("click", function SubmissionListComponent_For_87_Template_tr_click_0_listener() {
      const s_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.open(s_r6.id));
    });
    \u0275\u0275elementStart(1, "td")(2, "div", 37)(3, "span", 38);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, SubmissionListComponent_For_87_Conditional_5_Template, 2, 0, "span", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 40);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "td")(9, "div", 41);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 40);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275element(14, "sense-triage", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275element(16, "sense-appetite", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td");
    \u0275\u0275element(18, "sense-status", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "td", 45);
    \u0275\u0275text(20);
    \u0275\u0275pipe(21, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td", 45);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "money");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "td");
    \u0275\u0275template(26, SubmissionListComponent_For_87_Conditional_26_Template, 3, 1, "span", 46)(27, SubmissionListComponent_For_87_Conditional_27_Template, 2, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "td", 47);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "ago");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "td");
    \u0275\u0275element(32, "sense-sla", 48);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r6 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("dim", ctx_r2.loading());
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r6.insuredName);
    \u0275\u0275advance();
    \u0275\u0275conditional(5, s_r6.isRenewal ? 5 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", s_r6.reference, " \xB7 ", s_r6.lob, " \xB7 ", s_r6.state, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r6.broker.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r6.broker.agency);
    \u0275\u0275advance(2);
    \u0275\u0275property("score", s_r6.triageScore)("band", s_r6.triageBand);
    \u0275\u0275advance(2);
    \u0275\u0275property("fit", s_r6.appetiteFit);
    \u0275\u0275advance(2);
    \u0275\u0275property("status", s_r6.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(21, 19, s_r6.tiv, "compact"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(24, 22, s_r6.targetPremium, "compact"));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(26, s_r6.missingCount ? 26 : 27);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(30, 25, s_r6.receivedAt));
    \u0275\u0275advance(3);
    \u0275\u0275property("dueAt", s_r6.slaDueAt)("closed", \u0275\u0275pureFunction0(27, _c1).includes(s_r6.status));
  }
}
function SubmissionListComponent_ForEmpty_88_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 34)(2, "div", 52);
    \u0275\u0275element(3, "i", 12);
    \u0275\u0275text(4, "No submissions match these filters");
    \u0275\u0275elementEnd()()();
  }
}
function SubmissionListComponent_ForEmpty_88_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SubmissionListComponent_ForEmpty_88_Conditional_0_Template, 5, 0, "tr");
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275conditional(0, !ctx_r2.loading() ? 0 : -1);
  }
}
var SubmissionListComponent = class _SubmissionListComponent {
  constructor() {
    this.api = inject(SubmissionsApi);
    this.router = inject(Router);
    this.q = input(void 0);
    this.statuses = ["all", "new", "in_review", "awaiting_info", "referred", "quoted", "bound", "declined"];
    this.lobs = ["all", "Commercial Property", "General Liability", "Commercial Auto", "Cyber", "Umbrella", "Workers Compensation", "Inland Marine"];
    this.statusMeta = STATUS_META;
    this.search = signal("");
    this.status = signal("all");
    this.lob = signal("all");
    this.appetite = signal("all");
    this.mine = signal(false);
    this.sort = signal({ field: "receivedAt", dir: "desc" });
    this.items = signal([]);
    this.all = signal([]);
    this.total = signal(0);
    this.loading = signal(true);
    this.search$ = new Subject();
    this.statusCounts = computed(() => {
      const counts = { all: this.all().length };
      this.all().forEach((s) => counts[s.status] = (counts[s.status] ?? 0) + 1);
      return counts;
    });
    this.totals = computed(() => ({
      tiv: this.items().reduce((a, s) => a + s.tiv, 0),
      premium: this.items().reduce((a, s) => a + s.targetPremium, 0),
      hot: this.items().filter((s) => s.triageBand === "hot").length,
      missing: this.items().filter((s) => s.missingCount > 0).length
    }));
    effect(() => {
      const q = this.q();
      untracked(() => {
        this.search.set(q ?? "");
        this.load();
      });
    }, { allowSignalWrites: true });
    this.search$.pipe(debounceTime(250)).subscribe(() => this.load());
  }
  ngOnInit() {
    this.api.list({ pageSize: 500 }).subscribe((r) => this.all.set(r.items));
  }
  load() {
    this.loading.set(true);
    const query = {
      search: this.search(),
      status: this.status(),
      lob: this.lob(),
      appetite: this.appetite(),
      assignedToMe: this.mine(),
      sort: this.sort(),
      pageSize: 100
    };
    this.api.list(query).subscribe((r) => {
      this.items.set(r.items);
      this.total.set(r.total);
      this.loading.set(false);
    });
  }
  onSearch(v) {
    this.search.set(v);
    this.search$.next();
  }
  set(sig, v) {
    sig.set(v);
    this.load();
  }
  sortBy(field) {
    const cur = this.sort();
    this.sort.set({ field, dir: cur.field === field && cur.dir === "desc" ? "asc" : "desc" });
    this.load();
  }
  sortIcon(field) {
    const s = this.sort();
    return s.field !== field ? "bi-arrow-down-up faint" : s.dir === "asc" ? "bi-sort-up" : "bi-sort-down";
  }
  open(id) {
    this.router.navigate(["/app/submissions", id]);
  }
  exportCsv() {
    const head = ["Reference", "Insured", "LOB", "State", "Status", "Triage", "Appetite", "TIV", "Target premium", "Broker", "Received", "SLA due"];
    const rows = this.items().map((s) => [
      s.reference,
      s.insuredName,
      s.lob,
      s.state,
      s.status,
      s.triageScore,
      s.appetiteFit,
      s.tiv,
      s.targetPremium,
      `${s.broker.name} (${s.broker.agency})`,
      s.receivedAt,
      s.slaDueAt
    ]);
    const csv = [head, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `sense-submissions-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
  static {
    this.\u0275fac = function SubmissionListComponent_Factory(t) {
      return new (t || _SubmissionListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SubmissionListComponent, selectors: [["sense-submission-list"]], inputs: { q: [InputFlags.SignalBased, "q"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 89, vars: 29, consts: [[1, "page"], [1, "page-header"], [1, "row"], [1, "btn", 3, "click"], [1, "bi", "bi-download"], ["routerLink", "/app/inbox", 1, "btn", "btn-primary"], [1, "bi", "bi-envelope-plus"], [1, "row", "wrap", "mb-12"], [1, "chip", 3, "active"], [1, "card"], [1, "toolbar"], [1, "input-icon", "grow", 2, "max-width", "360px"], [1, "bi", "bi-search"], ["placeholder", "Search insured, broker, reference\u2026", 1, "input", 3, "ngModelChange", "ngModel"], [1, "select", 2, "width", "200px", 3, "ngModelChange", "ngModel"], [3, "value"], [1, "select", 2, "width", "170px", 3, "ngModelChange", "ngModel"], ["value", "all"], ["value", "in"], ["value", "borderline"], ["value", "out"], [1, "row", "small", "muted", "mine"], ["aria-label", "Assigned to me", 1, "switch", 3, "click"], [1, "ml-auto", "row", "gap-16", "small", "muted", "totals"], [1, "num"], [1, "num", "text-danger"], [1, "table-wrap"], [1, "table"], [1, "sortable", 3, "click"], [1, "bi"], [1, "sortable", "right", 3, "click"], [1, "clickable", 3, "dim"], [1, "chip", 3, "click"], [1, "count"], ["colspan", "10"], [1, "skeleton", 2, "height", "20px"], [1, "clickable", 3, "click"], [1, "row", "gap-4"], [1, "strong"], [1, "pill", "pill-neutral", "xs"], [1, "xs", "muted"], [1, "small"], [3, "score", "band"], [3, "fit"], [3, "status"], [1, "right", "num"], [1, "pill", "pill-warning"], [1, "small", "muted"], [3, "dueAt", "closed"], [1, "bi", "bi-exclamation-triangle"], [1, "text-success"], [1, "bi", "bi-check-circle"], [1, "empty"]], template: function SubmissionListComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "h1");
        \u0275\u0275text(4, "Submissions");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(5, "div", 2)(6, "button", 3);
        \u0275\u0275listener("click", function SubmissionListComponent_Template_button_click_6_listener() {
          return ctx.exportCsv();
        });
        \u0275\u0275element(7, "i", 4);
        \u0275\u0275text(8, "Export");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "a", 5);
        \u0275\u0275element(10, "i", 6);
        \u0275\u0275text(11, "Ingest from inbox");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(12, "div", 7);
        \u0275\u0275repeaterCreate(13, SubmissionListComponent_For_14_Template, 4, 4, "button", 8, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "div", 9)(16, "div", 10)(17, "div", 11);
        \u0275\u0275element(18, "i", 12);
        \u0275\u0275elementStart(19, "input", 13);
        \u0275\u0275listener("ngModelChange", function SubmissionListComponent_Template_input_ngModelChange_19_listener($event) {
          return ctx.onSearch($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "select", 14);
        \u0275\u0275listener("ngModelChange", function SubmissionListComponent_Template_select_ngModelChange_20_listener($event) {
          return ctx.set(ctx.lob, $event);
        });
        \u0275\u0275repeaterCreate(21, SubmissionListComponent_For_22_Template, 2, 2, "option", 15, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(23, "select", 16);
        \u0275\u0275listener("ngModelChange", function SubmissionListComponent_Template_select_ngModelChange_23_listener($event) {
          return ctx.set(ctx.appetite, $event);
        });
        \u0275\u0275elementStart(24, "option", 17);
        \u0275\u0275text(25, "Any appetite");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(26, "option", 18);
        \u0275\u0275text(27, "In appetite");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "option", 19);
        \u0275\u0275text(29, "Borderline");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(30, "option", 20);
        \u0275\u0275text(31, "Out of appetite");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(32, "label", 21)(33, "button", 22);
        \u0275\u0275listener("click", function SubmissionListComponent_Template_button_click_33_listener() {
          return ctx.set(ctx.mine, !ctx.mine());
        });
        \u0275\u0275elementEnd();
        \u0275\u0275text(34, " Assigned to me ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "div", 23)(36, "span")(37, "b", 24);
        \u0275\u0275text(38);
        \u0275\u0275elementEnd();
        \u0275\u0275text(39, " results");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "span")(41, "b", 24);
        \u0275\u0275text(42);
        \u0275\u0275pipe(43, "money");
        \u0275\u0275elementEnd();
        \u0275\u0275text(44, " TIV");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "span")(46, "b", 24);
        \u0275\u0275text(47);
        \u0275\u0275pipe(48, "money");
        \u0275\u0275elementEnd();
        \u0275\u0275text(49, " premium");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(50, "span")(51, "b", 25);
        \u0275\u0275text(52);
        \u0275\u0275elementEnd();
        \u0275\u0275text(53, " hot");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(54, "div", 26)(55, "table", 27)(56, "thead")(57, "tr")(58, "th", 28);
        \u0275\u0275listener("click", function SubmissionListComponent_Template_th_click_58_listener() {
          return ctx.sortBy("insuredName");
        });
        \u0275\u0275text(59, "Insured ");
        \u0275\u0275element(60, "i", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(61, "th");
        \u0275\u0275text(62, "Broker");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(63, "th", 28);
        \u0275\u0275listener("click", function SubmissionListComponent_Template_th_click_63_listener() {
          return ctx.sortBy("triageScore");
        });
        \u0275\u0275text(64, "Triage ");
        \u0275\u0275element(65, "i", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(66, "th");
        \u0275\u0275text(67, "Appetite");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(68, "th");
        \u0275\u0275text(69, "Status");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(70, "th", 30);
        \u0275\u0275listener("click", function SubmissionListComponent_Template_th_click_70_listener() {
          return ctx.sortBy("tiv");
        });
        \u0275\u0275text(71, "TIV / Exposure ");
        \u0275\u0275element(72, "i", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(73, "th", 30);
        \u0275\u0275listener("click", function SubmissionListComponent_Template_th_click_73_listener() {
          return ctx.sortBy("targetPremium");
        });
        \u0275\u0275text(74, "Target ");
        \u0275\u0275element(75, "i", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(76, "th");
        \u0275\u0275text(77, "Missing");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(78, "th", 28);
        \u0275\u0275listener("click", function SubmissionListComponent_Template_th_click_78_listener() {
          return ctx.sortBy("receivedAt");
        });
        \u0275\u0275text(79, "Received ");
        \u0275\u0275element(80, "i", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(81, "th", 28);
        \u0275\u0275listener("click", function SubmissionListComponent_Template_th_click_81_listener() {
          return ctx.sortBy("slaDueAt");
        });
        \u0275\u0275text(82, "SLA ");
        \u0275\u0275element(83, "i", 29);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(84, "tbody");
        \u0275\u0275template(85, SubmissionListComponent_Conditional_85_Template, 2, 1);
        \u0275\u0275repeaterCreate(86, SubmissionListComponent_For_87_Template, 33, 28, "tr", 31, _forTrack0, false, SubmissionListComponent_ForEmpty_88_Template, 1, 1);
        \u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(13);
        \u0275\u0275repeater(ctx.statuses);
        \u0275\u0275advance(6);
        \u0275\u0275property("ngModel", ctx.search());
        \u0275\u0275advance();
        \u0275\u0275property("ngModel", ctx.lob());
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.lobs);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngModel", ctx.appetite());
        \u0275\u0275advance(10);
        \u0275\u0275classProp("on", ctx.mine());
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.total());
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(43, 23, ctx.totals().tiv, "compact"));
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(48, 26, ctx.totals().premium, "compact"));
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.totals().hot);
        \u0275\u0275advance(8);
        \u0275\u0275classMap(ctx.sortIcon("insuredName"));
        \u0275\u0275advance(5);
        \u0275\u0275classMap(ctx.sortIcon("triageScore"));
        \u0275\u0275advance(7);
        \u0275\u0275classMap(ctx.sortIcon("tiv"));
        \u0275\u0275advance(3);
        \u0275\u0275classMap(ctx.sortIcon("targetPremium"));
        \u0275\u0275advance(5);
        \u0275\u0275classMap(ctx.sortIcon("receivedAt"));
        \u0275\u0275advance(3);
        \u0275\u0275classMap(ctx.sortIcon("slaDueAt"));
        \u0275\u0275advance(2);
        \u0275\u0275conditional(85, ctx.loading() && !ctx.items().length ? 85 : -1);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.items());
      }
    }, dependencies: [FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, RouterLink, AgoPipe, MoneyPipe, StatusPillComponent, AppetitePillComponent, TriageBadgeComponent, SlaBadgeComponent], styles: ["\n\n.toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  border-bottom: 1px solid var(--border);\n  flex-wrap: wrap;\n}\n.mine[_ngcontent-%COMP%] {\n  gap: 8px;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.totals[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  color: var(--text);\n}\ntr.dim[_ngcontent-%COMP%] {\n  opacity: 0.55;\n}\nth[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  font-size: 11px;\n  margin-left: 2px;\n}\n/*# sourceMappingURL=submission-list.component-EVXEWCLG.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SubmissionListComponent, { className: "SubmissionListComponent", filePath: "src/app/features/submissions/submission-list.component.ts", lineNumber: 21 });
})();
export {
  SubmissionListComponent
};
//# sourceMappingURL=chunk-XL6KVKJP.js.map
