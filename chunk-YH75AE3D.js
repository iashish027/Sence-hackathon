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
  AgentApi,
  MarkdownPipe
} from "./chunk-6XHDBENQ.js";
import {
  RouterLink
} from "./chunk-GVTWDDCV.js";
import {
  DestroyRef,
  InputFlags,
  __spreadProps,
  __spreadValues,
  computed,
  effect,
  inject,
  input,
  of,
  output,
  signal,
  switchMap,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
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
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-7TRY75ZQ.js";

// src/app/core/mock-data/time.ts
var HOUR = 36e5;
var hoursAgo = (h) => new Date(Date.now() - h * HOUR).toISOString();
var hoursFromNow = (h) => new Date(Date.now() + h * HOUR).toISOString();
var daysFromNow = (d) => {
  const dt = new Date(Date.now() + d * 24 * HOUR);
  dt.setHours(0, 0, 0, 0);
  return dt.toISOString();
};
var minutesAgo = (m) => new Date(Date.now() - m * 6e4).toISOString();
var counter = 1e3;
var uid = (prefix) => `${prefix}_${(++counter).toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// src/app/core/mock-data/conversations.data.ts
var CONVERSATIONS = [
  {
    id: "c_morning",
    title: "Morning briefing",
    updatedAt: hoursAgo(3),
    channel: "web",
    messages: [
      { id: "m1", role: "user", at: hoursAgo(3.1), content: "What should I focus on this morning?" },
      {
        id: "m2",
        role: "assistant",
        at: hoursAgo(3),
        steps: [
          { id: "s1", tool: "list_submissions", label: "Checked 9 open submissions assigned to you", status: "done" },
          { id: "s2", tool: "check_sla", label: "Checked SLA timers", status: "done" }
        ],
        content: "Good morning Alex. Here is your focus list, ranked by urgency \xD7 value:\n\n1. **Northwind Pharma (renewal)**: the SLA is **breached**. A renewal quote at +4.6% is ready.\n2. **Harborview Cold Storage**: hot (88) and in appetite. About 7h of SLA left.\n3. **Bayou Petrochem**: out of appetite. A decline letter is drafted for your approval.\n4. **Coastal Breeze**: your referral to Daniel has been pending for 26h. Consider a nudge.\n\nShould I prepare the Northwind renewal quote now?",
        citations: [{ label: "SUB-2026-10466", submissionId: "sub_northwind" }, { label: "SUB-2026-10482", submissionId: "sub_harborview" }]
      }
    ]
  },
  {
    id: "c_bayou",
    title: "Bayou Petrochem \u2013 appetite check",
    updatedAt: hoursAgo(1.2),
    channel: "outlook",
    submissionId: "sub_bayou",
    messages: [
      { id: "m1", role: "user", at: hoursAgo(1.3), content: "Is Bayou Petrochem in appetite? If not, draft a decline." },
      {
        id: "m2",
        role: "assistant",
        at: hoursAgo(1.2),
        steps: [
          { id: "s1", tool: "get_submission", label: "Read SUB-2026-10479", status: "done" },
          { id: "s2", tool: "check_appetite", label: "Checked PROP-UG & CAT-UG guidelines", status: "done" },
          { id: "s3", tool: "draft_decline_letter", label: "Drafted decline letter", status: "done" }
        ],
        content: "No. Bayou Petrochem is **out of appetite**:\n\n- Petrochemical processing is a **prohibited class** (PROP-UG \xA72.4)\n- 100% of TIV is in Tier 1 wind, and the 5-yr loss ratio is 112%\n\nI drafted a constructive decline letter that points the broker to our target classes. It is waiting for your approval.",
        actionIds: ["act_decline_bayou"]
      }
    ]
  },
  {
    id: "c_portfolio",
    title: "Coastal exposure in Southeast",
    updatedAt: hoursAgo(26),
    channel: "teams",
    messages: [
      { id: "m1", role: "user", at: hoursAgo(26.1), content: "How much coastal TIV do we have in the Southeast pipeline?" },
      {
        id: "m2",
        role: "assistant",
        at: hoursAgo(26),
        content: "Open Southeast submissions with locations within 5 mi of the coast:\n\n| Insured | State | Coastal TIV |\n|---|---|---|\n| Coastal Breeze | SC | $57.3M |\n| Harborview | GA | $16.4M |\n| Bayou Petrochem | LA | $112M |\n\nExcluding Bayou (out of appetite), that is **$73.7M** of coastal TIV."
      }
    ]
  }
];
var SUGGESTED_PROMPTS = [
  { icon: "bi-sunrise", label: "Morning briefing", prompt: "What should I focus on today?" },
  { icon: "bi-alarm", label: "SLA risks", prompt: "Which submissions are at risk of breaching SLA?" },
  { icon: "bi-file-earmark-text", label: "Prepare a quote", prompt: "Prepare a quote for Harborview Cold Storage" },
  { icon: "bi-x-octagon", label: "Draft a decline", prompt: "Draft a decline letter for Bayou Petrochem" },
  { icon: "bi-arrow-up-right-square", label: "Referral note", prompt: "Write a referral note for Meridian Tech Campus" },
  { icon: "bi-question-circle", label: "Missing info", prompt: "What information is missing on Lakeshore Logistics? Request it from the broker." }
];

// src/app/shared/ui/chat.component.ts
var _c0 = ["scroller"];
var _c1 = ["inputEl"];
var _forTrack0 = ($index, $item) => $item.label;
var _forTrack1 = ($index, $item) => $item.id;
var _forTrack2 = ($index, $item) => $item.key;
var _c2 = () => [];
var _c3 = (a0) => ["/app/submissions", a0];
function ChatComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "div", 22)(2, "div", 23);
    \u0275\u0275elementEnd();
  }
}
function ChatComponent_Conditional_4_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 30);
    \u0275\u0275listener("click", function ChatComponent_Conditional_4_For_9_Template_button_click_0_listener() {
      const s_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.send(ctx_r3.promptFor(s_r3.prompt)));
    });
    \u0275\u0275element(1, "i", 31);
    \u0275\u0275elementStart(2, "span")(3, "span", 32);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 33);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275classMap(s_r3.icon);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(s_r3.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.promptFor(s_r3.prompt));
  }
}
function ChatComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24)(1, "span", 25);
    \u0275\u0275element(2, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 27);
    \u0275\u0275text(6, " Ask about submissions, appetite or your portfolio. Sense can also prepare quotes, referral notes, decline letters and broker emails. Nothing is sent until you approve it. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 28);
    \u0275\u0275repeaterCreate(8, ChatComponent_Conditional_4_For_9_Template, 7, 4, "button", 29, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("How can Sense help", ctx_r3.submissionLabel() ? " with " + ctx_r3.submissionLabel() : "", "?");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r3.suggestions.slice(0, ctx_r3.compact() ? 4 : 6));
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_0_Conditional_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 38);
    \u0275\u0275element(1, "i", 31);
    \u0275\u0275elementStart(2, "span", 40);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 41);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r5 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(5);
    \u0275\u0275property("title", f_r5.name);
    \u0275\u0275advance();
    \u0275\u0275classMap(ctx_r3.fileIcon(f_r5.name));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r5.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.fileSize(f_r5.size));
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_0_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275text(2, "Web search");
    \u0275\u0275elementEnd();
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275repeaterCreate(1, ChatComponent_Conditional_5_For_2_Conditional_0_Conditional_1_For_2_Template, 6, 5, "span", 38, _forTrack1);
    \u0275\u0275template(3, ChatComponent_Conditional_5_For_2_Conditional_0_Conditional_1_Conditional_3_Template, 3, 0, "span", 39);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_16_0;
    const m_r6 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater((tmp_16_0 = m_r6.attachments) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : \u0275\u0275pureFunction0(1, _c2));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(3, m_r6.webSearch ? 3 : -1);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275template(1, ChatComponent_Conditional_5_For_2_Conditional_0_Conditional_1_Template, 4, 2, "div", 36);
    \u0275\u0275elementStart(2, "div", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(1, (m_r6.attachments == null ? null : m_r6.attachments.length) || m_r6.webSearch ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r6.content);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 49);
    \u0275\u0275text(1, " Working\u2026 ");
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 50);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    const m_r6 = \u0275\u0275nextContext(3).$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", m_r6.steps.length, " step", m_r6.steps.length > 1 ? "s" : "", " ");
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_For_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 51);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_For_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 52);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_For_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 53);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275template(1, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_For_6_Conditional_1_Template, 1, 0, "i", 51)(2, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_For_6_Conditional_2_Template, 1, 0)(3, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_For_6_Conditional_3_Template, 1, 0);
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(1, s_r7.status === "running" ? 1 : s_r7.status === "done" ? 2 : 3);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(s_r7.label);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "details", 45)(1, "summary");
    \u0275\u0275template(2, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_Conditional_2_Template, 2, 0)(3, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_Conditional_3_Template, 2, 2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul");
    \u0275\u0275repeaterCreate(5, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_For_6_Template, 6, 2, "li", null, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r6 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("open", m_r6.streaming);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(2, m_r6.streaming && !m_r6.content ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(m_r6.steps);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 46);
    \u0275\u0275pipe(1, "md");
  }
  if (rf & 2) {
    const m_r6 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275property("innerHTML", \u0275\u0275pipeBind1(1, 1, m_r6.content), \u0275\u0275sanitizeHtml);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 47);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_For_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 54);
    \u0275\u0275element(1, "sense-action-review", 55);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("action", ctx)("compact", true);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ChatComponent_Conditional_5_For_2_Conditional_1_For_8_Conditional_0_Template, 2, 2, "div", 54);
  }
  if (rf & 2) {
    let tmp_25_0;
    const id_r8 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(4);
    \u0275\u0275conditional(0, (tmp_25_0 = ctx_r3.action(id_r8)) ? 0 : -1, tmp_25_0);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_9_For_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 57);
    \u0275\u0275element(1, "i", 17);
    \u0275\u0275text(2);
    \u0275\u0275element(3, "i", 58);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("href", c_r9.url, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r9.label);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_9_For_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 59);
    \u0275\u0275element(1, "i", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c3, c_r9.submissionId));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r9.label);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_9_For_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 61);
    \u0275\u0275element(1, "i", 62);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r9.label);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_9_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_9_For_4_Conditional_0_Template, 4, 2, "a", 57)(1, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_9_For_4_Conditional_1_Template, 3, 4)(2, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_9_For_4_Conditional_2_Template, 3, 1);
  }
  if (rf & 2) {
    const c_r9 = ctx.$implicit;
    \u0275\u0275conditional(0, c_r9.url ? 0 : c_r9.submissionId ? 1 : 2);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 48)(1, "span", 56);
    \u0275\u0275text(2, "Sources");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_9_For_4_Template, 3, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r6 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275repeater(m_r6.citations);
  }
}
function ChatComponent_Conditional_5_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "span", 43);
    \u0275\u0275element(2, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 44);
    \u0275\u0275template(4, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_4_Template, 7, 2, "details", 45)(5, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_5_Template, 2, 3, "div", 46)(6, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_6_Template, 1, 0, "span", 47);
    \u0275\u0275repeaterCreate(7, ChatComponent_Conditional_5_For_2_Conditional_1_For_8_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275template(9, ChatComponent_Conditional_5_For_2_Conditional_1_Conditional_9_Template, 5, 0, "div", 48);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_18_0;
    const m_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275conditional(4, (m_r6.steps == null ? null : m_r6.steps.length) ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(5, m_r6.content ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(6, m_r6.streaming ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater((tmp_18_0 = m_r6.actionIds) !== null && tmp_18_0 !== void 0 ? tmp_18_0 : \u0275\u0275pureFunction0(4, _c2));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(9, (m_r6.citations == null ? null : m_r6.citations.length) && !m_r6.streaming ? 9 : -1);
  }
}
function ChatComponent_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ChatComponent_Conditional_5_For_2_Conditional_0_Template, 4, 2, "div", 35)(1, ChatComponent_Conditional_5_For_2_Conditional_1_Template, 10, 5);
  }
  if (rf & 2) {
    const m_r6 = ctx.$implicit;
    \u0275\u0275conditional(0, m_r6.role === "user" ? 0 : 1);
  }
}
function ChatComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 34);
    \u0275\u0275repeaterCreate(1, ChatComponent_Conditional_5_For_2_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.messages());
  }
}
function ChatComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275element(1, "i", 63);
    \u0275\u0275text(2, " Drop files to attach");
    \u0275\u0275elementEnd();
  }
}
function ChatComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275element(1, "i", 60);
    \u0275\u0275text(2, " Context: ");
    \u0275\u0275elementStart(3, "b");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r3.submissionLabel());
  }
}
function ChatComponent_Conditional_10_For_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 49);
  }
}
function ChatComponent_Conditional_10_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 31);
  }
  if (rf & 2) {
    const f_r11 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(ctx_r3.fileIcon(f_r11.name));
  }
}
function ChatComponent_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 65);
    \u0275\u0275template(1, ChatComponent_Conditional_10_For_2_Conditional_1_Template, 1, 0, "i", 49)(2, ChatComponent_Conditional_10_For_2_Conditional_2_Template, 1, 2);
    \u0275\u0275elementStart(3, "span", 40);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 41);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 66);
    \u0275\u0275listener("click", function ChatComponent_Conditional_10_For_2_Template_button_click_7_listener() {
      const f_r11 = \u0275\u0275restoreView(_r10).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.removeFile(f_r11.key));
    });
    \u0275\u0275element(8, "i", 67);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r11 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("busy", f_r11.status === "uploading");
    \u0275\u0275property("title", f_r11.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(1, f_r11.status === "uploading" ? 1 : 2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(f_r11.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r11.status === "uploading" ? "Uploading\u2026" : ctx_r3.fileSize(f_r11.size));
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Remove " + f_r11.name);
  }
}
function ChatComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275repeaterCreate(1, ChatComponent_Conditional_10_For_2_Template, 9, 7, "span", 64, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.files());
  }
}
function ChatComponent_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 68);
    \u0275\u0275listener("click", function ChatComponent_Conditional_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.stop());
    });
    \u0275\u0275element(1, "i", 69);
    \u0275\u0275elementEnd();
  }
}
function ChatComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 70);
    \u0275\u0275listener("click", function ChatComponent_Conditional_26_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.send());
    });
    \u0275\u0275element(1, "i", 71);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("disabled", !ctx_r3.canSend())("title", ctx_r3.uploading() ? "Waiting for uploads\u2026" : "Send");
  }
}
var MAX_FILES = 10;
var MAX_FILE_BYTES = 25 * 1024 * 1024;
var ChatComponent = class _ChatComponent {
  constructor() {
    this.api = inject(AgentApi);
    this.approvals = inject(ApprovalsStore);
    this.toast = inject(ToastService);
    this.destroyRef = inject(DestroyRef);
    this.conversationId = input(void 0);
    this.submissionId = input(void 0);
    this.submissionLabel = input(void 0);
    this.channel = input("web");
    this.compact = input(false);
    this.prefill = input(void 0);
    this.placeholder = input("Ask Sense anything, or tell it what to do\u2026");
    this.conversationCreated = output();
    this.messageSent = output();
    this.messages = signal([]);
    this.streaming = signal(false);
    this.loading = signal(false);
    this.suggestions = SUGGESTED_PROMPTS;
    this.empty = computed(() => !this.loading() && this.messages().length === 0);
    this.files = signal([]);
    this.uploading = computed(() => this.files().some((f) => f.status === "uploading"));
    this.webSearch = signal(false);
    this.dragging = signal(false);
    this.accept = ".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.eml,.msg,.png,.jpg,.jpeg";
    this.text = "";
    this.scroller = viewChild("scroller");
    this.inputEl = viewChild("inputEl");
    this.shouldScroll = false;
    effect(() => {
      const id = this.conversationId();
      untracked(() => this.load(id));
    }, { allowSignalWrites: true });
    effect(() => {
      const p = this.prefill();
      if (p)
        untracked(() => {
          this.text = p;
          setTimeout(() => this.inputEl()?.nativeElement.focus());
        });
    }, { allowSignalWrites: true });
    this.destroyRef.onDestroy(() => this.sub?.unsubscribe());
  }
  ngAfterViewChecked() {
    if (this.shouldScroll) {
      const el = this.scroller()?.nativeElement;
      if (el)
        el.scrollTop = el.scrollHeight;
      this.shouldScroll = false;
    }
  }
  action(id) {
    return this.approvals.byId(id);
  }
  /** When chatting in a submission's context, point the sample prompts at that submission. */
  promptFor(prompt) {
    const label = this.submissionLabel();
    if (!label)
      return prompt;
    return prompt.replace(/Harborview Cold Storage|Bayou Petrochem|Meridian Tech Campus|Lakeshore Logistics/, label);
  }
  load(id) {
    if (id && id === this.convId)
      return;
    this.sub?.unsubscribe();
    this.streaming.set(false);
    this.convId = id;
    if (!id) {
      this.messages.set([]);
      return;
    }
    this.loading.set(true);
    this.api.conversation(id).subscribe((c) => {
      this.messages.set(c?.messages ?? []);
      this.loading.set(false);
      this.shouldScroll = true;
    });
  }
  onKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      this.send();
    }
  }
  /* ------------------------------------------------------------ attachments */
  onFilePicked(e) {
    const input2 = e.target;
    if (input2.files)
      this.addFiles(input2.files);
    input2.value = "";
  }
  onDragOver(e) {
    if (!e.dataTransfer?.types.includes("Files") || this.streaming())
      return;
    e.preventDefault();
    this.dragging.set(true);
  }
  onDragLeave(e) {
    const box = e.currentTarget;
    if (!box.contains(e.relatedTarget))
      this.dragging.set(false);
  }
  onDrop(e) {
    e.preventDefault();
    this.dragging.set(false);
    if (e.dataTransfer?.files.length && !this.streaming())
      this.addFiles(e.dataTransfer.files);
  }
  addFiles(list) {
    const room = MAX_FILES - this.files().length;
    const picked = Array.from(list);
    if (picked.length > room)
      this.toast.error("Too many files", `You can attach up to ${MAX_FILES} files per message.`);
    for (const file of picked.slice(0, Math.max(room, 0))) {
      if (file.size > MAX_FILE_BYTES) {
        this.toast.error("File too large", `${file.name} is over 25 MB.`);
        continue;
      }
      const key = `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 8)}`;
      this.files.update((f) => [...f, { key, name: file.name, size: file.size, contentType: file.type, status: "uploading" }]);
      this.api.upload(file).subscribe({
        next: (att) => this.files.update((f) => f.map((p) => p.key === key ? __spreadProps(__spreadValues({}, p), { id: att.id, contentType: att.contentType, status: "ready" }) : p)),
        error: () => {
          this.removeFile(key);
          this.toast.error("Upload failed", `${file.name} could not be uploaded. Please try again.`);
        }
      });
    }
  }
  removeFile(key) {
    this.files.update((f) => f.filter((p) => p.key !== key));
  }
  canSend() {
    return !this.streaming() && !this.uploading() && (!!this.text.trim() || this.files().length > 0);
  }
  fileIcon(name) {
    const ext = name.split(".").pop()?.toLowerCase() ?? "";
    if (ext === "pdf")
      return "bi-file-earmark-pdf";
    if (["xls", "xlsx", "csv"].includes(ext))
      return "bi-file-earmark-spreadsheet";
    if (["doc", "docx"].includes(ext))
      return "bi-file-earmark-word";
    if (["png", "jpg", "jpeg"].includes(ext))
      return "bi-file-earmark-image";
    if (["eml", "msg"].includes(ext))
      return "bi-envelope";
    return "bi-file-earmark-text";
  }
  fileSize(bytes) {
    if (bytes < 1024)
      return `${bytes} B`;
    if (bytes < 1024 * 1024)
      return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  }
  /* ------------------------------------------------------------------- send */
  send(prompt) {
    if (this.streaming() || this.uploading())
      return;
    const ready = this.files().filter((f) => f.status === "ready" && f.id);
    const attachments = ready.map((f) => ({ id: f.id, name: f.name, size: f.size, contentType: f.contentType }));
    const text = (prompt ?? this.text).trim() || (attachments.length ? `Review the attached file${attachments.length > 1 ? "s" : ""}.` : "");
    if (!text)
      return;
    this.text = "";
    this.files.set([]);
    const webSearch = this.webSearch();
    const ctx = {
      channel: this.channel(),
      submissionId: this.submissionId(),
      attachmentIds: attachments.length ? attachments.map((a) => a.id) : void 0,
      webSearch: webSearch || void 0
    };
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const assistant = { id: "pending", role: "assistant", content: "", at: now, steps: [], streaming: true, citations: [], actionIds: [] };
    const user = {
      id: "u" + Date.now(),
      role: "user",
      content: text,
      at: now,
      attachments: attachments.length ? attachments : void 0,
      webSearch: webSearch || void 0
    };
    this.messages.update((m) => [...m, user, assistant]);
    this.streaming.set(true);
    this.shouldScroll = true;
    this.messageSent.emit();
    const conv$ = this.convId ? of(this.convId) : this.api.create(ctx).pipe(switchMap((c) => {
      this.convId = c.id;
      this.conversationCreated.emit(c);
      return of(c.id);
    }));
    this.sub = conv$.pipe(switchMap((id) => this.api.send(id, text, ctx))).subscribe({
      next: (ev) => {
        this.patchLast((m) => {
          switch (ev.type) {
            case "step": {
              const steps = [...m.steps ?? []];
              const i = steps.findIndex((s) => s.id === ev.step.id);
              if (i >= 0)
                steps[i] = ev.step;
              else
                steps.push(ev.step);
              return __spreadProps(__spreadValues({}, m), { steps });
            }
            case "token":
              return __spreadProps(__spreadValues({}, m), { content: m.content + ev.text });
            case "citation":
              return __spreadProps(__spreadValues({}, m), { citations: [...m.citations ?? [], ev.citation] });
            case "action":
              this.approvals.upsert(ev.action);
              return __spreadProps(__spreadValues({}, m), { actionIds: [...m.actionIds ?? [], ev.action.id] });
            case "done":
              return __spreadProps(__spreadValues({}, m), { id: ev.messageId, streaming: false });
          }
        });
        this.shouldScroll = true;
      },
      error: () => {
        this.patchLast((m) => __spreadProps(__spreadValues({}, m), { streaming: false, content: m.content || "_Sense could not complete this request._" }));
        this.streaming.set(false);
        this.toast.error("Agent error", "The request failed. Please try again.");
      },
      complete: () => {
        this.patchLast((m) => __spreadProps(__spreadValues({}, m), { streaming: false }));
        this.streaming.set(false);
      }
    });
  }
  stop() {
    this.sub?.unsubscribe();
    this.patchLast((m) => __spreadProps(__spreadValues({}, m), { streaming: false }));
    this.streaming.set(false);
  }
  patchLast(fn) {
    this.messages.update((list) => {
      const copy = [...list];
      copy[copy.length - 1] = fn(copy[copy.length - 1]);
      return copy;
    });
  }
  static {
    this.\u0275fac = function ChatComponent_Factory(t) {
      return new (t || _ChatComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChatComponent, selectors: [["sense-chat"]], viewQuery: function ChatComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.scroller, _c0, 5);
        \u0275\u0275viewQuerySignal(ctx.inputEl, _c1, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance(2);
      }
    }, inputs: { conversationId: [InputFlags.SignalBased, "conversationId"], submissionId: [InputFlags.SignalBased, "submissionId"], submissionLabel: [InputFlags.SignalBased, "submissionLabel"], channel: [InputFlags.SignalBased, "channel"], compact: [InputFlags.SignalBased, "compact"], prefill: [InputFlags.SignalBased, "prefill"], placeholder: [InputFlags.SignalBased, "placeholder"] }, outputs: { conversationCreated: "conversationCreated", messageSent: "messageSent" }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 27, vars: 17, consts: [["scroller", ""], ["inputEl", ""], ["fileInput", ""], [1, "chat"], [1, "scroller"], [1, "col", "gap-12", "pad"], [1, "composer"], [1, "box", 3, "dragover", "dragleave", "drop"], [1, "drop-hint"], [1, "ctx"], [1, "files"], ["rows", "1", 3, "ngModelChange", "keydown", "ngModel", "placeholder", "disabled"], [1, "row", "tools-row"], ["type", "file", "multiple", "", "hidden", "", 3, "change", "accept"], ["title", "Attach documents (PDF, Word, Excel, CSV, email, images)", "aria-label", "Attach documents", 1, "tool", 3, "click", "disabled"], [1, "bi", "bi-paperclip"], ["title", "Let Sense search the public web for this message", 1, "tool", 3, "click"], [1, "bi", "bi-globe2"], [1, "tool-label"], [1, "xs", "faint", "hint"], [1, "bi", "bi-shield-check"], ["title", "Stop", 1, "btn", "btn-sm", "send"], [1, "skeleton", 2, "height", "18px", "width", "40%", "margin-left", "auto"], [1, "skeleton", 2, "height", "80px", "width", "80%"], [1, "welcome", "fade-up"], [1, "sense-mark", "big"], [1, "bi", "bi-stars"], [1, "muted"], [1, "suggest"], [1, "sugg"], [1, "sugg", 3, "click"], [1, "bi"], [1, "strong", "small"], [1, "xs", "muted", "d-block"], [1, "thread"], [1, "msg", "user", "fade-up"], [1, "sent-extras"], [1, "bubble"], [1, "file-chip", "sent", 3, "title"], [1, "web-tag"], [1, "fname"], [1, "fsize"], [1, "msg", "assistant", "fade-up"], [1, "sense-mark", "av"], [1, "grow", "body"], [1, "steps", 3, "open"], [1, "md", 3, "innerHTML"], [1, "caret"], [1, "cites"], [1, "bi", "bi-arrow-repeat", "spin"], [1, "bi", "bi-list-check"], [1, "bi", "bi-arrow-repeat", "spin", "text-primary"], [1, "bi", "bi-check-circle-fill", "text-success"], [1, "bi", "bi-x-circle-fill", "text-danger"], [1, "mt-12"], [3, "action", "compact"], [1, "xs", "faint"], ["target", "_blank", "rel", "noopener noreferrer", 1, "cite", 3, "href"], [1, "bi", "bi-box-arrow-up-right", "ext"], [1, "cite", 3, "routerLink"], [1, "bi", "bi-link-45deg"], [1, "cite"], [1, "bi", "bi-file-earmark"], [1, "bi", "bi-cloud-arrow-up"], [1, "file-chip", 3, "busy", "title"], [1, "file-chip", 3, "title"], [1, "x", 3, "click"], [1, "bi", "bi-x"], ["title", "Stop", 1, "btn", "btn-sm", "send", 3, "click"], [1, "bi", "bi-stop-fill"], [1, "btn", "btn-primary", "btn-sm", "send", 3, "click", "disabled", "title"], [1, "bi", "bi-arrow-up"]], template: function ChatComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 3)(1, "div", 4, 0);
        \u0275\u0275template(3, ChatComponent_Conditional_3_Template, 3, 0, "div", 5)(4, ChatComponent_Conditional_4_Template, 10, 1)(5, ChatComponent_Conditional_5_Template, 3, 0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 6)(7, "div", 7);
        \u0275\u0275listener("dragover", function ChatComponent_Template_div_dragover_7_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDragOver($event));
        })("dragleave", function ChatComponent_Template_div_dragleave_7_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDragLeave($event));
        })("drop", function ChatComponent_Template_div_drop_7_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onDrop($event));
        });
        \u0275\u0275template(8, ChatComponent_Conditional_8_Template, 3, 0, "div", 8)(9, ChatComponent_Conditional_9_Template, 5, 1, "div", 9)(10, ChatComponent_Conditional_10_Template, 3, 0, "div", 10);
        \u0275\u0275elementStart(11, "textarea", 11, 1);
        \u0275\u0275twoWayListener("ngModelChange", function ChatComponent_Template_textarea_ngModelChange_11_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.text, $event) || (ctx.text = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("keydown", function ChatComponent_Template_textarea_keydown_11_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onKey($event));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 12)(14, "input", 13, 2);
        \u0275\u0275listener("change", function ChatComponent_Template_input_change_14_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onFilePicked($event));
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "button", 14);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_16_listener() {
          \u0275\u0275restoreView(_r1);
          const fileInput_r12 = \u0275\u0275reference(15);
          return \u0275\u0275resetView(fileInput_r12.click());
        });
        \u0275\u0275element(17, "i", 15);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "button", 16);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_18_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.webSearch.set(!ctx.webSearch()));
        });
        \u0275\u0275element(19, "i", 17);
        \u0275\u0275elementStart(20, "span", 18);
        \u0275\u0275text(21, "Web search");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(22, "span", 19);
        \u0275\u0275element(23, "i", 20);
        \u0275\u0275text(24, " Actions need your approval \xB7 Enter to send ");
        \u0275\u0275elementEnd();
        \u0275\u0275template(25, ChatComponent_Conditional_25_Template, 2, 0, "button", 21)(26, ChatComponent_Conditional_26_Template, 2, 2);
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275classProp("compact", ctx.compact());
        \u0275\u0275advance(3);
        \u0275\u0275conditional(3, ctx.loading() ? 3 : ctx.empty() ? 4 : 5);
        \u0275\u0275advance(4);
        \u0275\u0275classProp("dragging", ctx.dragging());
        \u0275\u0275advance();
        \u0275\u0275conditional(8, ctx.dragging() ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(9, ctx.submissionLabel() ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(10, ctx.files().length ? 10 : -1);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.text);
        \u0275\u0275property("placeholder", ctx.placeholder())("disabled", ctx.streaming());
        \u0275\u0275advance(3);
        \u0275\u0275property("accept", ctx.accept);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.streaming());
        \u0275\u0275advance(2);
        \u0275\u0275classProp("on", ctx.webSearch());
        \u0275\u0275attribute("aria-pressed", ctx.webSearch());
        \u0275\u0275advance(7);
        \u0275\u0275conditional(25, ctx.streaming() ? 25 : 26);
      }
    }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, RouterLink, MarkdownPipe, ActionReviewComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  height: 100%;\n}\n.chat[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n}\n.scroller[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  min-height: 0;\n}\n.pad[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.d-block[_ngcontent-%COMP%] {\n  display: block;\n}\n.welcome[_ngcontent-%COMP%] {\n  max-width: 720px;\n  margin: 0 auto;\n  padding: 48px 24px 24px;\n  text-align: center;\n}\n.welcome[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 22px;\n  margin: 16px 0 8px;\n}\n.welcome[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 520px;\n  margin: 0 auto;\n}\n.sense-mark.big[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  font-size: 22px;\n}\n.suggest[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n  margin-top: 28px;\n  text-align: left;\n}\n.sugg[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n  padding: 12px 14px;\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  background: var(--surface);\n  cursor: pointer;\n  text-align: left;\n  transition: border-color 0.15s, background 0.15s;\n}\n.sugg[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: var(--primary);\n  font-size: 16px;\n  margin-top: 1px;\n}\n.sugg[_ngcontent-%COMP%]:hover {\n  border-color: var(--primary-200);\n  background: var(--primary-50);\n}\n.thread[_ngcontent-%COMP%] {\n  max-width: 820px;\n  margin: 0 auto;\n  padding: 24px 24px 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 22px;\n}\n.msg.user[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n}\n.msg.user[_ngcontent-%COMP%]   .bubble[_ngcontent-%COMP%] {\n  max-width: 78%;\n  background: var(--primary-50);\n  border: 1px solid var(--primary-100);\n  padding: 10px 14px;\n  border-radius: 16px 16px 4px 16px;\n  white-space: pre-wrap;\n  font-size: 13.5px;\n}\n.msg.assistant[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.av[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  font-size: 14px;\n}\n.body[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n.steps[_ngcontent-%COMP%] {\n  margin-bottom: 8px;\n  font-size: 12.5px;\n  color: var(--text-2);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  background: var(--surface-2);\n  padding: 6px 10px;\n}\n.steps[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  cursor: pointer;\n  font-weight: 600;\n  list-style: none;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.steps[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]::-webkit-details-marker {\n  display: none;\n}\n.steps[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 6px 0 2px;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.caret[_ngcontent-%COMP%] {\n  display: inline-block;\n  width: 8px;\n  height: 15px;\n  background: var(--primary);\n  border-radius: 2px;\n  vertical-align: -2px;\n  animation: pulse 0.9s infinite;\n}\n.cites[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n  margin-top: 10px;\n}\n.cite[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11.5px;\n  padding: 2px 8px;\n  border-radius: 6px;\n  background: var(--surface-3);\n  color: var(--text-2);\n  text-decoration: none;\n}\n.cite[_ngcontent-%COMP%]:hover {\n  background: var(--primary-50);\n  color: var(--primary);\n  text-decoration: none;\n}\n.composer[_ngcontent-%COMP%] {\n  padding: 12px 24px 18px;\n}\n.box[_ngcontent-%COMP%] {\n  position: relative;\n  max-width: 820px;\n  margin: 0 auto;\n  border: 1px solid var(--border-strong);\n  border-radius: 16px;\n  background: var(--surface);\n  box-shadow: var(--shadow);\n  padding: 10px 12px 8px;\n  transition: border-color 0.15s, box-shadow 0.15s;\n}\n.box[_ngcontent-%COMP%]:focus-within {\n  border-color: var(--primary);\n  box-shadow: 0 0 0 3px var(--primary-100);\n}\n.box[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  border: none;\n  outline: none;\n  resize: none;\n  font-size: 14px;\n  min-height: 40px;\n  max-height: 160px;\n  background: transparent;\n  field-sizing: content;\n}\n.box[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%] {\n  margin-left: 8px;\n  margin-right: auto;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.box[_ngcontent-%COMP%]   .send[_ngcontent-%COMP%] {\n  width: 32px;\n  padding: 0;\n  border-radius: 10px;\n  flex-shrink: 0;\n}\n.box.dragging[_ngcontent-%COMP%] {\n  border-color: var(--primary);\n  border-style: dashed;\n  background: var(--primary-50);\n}\n.tools-row[_ngcontent-%COMP%] {\n  gap: 4px;\n}\n.tool[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 30px;\n  min-width: 30px;\n  padding: 0 8px;\n  justify-content: center;\n  border: 1px solid transparent;\n  border-radius: 9px;\n  background: transparent;\n  color: var(--text-2);\n  font-size: 12.5px;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition:\n    background 0.15s,\n    color 0.15s,\n    border-color 0.15s;\n}\n.tool[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n.tool[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--surface-3);\n  color: var(--text);\n}\n.tool.on[_ngcontent-%COMP%] {\n  background: var(--primary-50);\n  border-color: var(--primary-200);\n  color: var(--primary);\n}\n.tool[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.drop-hint[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border-radius: 16px;\n  background: var(--primary-50);\n  color: var(--primary);\n  font-weight: 600;\n  font-size: 13px;\n  z-index: 2;\n  pointer-events: none;\n}\n.drop-hint[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n.files[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 6px;\n}\n.file-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  max-width: 260px;\n  padding: 5px 6px 5px 9px;\n  border: 1px solid var(--border);\n  border-radius: 9px;\n  background: var(--surface-2);\n  font-size: 12px;\n}\n.file-chip[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: var(--primary);\n  font-size: 14px;\n  flex-shrink: 0;\n}\n.file-chip[_ngcontent-%COMP%]   .fname[_ngcontent-%COMP%] {\n  font-weight: 600;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.file-chip[_ngcontent-%COMP%]   .fsize[_ngcontent-%COMP%] {\n  color: var(--text-3);\n  flex-shrink: 0;\n}\n.file-chip[_ngcontent-%COMP%]   .x[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 18px;\n  height: 18px;\n  border: none;\n  border-radius: 5px;\n  background: transparent;\n  color: var(--text-3);\n  cursor: pointer;\n  padding: 0;\n}\n.file-chip[_ngcontent-%COMP%]   .x[_ngcontent-%COMP%]   .bi[_ngcontent-%COMP%] {\n  color: inherit;\n  font-size: 14px;\n}\n.file-chip[_ngcontent-%COMP%]   .x[_ngcontent-%COMP%]:hover {\n  background: var(--surface-3);\n  color: var(--text);\n}\n.file-chip.busy[_ngcontent-%COMP%] {\n  opacity: 0.75;\n}\n.file-chip.sent[_ngcontent-%COMP%] {\n  padding-right: 9px;\n  background: var(--surface);\n}\n.msg.user[_ngcontent-%COMP%] {\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 6px;\n}\n.sent-extras[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-end;\n  gap: 6px;\n  max-width: 78%;\n}\n.web-tag[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 4px 9px;\n  border-radius: 9px;\n  background: var(--primary-50);\n  color: var(--primary);\n  font-size: 11.5px;\n  font-weight: 600;\n}\n.cite[_ngcontent-%COMP%]   .ext[_ngcontent-%COMP%] {\n  font-size: 10px;\n  opacity: 0.7;\n}\n.ctx[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--text-2);\n  background: var(--surface-3);\n  border-radius: 7px;\n  padding: 3px 8px;\n  margin-bottom: 6px;\n}\n.chat.compact[_ngcontent-%COMP%]   .welcome[_ngcontent-%COMP%] {\n  padding: 24px 16px 8px;\n}\n.chat.compact[_ngcontent-%COMP%]   .welcome[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 17px;\n}\n.chat.compact[_ngcontent-%COMP%]   .suggest[_ngcontent-%COMP%] {\n  grid-template-columns: 1fr;\n  margin-top: 18px;\n}\n.chat.compact[_ngcontent-%COMP%]   .thread[_ngcontent-%COMP%] {\n  padding: 16px;\n  gap: 16px;\n}\n.chat.compact[_ngcontent-%COMP%]   .composer[_ngcontent-%COMP%] {\n  padding: 10px 12px 12px;\n}\n.chat.compact[_ngcontent-%COMP%]   .msg.user[_ngcontent-%COMP%]   .bubble[_ngcontent-%COMP%] {\n  max-width: 88%;\n}\n.chat.compact[_ngcontent-%COMP%]   .sent-extras[_ngcontent-%COMP%] {\n  max-width: 88%;\n}\n.chat.compact[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%] {\n  display: none;\n}\n.chat.compact[_ngcontent-%COMP%]   .tools-row[_ngcontent-%COMP%]   .send[_ngcontent-%COMP%] {\n  margin-left: auto;\n}\n.chat.compact[_ngcontent-%COMP%]   .file-chip[_ngcontent-%COMP%] {\n  max-width: 200px;\n}\n@media (max-width: 720px) {\n  .suggest[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=chat.component-ACENOFFG.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChatComponent, { className: "ChatComponent", filePath: "src/app/shared/ui/chat.component.ts", lineNumber: 53 });
})();

export {
  hoursAgo,
  hoursFromNow,
  daysFromNow,
  minutesAgo,
  uid,
  CONVERSATIONS,
  ChatComponent
};
//# sourceMappingURL=chunk-YH75AE3D.js.map
