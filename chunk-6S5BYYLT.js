import {
  ScoreRingComponent
} from "./chunk-4CS72IVH.js";
import {
  RouterLink
} from "./chunk-GVTWDDCV.js";
import {
  DestroyRef,
  NgClass,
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
  ɵɵproperty,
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
  ɵɵtextInterpolate1
} from "./chunk-7TRY75ZQ.js";

// src/app/features/landing/landing.component.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.label;
var _forTrack2 = ($index, $item) => $item.label + "-dup";
var _forTrack3 = ($index, $item) => $item.title;
var _forTrack4 = ($index, $item) => $item.name;
function LandingComponent_For_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 149);
    \u0275\u0275listener("click", function LandingComponent_For_25_Template_a_click_0_listener($event) {
      const l_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.scrollTo(l_r2.id, $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r2 = ctx.$implicit;
    \u0275\u0275property("href", "#" + l_r2.id, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r2.label);
  }
}
function LandingComponent_For_75_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 151);
  }
}
function LandingComponent_For_75_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 152);
  }
}
function LandingComponent_For_75_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 153);
  }
}
function LandingComponent_For_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 150);
    \u0275\u0275template(1, LandingComponent_For_75_Conditional_1_Template, 1, 0, "i", 151)(2, LandingComponent_For_75_Conditional_2_Template, 1, 0)(3, LandingComponent_For_75_Conditional_3_Template, 1, 0);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    const i_r5 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("done", i_r5 < ctx_r2.activeStage())("run", i_r5 === ctx_r2.activeStage());
    \u0275\u0275advance();
    \u0275\u0275conditional(1, i_r5 < ctx_r2.activeStage() ? 1 : i_r5 === ctx_r2.activeStage() ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", s_r4, " ");
  }
}
function LandingComponent_For_179_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 80);
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const w_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", w_r6.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(w_r6.label);
  }
}
function LandingComponent_For_181_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 81);
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const w_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", w_r7.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(w_r7.label);
  }
}
function LandingComponent_For_192_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87)(1, "span", 154);
    \u0275\u0275element(2, "i", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 85);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", p_r8.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r8.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r8.body);
  }
}
function LandingComponent_For_195_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89)(1, "div", 155);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 156);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r9 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", s_r9.value, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r9.unit);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r9.label);
  }
}
function LandingComponent_For_205_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275element(1, "i", 77);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pt_r10 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(pt_r10);
  }
}
function LandingComponent_For_205_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 93)(1, "span", 154);
    \u0275\u0275element(2, "i", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 85);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "ul");
    \u0275\u0275repeaterCreate(8, LandingComponent_For_205_For_9_Template, 3, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r11 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", f_r11.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r11.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r11.body);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(f_r11.points);
  }
}
function LandingComponent_For_216_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 96)(1, "div", 157);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 154);
    \u0275\u0275element(4, "i", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 158);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r12 = ctx.$implicit;
    const i_r13 = ctx.$index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r13 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", s_r12.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r12.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r12.body);
  }
}
function LandingComponent_For_250_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 159)(1, "span", 160);
    \u0275\u0275element(2, "i", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 161)(4, "div", 162);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 163);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "i", 164);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r14 = ctx.$implicit;
    const i_r15 = ctx.$index;
    \u0275\u0275styleProp("animation-delay", i_r15 * 120, "ms");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "t-" + n_r14.tone);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", n_r14.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(n_r14.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r14.body);
  }
}
function LandingComponent_For_268_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 112);
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275elementStart(2, "div")(3, "div", 165);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 166);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const a_r16 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", a_r16.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(a_r16.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r16.body);
  }
}
function LandingComponent_For_316_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 133);
    \u0275\u0275element(1, "i", 19);
    \u0275\u0275elementStart(2, "div")(3, "div", 165);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 167);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", s_r17.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r17.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r17.body);
  }
}
function LandingComponent_For_325_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "figure", 134);
    \u0275\u0275element(1, "i", 168);
    \u0275\u0275elementStart(2, "blockquote");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "figcaption")(5, "b");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r18 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r18.quote);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r18.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r18.org);
  }
}
function LandingComponent_For_354_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 149);
    \u0275\u0275listener("click", function LandingComponent_For_354_Template_a_click_0_listener($event) {
      const l_r20 = \u0275\u0275restoreView(_r19).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.scrollTo(l_r20.id, $event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r20 = ctx.$implicit;
    \u0275\u0275property("href", "#" + l_r20.id, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r20.label);
  }
}
var LandingComponent = class _LandingComponent {
  constructor() {
    this.destroyRef = inject(DestroyRef);
    this.year = (/* @__PURE__ */ new Date()).getFullYear();
    this.menuOpen = signal(false);
    this.activeStage = signal(0);
    this.navLinks = [
      { id: "platform", label: "Platform" },
      { id: "how", label: "How it works" },
      { id: "integrations", label: "Outlook & Teams" },
      { id: "agents", label: "Agents" },
      { id: "security", label: "Security" }
    ];
    this.heroStages = ["Received", "Extract", "Enrich", "Appetite", "Triage", "Route"];
    this.workflows = [
      { icon: "bi-envelope-paper", label: "Submission intake" },
      { icon: "bi-file-earmark-spreadsheet", label: "SOV mapping" },
      { icon: "bi-clipboard-data", label: "ACORD extraction" },
      { icon: "bi-graph-down-arrow", label: "Loss run analysis" },
      { icon: "bi-bullseye", label: "Appetite check" },
      { icon: "bi-speedometer2", label: "Triage scoring" },
      { icon: "bi-question-diamond", label: "Missing info requests" },
      { icon: "bi-person-up", label: "Referrals" },
      { icon: "bi-file-earmark-text", label: "Quote drafting" },
      { icon: "bi-x-octagon", label: "Decline letters" },
      { icon: "bi-arrow-repeat", label: "Renewal prep" },
      { icon: "bi-alarm", label: "SLA tracking" }
    ];
    this.stats = [
      { value: "Every", unit: "submission", label: "read, triaged and made decision-ready, so nothing stays buried in the inbox" },
      { value: "90%+", unit: "fields", label: "of ACORD, SOV and loss-run data extracted without re-keying" },
      { value: "2\xD7", unit: "capacity", label: "more submissions reviewed per underwriter, with the same team" },
      { value: "0", unit: "surprises", label: "SLA breaches that slip by. Sense nudges you before they happen" }
    ];
    this.problems = [
      { icon: "bi-inbox", title: "Inboxes are the system of record", body: "Submissions arrive as emails with ten attachments. Underwriters spend hours re-keying before they can underwrite." },
      { icon: "bi-hourglass-split", title: "The best risks wait in the queue", body: "First-in, first-out queues mean hot, in-appetite submissions sit behind risks you would never write." },
      { icon: "bi-chat-dots", title: "Follow-ups live in people's heads", body: "Referrals stall, brokers go unanswered and renewals sneak up because nothing nudges the underwriter." }
    ];
    this.features = [
      {
        icon: "bi-clipboard2-pulse",
        title: "Decision-ready submissions",
        body: "Every submission opens with extracted details, a plain-English risk summary, CAT exposure and loss history, each with field-level confidence and source citations.",
        points: ["ACORD, SOV, loss runs, email body", "Field-level confidence & source page", "Edit once, Sense learns"]
      },
      {
        icon: "bi-bullseye",
        title: "Appetite fit & triage score",
        body: "Your guidelines become explainable rules. Sense shows which rules pass or fail and scores every risk against portfolio goals, so the best business is worked first.",
        points: ["Hard & soft rules per LOB", "Explainable score factors", "Authority-aware routing"]
      },
      {
        icon: "bi-question-diamond",
        title: "Missing information, handled",
        body: "Sense spots what is missing before you do and drafts the broker request in the original Outlook thread, ready to send with one click.",
        points: ["Required vs. recommended", "Drafted in-thread", "Auto-resolves on reply"]
      },
      {
        icon: "bi-grid-1x2",
        title: "A dashboard that runs your day",
        body: "Pipeline funnel, SLA risk, appetite mix and approvals waiting, all in one workspace that every underwriter, manager and assistant shares.",
        points: ["Personal & team views", "SLA heat & aging", "Quote ratio & time-to-quote"]
      }
    ];
    this.steps = [
      { icon: "bi-envelope-arrow-down", title: "Broker emails your submissions inbox", body: "Sense subscribes to shared Outlook mailboxes through Microsoft Graph. No forwarding rules or portals required." },
      { icon: "bi-cpu", title: "The pipeline extracts & enriches", body: "Every email is classified, extracted, geocoded and enriched with hazard scores, firmographics and web intel automatically." },
      { icon: "bi-bullseye", title: "Appetite, triage & missing info", body: "Rules and scoring run against your guidelines. Gaps are flagged and a broker request is drafted." },
      { icon: "bi-send-check", title: "Routed to the right underwriter", body: "Assigned by authority, LOB and workload, then added to their queue with a one-click summary card." }
    ];
    this.nudges = [
      { icon: "bi-alarm-fill", tone: "danger", title: "SLA breached", body: "Renewal quote was due 4h ago. Draft is ready." },
      { icon: "bi-person-up", tone: "warning", title: "Referral pending 26h", body: "Nudge your manager with one click." },
      { icon: "bi-reply-fill", tone: "info", title: "Broker follow-up", body: "Broker replied with the VIN schedule. Asking for an indication." },
      { icon: "bi-arrow-repeat", tone: "primary", title: "Renewal in 30 days", body: "No updated SOV yet. Request it now?" },
      { icon: "bi-check2-circle", tone: "success", title: "Status change", body: "Broker accepted the quote. Ready to bind." }
    ];
    this.agentActions = [
      { icon: "bi-file-earmark-text", title: "Quotes", body: "Priced through your rating engine, with subjectivities for missing items." },
      { icon: "bi-person-up", title: "Referral notes", body: "Strengths, concerns and a recommendation, sent to your manager for sign-off." },
      { icon: "bi-x-octagon", title: "Decline letters", body: "Constructive, guideline-cited, replied in the broker's original thread." },
      { icon: "bi-envelope", title: "Broker emails", body: "Info requests and follow-ups that keep deals moving." }
    ];
    this.security = [
      { icon: "bi-building-lock", title: "Tenant isolation", body: "Each carrier's data, guidelines and models are logically isolated, with optional dedicated deployments." },
      { icon: "bi-microsoft", title: "Microsoft Entra ID SSO", body: "Least-privilege Graph scopes, admin consent and conditional access you already manage." },
      { icon: "bi-shield-lock", title: "Encryption everywhere", body: "TLS 1.2+ in transit and AES-256 at rest, with customer-managed keys available." },
      { icon: "bi-journal-check", title: "Full audit trail", body: "Every agent draft, edit, approval and rejection is logged with who, what and when." },
      { icon: "bi-person-check", title: "Human in the loop", body: "Agents prepare; underwriters decide. Nothing is sent or bound without explicit approval." },
      { icon: "bi-database-lock", title: "Your data stays yours", body: "Never used to train shared models. Retention policies are configurable per tenant." }
    ];
    this.testimonials = [
      { quote: "Our underwriters used to open a submission and start typing. Now they open it and start underwriting.", name: "Head of Property", org: "Specialty carrier" },
      { quote: "Nudges and approvals sit right next to the submission now. Referrals stopped stalling in someone's inbox.", name: "Chief Underwriting Officer", org: "Regional MGA" },
      { quote: "Nobody wanted to write declines, so they sat in the queue. Sense drafts them, we click approve.", name: "Underwriting Manager", org: "E&S wholesaler" }
    ];
    const t = setInterval(() => this.activeStage.update((i) => (i + 1) % (this.heroStages.length + 2)), 1100);
    this.destroyRef.onDestroy(() => clearInterval(t));
  }
  scrollTo(id, e) {
    e?.preventDefault();
    this.menuOpen.set(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  static {
    this.\u0275fac = function LandingComponent_Factory(t) {
      return new (t || _LandingComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LandingComponent, selectors: [["sense-landing"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 388, vars: 6, consts: [[1, "announce"], [1, "pill", "pill-new"], ["href", "#integrations", 3, "click"], [1, "bi", "bi-arrow-right"], [1, "hero"], [1, "glow", "g1"], [1, "glow", "g2"], [1, "nav", "wrap-x"], ["routerLink", "/", 1, "brand"], [1, "sense-mark", "logo"], [1, "bi", "bi-stars"], [1, "name"], [1, "links"], [3, "href"], ["routerLink", "/app/dashboard", 1, "btn", "btn-ghost-light", "btn-sm", "mobile-only"], [1, "nav-cta"], ["routerLink", "/app/dashboard", 1, "login"], ["href", "#cta", 1, "btn", "btn-light", "btn-sm", 3, "click"], ["aria-label", "Menu", 1, "burger", 3, "click"], [1, "bi", 3, "ngClass"], [1, "hero-grid", "wrap-x"], [1, "hero-copy"], [1, "eyebrow-pill"], [1, "grad"], [1, "lead"], [1, "hero-ctas"], ["routerLink", "/app/dashboard", 1, "btn", "btn-primary", "btn-lg"], ["href", "#cta", 1, "btn", "btn-ghost-light", "btn-lg", 3, "click"], [1, "bi", "bi-calendar2-check"], [1, "hero-proof"], [1, "bi", "bi-microsoft"], [1, "bi", "bi-shield-check"], [1, "bi", "bi-buildings"], [1, "mock"], [1, "mock-window"], [1, "mw-bar"], [1, "dots"], [1, "mw-title"], [1, "mw-pipeline"], [1, "stage", 3, "done", "run"], [1, "mw-body"], [1, "mw-head"], [1, "mw-insured"], [1, "mw-sub"], [1, "row", "gap-4", "mt-8", "wrap"], [1, "pill", "pill-success"], [1, "bi", "bi-check-circle-fill"], [1, "pill", "pill-danger"], [1, "bi", "bi-fire"], [1, "pill", "pill-warning"], [1, "bi", "bi-clock"], ["label", "TRIAGE", "color", "#e5484d", 3, "value", "size"], [1, "mw-cols"], [1, "mw-card"], [1, "mw-label"], [1, "bi", "bi-clipboard-data"], [1, "field"], [1, "bi", "bi-question-diamond"], [1, "miss"], [1, "bi", "bi-exclamation-circle-fill", "text-danger"], [1, "bi", "bi-dash-circle", "text-warning"], [1, "mini-btn"], [1, "bi", "bi-envelope"], [1, "mw-summary"], [1, "float", "teams-card"], [1, "fc-head"], [1, "bi", "bi-microsoft-teams"], [1, "now"], [1, "fc-title"], [1, "bi", "bi-alarm-fill", "text-danger"], [1, "fc-body"], [1, "fc-actions"], [1, "fb", "primary"], [1, "fb"], [1, "float", "approve-card"], [1, "fb", "ghost"], [1, "fb", "success"], [1, "bi", "bi-check2"], [1, "chips-strip"], [1, "chips-track"], [1, "wchip"], ["aria-hidden", "true", 1, "wchip"], [1, "section", "wrap-x"], [1, "sec-head"], [1, "eyebrow"], [1, "muted"], [1, "grid", "grid-3", "mt-24"], [1, "card", "prob"], [1, "stats", "mt-24"], [1, "stat"], ["id", "platform", 1, "section", "alt"], [1, "wrap-x"], [1, "grid", "grid-2", "mt-24"], [1, "card", "feat"], ["id", "how", 1, "section", "wrap-x"], [1, "steps", "mt-24"], [1, "step"], ["id", "integrations", 1, "section", "dark"], [1, "wrap-x", "int-grid"], [1, "eyebrow", "light"], [1, "lead-sm"], [1, "int-badges"], [1, "int"], [1, "bi", "bi-microsoft", 2, "color", "#4aa3ff"], [1, "bi", "bi-microsoft-teams", 2, "color", "#a3a6ff"], [1, "bi", "bi-plug", 2, "color", "#5eead4"], [1, "nudge-stack"], [1, "nudge", 3, "animation-delay"], ["id", "agents", 1, "section", "wrap-x"], [1, "agents-grid"], [1, "muted", "mt-8"], [1, "grid", "grid-2", "mt-24", "gap-12"], [1, "mini-feat"], ["routerLink", "/app/sense", 1, "btn", "btn-primary", "mt-24"], [1, "chat-mock", "card"], [1, "cm-head"], [1, "sense-mark", "cm-logo"], [1, "cm-body"], [1, "cm-user"], [1, "cm-bot"], [1, "cm-tools"], [1, "bi", "bi-check-circle-fill", "text-success"], [1, "cm-action"], [1, "row-between"], [1, "strong", "small"], [1, "bi", "bi-x-octagon", "text-danger"], [1, "xs", "faint"], [1, "xs", "muted", "mt-4"], [1, "bi", "bi-shield-check", "text-success"], [1, "row", "gap-4", "mt-8"], [1, "fb", "ghost", "dark-t"], [1, "fb", "primary", "ml-auto"], ["id", "security", 1, "section", "alt"], [1, "sec-item"], [1, "card", "quote"], ["id", "cta", 1, "cta-wrap", "wrap-x"], [1, "cta"], [1, "glow", "g3"], [1, "hero-ctas", "center"], ["routerLink", "/app/dashboard", 1, "btn", "btn-light", "btn-lg"], ["href", "mailto:hello@sense.example", 1, "btn", "btn-ghost-light", "btn-lg"], [1, "footer"], [1, "wrap-x", "foot-grid"], [1, "name", "dark"], [1, "small", "muted", "mt-8"], [1, "f-h"], [1, "wrap-x", "foot-bottom"], [1, "row", "gap-12"], [1, "pill", "pill-neutral"], [3, "click", "href"], [1, "stage"], [1, "bi", "bi-check-lg"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "bi", "bi-circle"], [1, "ic"], [1, "sv"], [1, "sl"], [1, "step-num"], [1, "muted", "small"], [1, "nudge"], [1, "n-ic", 3, "ngClass"], [1, "grow"], [1, "n-title"], [1, "n-body"], [1, "bi", "bi-bell", "n-ch"], [1, "strong"], [1, "small", "muted"], [1, "small", "muted", "mt-4"], [1, "bi", "bi-quote", "q-ic"]], template: function LandingComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "span", 1);
        \u0275\u0275text(2, "New");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "span");
        \u0275\u0275text(4, "Sense now connects to ");
        \u0275\u0275elementStart(5, "b");
        \u0275\u0275text(6, "Outlook");
        \u0275\u0275elementEnd();
        \u0275\u0275text(7, " and ");
        \u0275\u0275elementStart(8, "b");
        \u0275\u0275text(9, "Microsoft Teams");
        \u0275\u0275elementEnd();
        \u0275\u0275text(10, ": your mailbox, chats, nudges and approvals in one workspace.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "a", 2);
        \u0275\u0275listener("click", function LandingComponent_Template_a_click_11_listener($event) {
          return ctx.scrollTo("integrations", $event);
        });
        \u0275\u0275text(12, "See how ");
        \u0275\u0275element(13, "i", 3);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(14, "section", 4);
        \u0275\u0275element(15, "div", 5)(16, "div", 6);
        \u0275\u0275elementStart(17, "nav", 7)(18, "a", 8)(19, "span", 9);
        \u0275\u0275element(20, "i", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "span", 11);
        \u0275\u0275text(22, "Sense");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(23, "div", 12);
        \u0275\u0275repeaterCreate(24, LandingComponent_For_25_Template, 2, 2, "a", 13, _forTrack0);
        \u0275\u0275elementStart(26, "a", 14);
        \u0275\u0275text(27, "Log in");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "div", 15)(29, "a", 16);
        \u0275\u0275text(30, "Log in");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(31, "a", 17);
        \u0275\u0275listener("click", function LandingComponent_Template_a_click_31_listener($event) {
          return ctx.scrollTo("cta", $event);
        });
        \u0275\u0275text(32, "Book a demo");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "button", 18);
        \u0275\u0275listener("click", function LandingComponent_Template_button_click_33_listener() {
          return ctx.menuOpen.set(!ctx.menuOpen());
        });
        \u0275\u0275element(34, "i", 19);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(35, "div", 20)(36, "div", 21)(37, "span", 22);
        \u0275\u0275element(38, "i", 10);
        \u0275\u0275text(39, " The AI workbench for commercial underwriters");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "h1");
        \u0275\u0275text(41, "Every broker email becomes a ");
        \u0275\u0275elementStart(42, "span", 23);
        \u0275\u0275text(43, "decision-ready");
        \u0275\u0275elementEnd();
        \u0275\u0275text(44, " submission.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "p", 24);
        \u0275\u0275text(46, " Sense reads every submission that lands in Outlook, extracts the data, checks your appetite, scores the risk and flags what is missing. Then it nudges you when something needs attention and drafts the quote, referral or decline for your one-click approval. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "div", 25)(48, "a", 26);
        \u0275\u0275text(49, "Open the workspace ");
        \u0275\u0275element(50, "i", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(51, "a", 27);
        \u0275\u0275listener("click", function LandingComponent_Template_a_click_51_listener($event) {
          return ctx.scrollTo("cta", $event);
        });
        \u0275\u0275element(52, "i", 28);
        \u0275\u0275text(53, " Book a demo");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(54, "div", 29)(55, "span");
        \u0275\u0275element(56, "i", 30);
        \u0275\u0275text(57, " Connects to Outlook & Teams");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(58, "span");
        \u0275\u0275element(59, "i", 31);
        \u0275\u0275text(60, " Human-in-the-loop by design");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(61, "span");
        \u0275\u0275element(62, "i", 32);
        \u0275\u0275text(63, " Multi-tenant SaaS");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(64, "div", 33)(65, "div", 34)(66, "div", 35)(67, "span", 36);
        \u0275\u0275element(68, "i")(69, "i")(70, "i");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(71, "span", 37);
        \u0275\u0275text(72, "Sense \xB7 Submission SUB-10482");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(73, "div", 38);
        \u0275\u0275repeaterCreate(74, LandingComponent_For_75_Template, 5, 6, "span", 39, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(76, "div", 40)(77, "div", 41)(78, "div")(79, "div", 42);
        \u0275\u0275text(80, "Harborview Cold Storage LLC");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(81, "div", 43);
        \u0275\u0275text(82, "Commercial Property \xB7 Savannah, GA \xB7 $48.2M TIV \xB7 6 locations");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(83, "div", 44)(84, "span", 45);
        \u0275\u0275element(85, "i", 46);
        \u0275\u0275text(86, "In appetite");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(87, "span", 47);
        \u0275\u0275element(88, "i", 48);
        \u0275\u0275text(89, "Hot");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(90, "span", 49);
        \u0275\u0275element(91, "i", 50);
        \u0275\u0275text(92, "7h to SLA");
        \u0275\u0275elementEnd()()();
        \u0275\u0275element(93, "sense-score-ring", 51);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(94, "div", 52)(95, "div", 53)(96, "div", 54);
        \u0275\u0275element(97, "i", 55);
        \u0275\u0275text(98, " Extracted");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(99, "div", 56)(100, "span");
        \u0275\u0275text(101, "Occupancy");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(102, "b");
        \u0275\u0275text(103, "Cold storage");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(104, "em");
        \u0275\u0275text(105, "98%");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(106, "div", 56)(107, "span");
        \u0275\u0275text(108, "Construction");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(109, "b");
        \u0275\u0275text(110, "MNC");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(111, "em");
        \u0275\u0275text(112, "96%");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(113, "div", 56)(114, "span");
        \u0275\u0275text(115, "Sprinklered");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(116, "b");
        \u0275\u0275text(117, "91% TIV");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(118, "em");
        \u0275\u0275text(119, "94%");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(120, "div", 56)(121, "span");
        \u0275\u0275text(122, "5-yr loss ratio");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(123, "b");
        \u0275\u0275text(124, "6%");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(125, "em");
        \u0275\u0275text(126, "97%");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(127, "div", 53)(128, "div", 54);
        \u0275\u0275element(129, "i", 57);
        \u0275\u0275text(130, " Missing info");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(131, "div", 58);
        \u0275\u0275element(132, "i", 59);
        \u0275\u0275text(133, " Roof age, Loc 3 & 5");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(134, "div", 58);
        \u0275\u0275element(135, "i", 60);
        \u0275\u0275text(136, " Spoilage sub-limit");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(137, "button", 61);
        \u0275\u0275element(138, "i", 62);
        \u0275\u0275text(139, " Request from broker");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(140, "div", 63);
        \u0275\u0275element(141, "i", 10);
        \u0275\u0275elementStart(142, "span")(143, "b");
        \u0275\u0275text(144, "Risk summary:");
        \u0275\u0275elementEnd();
        \u0275\u0275text(145, " Well-protected cold-storage portfolio with modest coastal wind exposure. Recommend quoting within 24h.");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(146, "div", 64)(147, "div", 65);
        \u0275\u0275element(148, "i", 66);
        \u0275\u0275text(149, " Sense \xB7 Teams ");
        \u0275\u0275elementStart(150, "span", 67);
        \u0275\u0275text(151, "now");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(152, "div", 68);
        \u0275\u0275element(153, "i", 69);
        \u0275\u0275text(154, " SLA breached: Northwind renewal");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(155, "div", 70);
        \u0275\u0275text(156, "Renewal quote at +4.6% is ready for you.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(157, "div", 71)(158, "span", 72);
        \u0275\u0275text(159, "Prepare quote");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(160, "span", 73);
        \u0275\u0275text(161, "Open");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(162, "div", 74)(163, "div", 65);
        \u0275\u0275element(164, "i", 31);
        \u0275\u0275text(165, " Approval needed");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(166, "div", 68);
        \u0275\u0275text(167, "Quote: $228,500");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(168, "div", 70);
        \u0275\u0275text(169, "Drafted by Sense Agent \xB7 91% confidence");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(170, "div", 71)(171, "span", 75);
        \u0275\u0275text(172, "Edit");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(173, "span", 76);
        \u0275\u0275element(174, "i", 77);
        \u0275\u0275text(175, " Approve & send");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(176, "div", 78)(177, "div", 79);
        \u0275\u0275repeaterCreate(178, LandingComponent_For_179_Template, 3, 2, "span", 80, _forTrack1);
        \u0275\u0275repeaterCreate(180, LandingComponent_For_181_Template, 3, 2, "span", 81, _forTrack2);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(182, "section", 82)(183, "div", 83)(184, "span", 84);
        \u0275\u0275text(185, "The problem");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(186, "h2");
        \u0275\u0275text(187, "Underwriters are drowning in inboxes, not underwriting.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(188, "p", 85);
        \u0275\u0275text(189, "Most of an underwriter's day goes to reading, re-keying and chasing. The judgement work gets what is left.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(190, "div", 86);
        \u0275\u0275repeaterCreate(191, LandingComponent_For_192_Template, 7, 3, "div", 87, _forTrack3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(193, "div", 88);
        \u0275\u0275repeaterCreate(194, LandingComponent_For_195_Template, 7, 3, "div", 89, _forTrack1);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(196, "section", 90)(197, "div", 91)(198, "div", 83)(199, "span", 84);
        \u0275\u0275text(200, "One workspace, every submission");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(201, "h2");
        \u0275\u0275text(202, "Everything you need to decide, before you open the attachments.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(203, "div", 92);
        \u0275\u0275repeaterCreate(204, LandingComponent_For_205_Template, 10, 3, "div", 93, _forTrack3);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(206, "section", 94)(207, "div", 83)(208, "span", 84);
        \u0275\u0275text(209, "How it works");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(210, "h2");
        \u0275\u0275text(211, "A pipeline that starts the moment the email lands.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(212, "p", 85);
        \u0275\u0275text(213, "No portals for brokers to learn and no forwarding rules for underwriters to remember.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(214, "div", 95);
        \u0275\u0275repeaterCreate(215, LandingComponent_For_216_Template, 9, 4, "div", 96, _forTrack3);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(217, "section", 97)(218, "div", 98)(219, "div")(220, "span", 99);
        \u0275\u0275text(221, "Outlook & Teams, built in");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(222, "h2");
        \u0275\u0275text(223, "Your inbox, your chats and your risks, in one workspace.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(224, "p", 100);
        \u0275\u0275text(225, " Sense connects to your Outlook mailbox and Teams through Microsoft Graph, so broker threads, nudges and approvals sit right next to the submission data. No switching between apps. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(226, "div", 101)(227, "div", 102);
        \u0275\u0275element(228, "i", 103);
        \u0275\u0275elementStart(229, "div")(230, "b");
        \u0275\u0275text(231, "Outlook");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(232, "span");
        \u0275\u0275text(233, "Shared-mailbox ingestion, in-thread replies");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(234, "div", 102);
        \u0275\u0275element(235, "i", 104);
        \u0275\u0275elementStart(236, "div")(237, "b");
        \u0275\u0275text(238, "Teams");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(239, "span");
        \u0275\u0275text(240, "Chats and approval cards inside Sense");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(241, "div", 102);
        \u0275\u0275element(242, "i", 105);
        \u0275\u0275elementStart(243, "div")(244, "b");
        \u0275\u0275text(245, "Your stack");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(246, "span");
        \u0275\u0275text(247, "Rating, policy admin, CAT models via API");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275elementStart(248, "div", 106);
        \u0275\u0275repeaterCreate(249, LandingComponent_For_250_Template, 9, 6, "div", 107, _forTrack3);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(251, "section", 108)(252, "div", 109)(253, "div")(254, "span", 84);
        \u0275\u0275text(255, "Agentic actions, human in the loop");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(256, "h2");
        \u0275\u0275text(257, "Agents prepare the work. You make the call.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(258, "p", 110);
        \u0275\u0275text(259, " Ask Sense from any submission or the chat panel: ");
        \u0275\u0275elementStart(260, "i");
        \u0275\u0275text(261, '"Prepare a quote for Harborview"');
        \u0275\u0275elementEnd();
        \u0275\u0275text(262, " or ");
        \u0275\u0275elementStart(263, "i");
        \u0275\u0275text(264, '"Draft a decline for Bayou"');
        \u0275\u0275elementEnd();
        \u0275\u0275text(265, ". Sense drafts it, shows its reasoning, and waits. Nothing is sent or committed until you approve it with one click. ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(266, "div", 111);
        \u0275\u0275repeaterCreate(267, LandingComponent_For_268_Template, 7, 3, "div", 112, _forTrack3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(269, "a", 113);
        \u0275\u0275element(270, "i", 10);
        \u0275\u0275text(271, " Try Ask Sense");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(272, "div", 114)(273, "div", 115)(274, "span", 116);
        \u0275\u0275element(275, "i", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275text(276, " Ask Sense");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(277, "div", 117)(278, "div", 118);
        \u0275\u0275text(279, "Bayou Petrochem: in appetite? If not, draft a decline.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(280, "div", 119)(281, "div", 120);
        \u0275\u0275element(282, "i", 121);
        \u0275\u0275text(283, " Read SUB-10479 \xB7 Checked guidelines \xB7 Drafted letter");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(284, "p");
        \u0275\u0275text(285, "No. Petrochemical processing is a ");
        \u0275\u0275elementStart(286, "b");
        \u0275\u0275text(287, "prohibited class");
        \u0275\u0275elementEnd();
        \u0275\u0275text(288, " and 100% of TIV sits in Tier 1 wind. I've drafted a constructive decline that points the broker to our target classes.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(289, "div", 122)(290, "div", 123)(291, "span", 124);
        \u0275\u0275element(292, "i", 125);
        \u0275\u0275text(293, " Decline letter");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(294, "span", 126);
        \u0275\u0275text(295, "96% confidence");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(296, "div", 127);
        \u0275\u0275element(297, "i", 128);
        \u0275\u0275text(298, " On approval: replies in the broker's Outlook thread & sets status to Declined");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(299, "div", 129)(300, "span", 130);
        \u0275\u0275text(301, "Reject");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(302, "span", 130);
        \u0275\u0275text(303, "Edit");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(304, "span", 131);
        \u0275\u0275element(305, "i", 77);
        \u0275\u0275text(306, " Approve & send");
        \u0275\u0275elementEnd()()()()()()()();
        \u0275\u0275elementStart(307, "section", 132)(308, "div", 91)(309, "div", 83)(310, "span", 84);
        \u0275\u0275text(311, "Security & control");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(312, "h2");
        \u0275\u0275text(313, "Enterprise-grade by default. Your guardrails, your data.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(314, "div", 86);
        \u0275\u0275repeaterCreate(315, LandingComponent_For_316_Template, 7, 3, "div", 133, _forTrack3);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(317, "section", 82)(318, "div", 83)(319, "span", 84);
        \u0275\u0275text(320, "What underwriting teams say");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(321, "h2");
        \u0275\u0275text(322, "Less re-keying. More underwriting.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(323, "div", 86);
        \u0275\u0275repeaterCreate(324, LandingComponent_For_325_Template, 9, 3, "figure", 134, _forTrack4);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(326, "section", 135)(327, "div", 136);
        \u0275\u0275element(328, "div", 137);
        \u0275\u0275elementStart(329, "h2");
        \u0275\u0275text(330, "Ready to give every underwriter a team of agents?");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(331, "p");
        \u0275\u0275text(332, "Connect a shared mailbox and see your own submissions triaged in under an hour.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(333, "div", 138)(334, "a", 139);
        \u0275\u0275text(335, "Open the workspace ");
        \u0275\u0275element(336, "i", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(337, "a", 140);
        \u0275\u0275element(338, "i", 28);
        \u0275\u0275text(339, " Book a demo");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(340, "footer", 141)(341, "div", 142)(342, "div")(343, "a", 8)(344, "span", 9);
        \u0275\u0275element(345, "i", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(346, "span", 143);
        \u0275\u0275text(347, "Sense");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(348, "p", 144);
        \u0275\u0275text(349, "The AI workbench for commercial underwriters.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(350, "div")(351, "div", 145);
        \u0275\u0275text(352, "Product");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(353, LandingComponent_For_354_Template, 2, 2, "a", 13, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(355, "div")(356, "div", 145);
        \u0275\u0275text(357, "Solutions");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(358, "a");
        \u0275\u0275text(359, "Carriers");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(360, "a");
        \u0275\u0275text(361, "MGAs");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(362, "a");
        \u0275\u0275text(363, "Wholesalers");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(364, "a");
        \u0275\u0275text(365, "Program administrators");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(366, "div")(367, "div", 145);
        \u0275\u0275text(368, "Company");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(369, "a");
        \u0275\u0275text(370, "About");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(371, "a");
        \u0275\u0275text(372, "Careers");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(373, "a");
        \u0275\u0275text(374, "Trust center");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(375, "a");
        \u0275\u0275text(376, "Contact");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(377, "div", 146)(378, "span");
        \u0275\u0275text(379);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(380, "span", 147)(381, "span", 148);
        \u0275\u0275element(382, "i", 31);
        \u0275\u0275text(383, "SOC 2 Type II (in progress)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(384, "a");
        \u0275\u0275text(385, "Privacy");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(386, "a");
        \u0275\u0275text(387, "Terms");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(23);
        \u0275\u0275classProp("open", ctx.menuOpen());
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.navLinks);
        \u0275\u0275advance(10);
        \u0275\u0275property("ngClass", ctx.menuOpen() ? "bi-x-lg" : "bi-list");
        \u0275\u0275advance(40);
        \u0275\u0275repeater(ctx.heroStages);
        \u0275\u0275advance(19);
        \u0275\u0275property("value", 88)("size", 70);
        \u0275\u0275advance(85);
        \u0275\u0275repeater(ctx.workflows);
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.workflows);
        \u0275\u0275advance(11);
        \u0275\u0275repeater(ctx.problems);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.stats);
        \u0275\u0275advance(10);
        \u0275\u0275repeater(ctx.features);
        \u0275\u0275advance(11);
        \u0275\u0275repeater(ctx.steps);
        \u0275\u0275advance(34);
        \u0275\u0275repeater(ctx.nudges);
        \u0275\u0275advance(18);
        \u0275\u0275repeater(ctx.agentActions);
        \u0275\u0275advance(48);
        \u0275\u0275repeater(ctx.security);
        \u0275\u0275advance(9);
        \u0275\u0275repeater(ctx.testimonials);
        \u0275\u0275advance(29);
        \u0275\u0275repeater(ctx.navLinks);
        \u0275\u0275advance(26);
        \u0275\u0275textInterpolate1("\xA9 ", ctx.year, " Sense. All rights reserved.");
      }
    }, dependencies: [RouterLink, NgClass, ScoreRingComponent], styles: ['\n\n[_nghost-%COMP%] {\n  display: block;\n  background: var(--surface);\n  overflow-x: hidden;\n}\n.wrap-x[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding-left: 24px;\n  padding-right: 24px;\n}\n.center[_ngcontent-%COMP%] {\n  text-align: center;\n  justify-content: center;\n}\n.announce[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  padding: 8px 16px;\n  font-size: 12.5px;\n  color: #dcdcf7;\n  background: #0b0a1f;\n  text-align: center;\n}\n.announce[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #b9b2ff;\n  font-weight: 600;\n}\n.pill-new[_ngcontent-%COMP%] {\n  background: #5245e4;\n  color: #fff;\n  height: 20px;\n}\n.hero[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  color: #fff;\n  padding-bottom: 28px;\n  background:\n    radial-gradient(\n      1200px 600px at 80% -10%,\n      rgba(82, 69, 228, 0.55),\n      transparent 60%),\n    linear-gradient(\n      180deg,\n      #14123a 0%,\n      #0f1024 100%);\n}\n.glow[_ngcontent-%COMP%] {\n  position: absolute;\n  border-radius: 50%;\n  filter: blur(80px);\n  pointer-events: none;\n}\n.g1[_ngcontent-%COMP%] {\n  width: 420px;\n  height: 420px;\n  background: rgba(14, 165, 164, 0.22);\n  left: -120px;\n  top: 220px;\n}\n.g2[_ngcontent-%COMP%] {\n  width: 360px;\n  height: 360px;\n  background: rgba(124, 111, 247, 0.35);\n  right: 10%;\n  top: 40%;\n}\n.nav[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 5;\n  display: flex;\n  align-items: center;\n  gap: 28px;\n  height: 72px;\n}\n.brand[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  text-decoration: none;\n}\n.brand[_ngcontent-%COMP%]:hover {\n  text-decoration: none;\n}\n.logo[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  font-size: 16px;\n}\n.name[_ngcontent-%COMP%] {\n  font-size: 19px;\n  font-weight: 750;\n  color: #fff;\n  letter-spacing: -0.02em;\n}\n.name.dark[_ngcontent-%COMP%] {\n  color: var(--text);\n}\n.links[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 24px;\n}\n.links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #c8c9e6;\n  font-size: 13.5px;\n  font-weight: 550;\n  text-decoration: none;\n}\n.links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: #fff;\n}\n.nav-cta[_ngcontent-%COMP%] {\n  margin-left: auto;\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.login[_ngcontent-%COMP%] {\n  color: #c8c9e6;\n  font-size: 13.5px;\n  font-weight: 550;\n}\n.login[_ngcontent-%COMP%]:hover {\n  color: #fff;\n  text-decoration: none;\n}\n.burger[_ngcontent-%COMP%] {\n  display: none;\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 22px;\n  cursor: pointer;\n}\n.mobile-only[_ngcontent-%COMP%] {\n  display: none !important;\n}\n.btn-light[_ngcontent-%COMP%] {\n  background: #fff;\n  color: #1a1650;\n  border-color: #fff;\n}\n.btn-light[_ngcontent-%COMP%]:hover {\n  background: #ecebff;\n}\n.btn-ghost-light[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.06);\n  color: #fff;\n  border-color: rgba(255, 255, 255, 0.22);\n}\n.btn-ghost-light[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.14);\n}\n.hero-grid[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  display: grid;\n  grid-template-columns: 1.02fr 1fr;\n  gap: 48px;\n  align-items: center;\n  padding-top: 48px;\n  padding-bottom: 56px;\n}\n.eyebrow-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 12px;\n  border-radius: 999px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #d9d5ff;\n  background: rgba(124, 111, 247, 0.16);\n  border: 1px solid rgba(169, 159, 255, 0.3);\n}\n.hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 52px;\n  line-height: 1.06;\n  letter-spacing: -0.035em;\n  font-weight: 800;\n  margin: 20px 0 18px;\n}\n.grad[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #a99fff,\n      #5eead4);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n.lead[_ngcontent-%COMP%] {\n  font-size: 17px;\n  line-height: 1.6;\n  color: #c8c9e6;\n  max-width: 560px;\n}\n.hero-ctas[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 28px;\n}\n.hero-proof[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 18px;\n  margin-top: 28px;\n  font-size: 12.5px;\n  color: #9fa1c9;\n}\n.hero-proof[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: #a99fff;\n  margin-right: 4px;\n}\n.mock[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 28px 0 40px;\n}\n.mock-window[_ngcontent-%COMP%] {\n  background: var(--surface);\n  color: var(--text);\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.08);\n  transform: perspective(1400px) rotateY(-4deg) rotateX(2deg);\n}\n.mw-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 14px;\n  background: var(--surface-3);\n  border-bottom: 1px solid var(--border);\n}\n.dots[_ngcontent-%COMP%] {\n  display: inline-flex;\n  gap: 6px;\n}\n.dots[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #d5d9e2;\n}\n.dots[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:first-child {\n  background: #ff6b6b;\n}\n.dots[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(2) {\n  background: #ffc24b;\n}\n.dots[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]:nth-child(3) {\n  background: #36d399;\n}\n.mw-title[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-2);\n  font-weight: 600;\n}\n.mw-pipeline[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  padding: 10px 14px;\n  border-bottom: 1px solid var(--border);\n  overflow: hidden;\n}\n.stage[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 600;\n  white-space: nowrap;\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: var(--surface-3);\n  color: var(--text-3);\n  transition: all 0.3s;\n}\n.stage.done[_ngcontent-%COMP%] {\n  background: var(--success-50);\n  color: var(--success);\n}\n.stage.run[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n}\n.mw-body[_ngcontent-%COMP%] {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.mw-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n  align-items: flex-start;\n}\n.mw-insured[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 16px;\n}\n.mw-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-2);\n  margin-top: 2px;\n}\n.mw-cols[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.2fr 1fr;\n  gap: 10px;\n}\n.mw-card[_ngcontent-%COMP%] {\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  padding: 10px 12px;\n}\n.mw-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--text-3);\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  margin-bottom: 6px;\n}\n.mw-label[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.field[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr auto 34px;\n  gap: 6px;\n  font-size: 12px;\n  padding: 3px 0;\n}\n.field[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--text-2);\n}\n.field[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  font-style: normal;\n  color: var(--success);\n  font-size: 11px;\n  text-align: right;\n}\n.miss[_ngcontent-%COMP%] {\n  font-size: 12px;\n  padding: 3px 0;\n  display: flex;\n  gap: 6px;\n}\n.mini-btn[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  width: 100%;\n  border: 1px solid var(--primary-200);\n  background: var(--primary-50);\n  color: var(--primary);\n  border-radius: 7px;\n  font-size: 11.5px;\n  font-weight: 600;\n  padding: 5px;\n  cursor: default;\n}\n.mw-summary[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  font-size: 12px;\n  line-height: 1.5;\n  padding: 10px 12px;\n  border-radius: 10px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--primary-50),\n      #effcfb);\n  color: var(--text-2);\n}\n.mw-summary[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.float[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 250px;\n  background: var(--surface);\n  color: var(--text);\n  border-radius: 12px;\n  padding: 12px 14px;\n  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);\n  animation: _ngcontent-%COMP%_floaty 6s ease-in-out infinite;\n}\n.teams-card[_ngcontent-%COMP%] {\n  top: -6px;\n  right: -28px;\n  border-top: 3px solid var(--teams);\n}\n.approve-card[_ngcontent-%COMP%] {\n  bottom: 0;\n  left: -36px;\n  border-top: 3px solid var(--success);\n  animation-delay: -3s;\n}\n@keyframes _ngcontent-%COMP%_floaty {\n  0%, 100% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-8px);\n  }\n}\n.fc-head[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--text-3);\n  font-weight: 600;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.fc-head[_ngcontent-%COMP%]   .bi-microsoft-teams[_ngcontent-%COMP%] {\n  color: var(--teams);\n}\n.fc-head[_ngcontent-%COMP%]   .bi-shield-check[_ngcontent-%COMP%] {\n  color: var(--success);\n}\n.now[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n.fc-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 13px;\n  margin-top: 6px;\n}\n.fc-body[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-2);\n  margin-top: 2px;\n}\n.fc-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  margin-top: 10px;\n}\n.fb[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 600;\n  padding: 4px 9px;\n  border-radius: 6px;\n  background: var(--surface-3);\n  color: var(--text-2);\n}\n.fb.primary[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: #fff;\n}\n.fb.success[_ngcontent-%COMP%] {\n  background: var(--success);\n  color: #fff;\n  margin-left: auto;\n}\n.fb.ghost[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--border-strong);\n}\n.chips-strip[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  overflow: hidden;\n  padding: 6px 0;\n  -webkit-mask-image:\n    linear-gradient(\n      90deg,\n      transparent,\n      #000 10%,\n      #000 90%,\n      transparent);\n  mask-image:\n    linear-gradient(\n      90deg,\n      transparent,\n      #000 10%,\n      #000 90%,\n      transparent);\n}\n.chips-track[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  width: max-content;\n  animation: _ngcontent-%COMP%_marquee 40s linear infinite;\n}\n.wchip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 14px;\n  border-radius: 999px;\n  font-size: 13px;\n  color: #dcdcf7;\n  white-space: nowrap;\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n}\n.wchip[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: #a99fff;\n}\n@keyframes _ngcontent-%COMP%_marquee {\n  to {\n    transform: translateX(-50%);\n  }\n}\n.section[_ngcontent-%COMP%] {\n  padding-top: 80px;\n  padding-bottom: 80px;\n}\n.section.alt[_ngcontent-%COMP%] {\n  background: var(--bg);\n}\n.sec-head[_ngcontent-%COMP%] {\n  max-width: 720px;\n}\n.sec-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 36px;\n  line-height: 1.15;\n  letter-spacing: -0.03em;\n  font-weight: 800;\n  margin: 10px 0 12px;\n}\n.sec-head[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n.eyebrow[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.eyebrow.light[_ngcontent-%COMP%] {\n  color: #a99fff;\n}\n.ic[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 12px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--primary-50);\n  color: var(--primary);\n  font-size: 19px;\n}\n.prob[_ngcontent-%COMP%] {\n  padding: 22px;\n}\n.prob[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 14px 0 6px;\n}\n.stats[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 1px;\n  background: var(--border);\n  border: 1px solid var(--border);\n  border-radius: var(--radius-lg);\n  overflow: hidden;\n}\n.stat[_ngcontent-%COMP%] {\n  background: var(--surface);\n  padding: 24px;\n}\n.sv[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 800;\n  letter-spacing: -0.03em;\n  color: var(--primary);\n}\n.sv[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 15px;\n  color: var(--text-2);\n  font-weight: 600;\n  letter-spacing: 0;\n}\n.sl[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--text-2);\n  margin-top: 6px;\n}\n.feat[_ngcontent-%COMP%] {\n  padding: 26px;\n}\n.feat[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 18px;\n  margin: 14px 0 8px;\n}\n.feat[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 14px 0 0;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.feat[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--text-2);\n  background: var(--surface-3);\n  border-radius: 999px;\n  padding: 4px 10px;\n}\n.feat[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: var(--success);\n  margin-right: 4px;\n}\n.steps[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n}\n.step[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 22px;\n  border-radius: var(--radius-lg);\n  border: 1px solid var(--border);\n  background: var(--surface);\n}\n.step[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 14px 0 6px;\n}\n.step[_ngcontent-%COMP%]:not(:last-child)::after {\n  content: "\\f138";\n  font-family: "bootstrap-icons";\n  position: absolute;\n  right: -14px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: var(--surface);\n  border: 1px solid var(--border);\n  color: var(--primary);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  z-index: 1;\n}\n.step-num[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 18px;\n  right: 20px;\n  font-size: 32px;\n  font-weight: 800;\n  color: var(--surface-3);\n}\n.section.dark[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      180deg,\n      #14123a,\n      #0f1024);\n  color: #fff;\n}\n.section.dark[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 36px;\n  line-height: 1.15;\n  letter-spacing: -0.03em;\n  font-weight: 800;\n  margin: 10px 0 14px;\n}\n.int-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 56px;\n  align-items: center;\n}\n.lead-sm[_ngcontent-%COMP%] {\n  color: #c8c9e6;\n  font-size: 16px;\n  line-height: 1.6;\n}\n.int-badges[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  margin-top: 28px;\n}\n.int[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  align-items: center;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: rgba(255, 255, 255, 0.05);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n}\n.int[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  font-size: 24px;\n}\n.int[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n}\n.int[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: #9fa1c9;\n}\n.nudge-stack[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.nudge[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  padding: 12px 14px;\n  border-radius: 12px;\n  background: #fff;\n  color: var(--text);\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);\n  animation: fadeUp 0.5s ease both;\n}\n.nudge[_ngcontent-%COMP%]:nth-child(even) {\n  margin-left: 32px;\n}\n.n-ic[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 16px;\n  flex-shrink: 0;\n}\n.t-danger[_ngcontent-%COMP%] {\n  background: var(--danger-50);\n  color: var(--danger);\n}\n.t-warning[_ngcontent-%COMP%] {\n  background: var(--warning-50);\n  color: var(--warning);\n}\n.t-info[_ngcontent-%COMP%] {\n  background: var(--info-50);\n  color: var(--info);\n}\n.t-primary[_ngcontent-%COMP%] {\n  background: var(--primary-50);\n  color: var(--primary);\n}\n.t-success[_ngcontent-%COMP%] {\n  background: var(--success-50);\n  color: var(--success);\n}\n.n-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 13px;\n}\n.n-body[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--text-2);\n}\n.n-ch[_ngcontent-%COMP%] {\n  color: #a3a9b8;\n  font-size: 16px;\n}\n.agents-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 56px;\n  align-items: center;\n}\n.agents-grid[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 36px;\n  line-height: 1.15;\n  letter-spacing: -0.03em;\n  font-weight: 800;\n  margin: 10px 0 6px;\n}\n.mini-feat[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.mini-feat[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  font-size: 20px;\n  color: var(--primary);\n}\n.chat-mock[_ngcontent-%COMP%] {\n  overflow: hidden;\n  box-shadow: var(--shadow-lg);\n}\n.cm-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 16px;\n  border-bottom: 1px solid var(--border);\n  font-weight: 650;\n}\n.cm-logo[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  font-size: 13px;\n}\n.cm-body[_ngcontent-%COMP%] {\n  padding: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  background: var(--surface-2);\n}\n.cm-user[_ngcontent-%COMP%] {\n  align-self: flex-end;\n  max-width: 80%;\n  background: var(--primary-50);\n  border: 1px solid var(--primary-100);\n  padding: 9px 13px;\n  border-radius: 14px 14px 4px 14px;\n  font-size: 13px;\n}\n.cm-bot[_ngcontent-%COMP%] {\n  font-size: 13px;\n  line-height: 1.55;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.cm-tools[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--text-2);\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: 8px;\n  padding: 6px 10px;\n}\n.cm-action[_ngcontent-%COMP%] {\n  background: var(--surface);\n  border: 1px solid var(--primary-200);\n  box-shadow: 0 0 0 3px var(--primary-50);\n  border-radius: 12px;\n  padding: 12px 14px;\n}\n.fb.dark-t[_ngcontent-%COMP%] {\n  color: var(--text-2);\n}\n.sec-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  padding: 18px;\n  border-radius: var(--radius);\n  background: var(--surface);\n  border: 1px solid var(--border);\n}\n.sec-item[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  font-size: 22px;\n  color: var(--primary);\n}\n.quote[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.quote[_ngcontent-%COMP%]   blockquote[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  line-height: 1.6;\n  color: var(--text);\n}\n.quote[_ngcontent-%COMP%]   figcaption[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  font-size: 13px;\n}\n.quote[_ngcontent-%COMP%]   figcaption[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--text-3);\n}\n.q-ic[_ngcontent-%COMP%] {\n  font-size: 28px;\n  color: var(--primary-200);\n  line-height: 1;\n}\n.cta-wrap[_ngcontent-%COMP%] {\n  padding-bottom: 80px;\n}\n.cta[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  text-align: center;\n  color: #fff;\n  border-radius: 24px;\n  padding: 64px 24px;\n  background:\n    radial-gradient(\n      800px 300px at 50% 0%,\n      rgba(124, 111, 247, 0.6),\n      transparent 70%),\n    linear-gradient(\n      135deg,\n      #1b1854,\n      #0f1024);\n}\n.cta[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 36px;\n  letter-spacing: -0.03em;\n  font-weight: 800;\n  position: relative;\n}\n.cta[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #c8c9e6;\n  font-size: 16px;\n  margin-top: 10px;\n  position: relative;\n}\n.cta[_ngcontent-%COMP%]   .hero-ctas[_ngcontent-%COMP%] {\n  position: relative;\n}\n.g3[_ngcontent-%COMP%] {\n  width: 300px;\n  height: 300px;\n  background: rgba(14, 165, 164, 0.3);\n  right: -60px;\n  bottom: -120px;\n}\n.footer[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--border);\n  padding-top: 48px;\n  background: var(--surface);\n}\n.foot-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1fr 1fr;\n  gap: 24px;\n}\n.foot-grid[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:not(.brand) {\n  display: block;\n  font-size: 13px;\n  color: var(--text-2);\n  padding: 3px 0;\n  cursor: pointer;\n}\n.f-h[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: var(--text-3);\n  margin-bottom: 8px;\n}\n.foot-bottom[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-top: 36px;\n  padding-top: 18px;\n  padding-bottom: 28px;\n  border-top: 1px solid var(--border);\n  font-size: 12.5px;\n  color: var(--text-3);\n}\n.foot-bottom[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--text-2);\n  cursor: pointer;\n}\n@media (max-width: 1100px) {\n  .steps[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .step[_ngcontent-%COMP%]::after {\n    display: none;\n  }\n  .stats[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 900px) {\n  .hero-grid[_ngcontent-%COMP%], .int-grid[_ngcontent-%COMP%], .agents-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 36px;\n  }\n  .hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 38px;\n  }\n  .sec-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .section.dark[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .agents-grid[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .cta[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 28px;\n  }\n  .links[_ngcontent-%COMP%] {\n    display: none;\n    position: absolute;\n    top: 64px;\n    left: 16px;\n    right: 16px;\n    flex-direction: column;\n    gap: 4px;\n    padding: 12px;\n    background: #1b1854;\n    border: 1px solid rgba(255, 255, 255, 0.12);\n    border-radius: 14px;\n  }\n  .links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n    padding: 8px 10px;\n  }\n  .links.open[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .mobile-only[_ngcontent-%COMP%] {\n    display: inline-flex !important;\n  }\n  .login[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .burger[_ngcontent-%COMP%] {\n    display: inline-flex;\n  }\n  .mock-window[_ngcontent-%COMP%] {\n    transform: none;\n  }\n  .teams-card[_ngcontent-%COMP%] {\n    right: 0;\n  }\n  .approve-card[_ngcontent-%COMP%] {\n    left: 0;\n  }\n  .foot-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .nudge[_ngcontent-%COMP%]:nth-child(even) {\n    margin-left: 0;\n  }\n}\n@media (max-width: 560px) {\n  .steps[_ngcontent-%COMP%], .stats[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .mw-cols[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .float[_ngcontent-%COMP%] {\n    position: relative;\n    width: auto;\n    margin-top: 12px;\n    left: auto;\n    right: auto;\n    top: auto;\n    bottom: auto;\n  }\n  .hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 32px;\n  }\n  .wrap-x[_ngcontent-%COMP%] {\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n}\n/*# sourceMappingURL=landing.component-PTHTXXHA.css.map */'], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LandingComponent, { className: "LandingComponent", filePath: "src/app/features/landing/landing.component.ts", lineNumber: 18 });
})();
export {
  LandingComponent
};
//# sourceMappingURL=chunk-6S5BYYLT.js.map
