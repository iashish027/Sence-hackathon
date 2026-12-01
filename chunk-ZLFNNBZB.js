import {
  ChatComponent
} from "./chunk-YH75AE3D.js";
import "./chunk-WOZRK7HB.js";
import "./chunk-CUOWKMJZ.js";
import "./chunk-2WDW2IRU.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-A5BCGTKP.js";
import {
  CHANNEL_META
} from "./chunk-YEC4QQEV.js";
import {
  AgentApi,
  AgoPipe
} from "./chunk-6XHDBENQ.js";
import {
  Router,
  RouterLink
} from "./chunk-GVTWDDCV.js";
import {
  InputFlags,
  Location,
  NgClass,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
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
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2,
  ɵɵviewQuerySignal
} from "./chunk-7TRY75ZQ.js";

// src/app/features/agent/agent.component.ts
var _c0 = ["searchEl"];
var _forTrack0 = ($index, $item) => $item.id;
var _c1 = (a0) => ["/app/sense", a0];
function AgentComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 36);
    \u0275\u0275listener("click", function AgentComponent_Conditional_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.mobileOpen.set(false));
    });
    \u0275\u0275elementEnd();
  }
}
function AgentComponent_For_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 37);
    \u0275\u0275listener("click", function AgentComponent_For_28_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.mobileOpen.set(false));
    });
    \u0275\u0275element(1, "i", 38);
    \u0275\u0275elementStart(2, "span", 30)(3, "span", 39);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 40);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "ago");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 41);
    \u0275\u0275listener("click", function AgentComponent_For_28_Template_button_click_8_listener($event) {
      const c_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      $event.preventDefault();
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.remove(c_r5.id));
    });
    \u0275\u0275element(9, "i", 42);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", c_r5.id === ctx_r2.activeId());
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(10, _c1, c_r5.id));
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r2.channelMeta[c_r5.channel].icon)("title", "Started in " + ctx_r2.channelMeta[c_r5.channel].label);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(c_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(7, 8, c_r5.updatedAt), " \xB7 ", ctx_r2.channelMeta[c_r5.channel].label, "");
  }
}
function AgentComponent_ForEmpty_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275text(1, "No conversations");
    \u0275\u0275elementEnd();
  }
}
var COLLAPSED_KEY = "sense.askSense.sidebarCollapsed";
function readCollapsed() {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === "1";
  } catch {
    return false;
  }
}
var AgentComponent = class _AgentComponent {
  constructor() {
    this.api = inject(AgentApi);
    this.router = inject(Router);
    this.location = inject(Location);
    this.conversationId = input(void 0);
    this.channelMeta = CHANNEL_META;
    this.activeId = signal(void 0);
    this.conversations = signal([]);
    this.filter = signal("");
    this.filtered = computed(() => {
      const f = this.filter().toLowerCase();
      return this.conversations().filter((c) => !f || c.title.toLowerCase().includes(f));
    });
    this.current = computed(() => this.conversations().find((c) => c.id === this.activeId()));
    this.collapsed = signal(readCollapsed());
    this.mobileOpen = signal(false);
    this.searchEl = viewChild("searchEl");
    effect(() => this.activeId.set(this.conversationId()), { allowSignalWrites: true });
  }
  ngOnInit() {
    this.refresh();
  }
  refresh() {
    this.api.conversations().subscribe((c) => this.conversations.set(c));
  }
  setCollapsed(value) {
    this.collapsed.set(value);
    try {
      localStorage.setItem(COLLAPSED_KEY, value ? "1" : "0");
    } catch {
    }
  }
  openSearch() {
    this.setCollapsed(false);
    setTimeout(() => this.searchEl()?.nativeElement.focus());
  }
  newChat() {
    this.mobileOpen.set(false);
    this.activeId.set(void 0);
    this.router.navigate(["/app/sense"]).then(() => this.location.replaceState("/app/sense"));
  }
  onCreated(c) {
    this.conversations.update((l) => [c, ...l]);
    this.activeId.set(c.id);
    this.location.replaceState(`/app/sense/${c.id}`);
  }
  touch() {
    setTimeout(() => this.refresh(), 600);
  }
  remove(id) {
    this.api.remove(id).subscribe(() => {
      this.conversations.update((l) => l.filter((c) => c.id !== id));
      if (id === this.activeId())
        this.newChat();
    });
  }
  static {
    this.\u0275fac = function AgentComponent_Factory(t) {
      return new (t || _AgentComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AgentComponent, selectors: [["sense-agent"]], viewQuery: function AgentComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuerySignal(ctx.searchEl, _c0, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    }, inputs: { conversationId: [InputFlags.SignalBased, "conversationId"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 45, vars: 9, consts: [["searchEl", ""], [1, "agent"], [1, "overlay", "mobile-only"], [1, "convs"], [1, "rail"], ["title", "Show chats", "aria-label", "Show chats", 1, "btn", "btn-ghost", "btn-icon", 3, "click"], [1, "bi", "bi-layout-sidebar"], ["title", "New chat", "aria-label", "New chat", 1, "btn", "btn-ghost", "btn-icon", 3, "click"], [1, "bi", "bi-plus-lg"], ["title", "Search chats", "aria-label", "Search chats", 1, "btn", "btn-ghost", "btn-icon", 3, "click"], [1, "bi", "bi-search"], [1, "full"], [1, "convs-head"], [1, "row"], [1, "btn", "btn-primary", "grow", 3, "click"], ["title", "Hide chats", "aria-label", "Hide chats", 1, "btn", "btn-ghost", "btn-icon", "desktop-only", 3, "click"], [1, "bi", "bi-layout-sidebar-inset"], ["title", "Close", "aria-label", "Close chats", 1, "btn", "btn-ghost", "btn-icon", "mobile-only", 3, "click"], [1, "bi", "bi-x-lg"], [1, "input-icon", "mt-12"], ["placeholder", "Search chats", 1, "input", 3, "ngModelChange", "ngModel"], [1, "list"], [1, "eyebrow", "px"], [1, "conv", 3, "routerLink", "active"], [1, "xs", "faint", "px"], [1, "main"], [1, "chat-head"], ["title", "Show chats", "aria-label", "Show chats", 1, "btn", "btn-ghost", "btn-icon", "mobile-only", 3, "click"], [1, "sense-mark", 2, "width", "30px", "height", "30px"], [1, "bi", "bi-stars"], [1, "grow"], [1, "strong"], [1, "xs", "muted"], ["routerLink", "/app/approvals", 1, "btn", "btn-sm"], [1, "bi", "bi-shield-check"], [1, "chat", 3, "conversationCreated", "messageSent", "conversationId"], [1, "overlay", "mobile-only", 3, "click"], [1, "conv", 3, "click", "routerLink"], [1, "bi", 3, "ngClass", "title"], [1, "small", "d-block", "truncate"], [1, "xs", "faint"], ["title", "Delete", 1, "del", 3, "click"], [1, "bi", "bi-trash3"]], template: function AgentComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1);
        \u0275\u0275template(1, AgentComponent_Conditional_1_Template, 1, 0, "div", 2);
        \u0275\u0275elementStart(2, "aside", 3)(3, "div", 4)(4, "button", 5);
        \u0275\u0275listener("click", function AgentComponent_Template_button_click_4_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setCollapsed(false));
        });
        \u0275\u0275element(5, "i", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "button", 7);
        \u0275\u0275listener("click", function AgentComponent_Template_button_click_6_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.newChat());
        });
        \u0275\u0275element(7, "i", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(8, "button", 9);
        \u0275\u0275listener("click", function AgentComponent_Template_button_click_8_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.openSearch());
        });
        \u0275\u0275element(9, "i", 10);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "div", 11)(11, "div", 12)(12, "div", 13)(13, "button", 14);
        \u0275\u0275listener("click", function AgentComponent_Template_button_click_13_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.newChat());
        });
        \u0275\u0275element(14, "i", 8);
        \u0275\u0275text(15, "New chat");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "button", 15);
        \u0275\u0275listener("click", function AgentComponent_Template_button_click_16_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.setCollapsed(true));
        });
        \u0275\u0275element(17, "i", 16);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "button", 17);
        \u0275\u0275listener("click", function AgentComponent_Template_button_click_18_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.mobileOpen.set(false));
        });
        \u0275\u0275element(19, "i", 18);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "div", 19);
        \u0275\u0275element(21, "i", 10);
        \u0275\u0275elementStart(22, "input", 20, 0);
        \u0275\u0275listener("ngModelChange", function AgentComponent_Template_input_ngModelChange_22_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.filter.set($event));
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(24, "div", 21)(25, "div", 22);
        \u0275\u0275text(26, "Recent");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(27, AgentComponent_For_28_Template, 10, 12, "a", 23, _forTrack0, false, AgentComponent_ForEmpty_29_Template, 2, 0, "div", 24);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(30, "section", 25)(31, "header", 26)(32, "button", 27);
        \u0275\u0275listener("click", function AgentComponent_Template_button_click_32_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.mobileOpen.set(true));
        });
        \u0275\u0275element(33, "i", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "span", 28);
        \u0275\u0275element(35, "i", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(36, "div", 30)(37, "div", 31);
        \u0275\u0275text(38);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "div", 32);
        \u0275\u0275text(40, "Your underwriting assistant \xB7 works across submissions, guidelines, rating, Outlook & Teams");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(41, "a", 33);
        \u0275\u0275element(42, "i", 34);
        \u0275\u0275text(43, "Approvals");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(44, "sense-chat", 35);
        \u0275\u0275listener("conversationCreated", function AgentComponent_Template_sense_chat_conversationCreated_44_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onCreated($event));
        })("messageSent", function AgentComponent_Template_sense_chat_messageSent_44_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.touch());
        });
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_6_0;
        \u0275\u0275classProp("collapsed", ctx.collapsed());
        \u0275\u0275advance();
        \u0275\u0275conditional(1, ctx.mobileOpen() ? 1 : -1);
        \u0275\u0275advance();
        \u0275\u0275classProp("open", ctx.mobileOpen());
        \u0275\u0275advance(20);
        \u0275\u0275property("ngModel", ctx.filter());
        \u0275\u0275advance(5);
        \u0275\u0275repeater(ctx.filtered());
        \u0275\u0275advance(11);
        \u0275\u0275textInterpolate((tmp_6_0 = (tmp_6_0 = ctx.current()) == null ? null : tmp_6_0.title) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : "Ask Sense");
        \u0275\u0275advance(6);
        \u0275\u0275property("conversationId", ctx.activeId());
      }
    }, dependencies: [NgClass, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, RouterLink, AgoPipe, ChatComponent], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  height: 100%;\n}\n.agent[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 280px 1fr;\n  height: 100%;\n  transition: grid-template-columns 0.2s ease;\n}\n.agent.collapsed[_ngcontent-%COMP%] {\n  grid-template-columns: 56px 1fr;\n}\n.convs[_ngcontent-%COMP%] {\n  border-right: 1px solid var(--border);\n  background: var(--surface);\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  min-width: 0;\n  overflow: hidden;\n}\n.full[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  flex: 1;\n  width: 280px;\n}\n.rail[_ngcontent-%COMP%] {\n  display: none;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  padding: 14px 0;\n}\n.agent.collapsed[_ngcontent-%COMP%]   .full[_ngcontent-%COMP%] {\n  display: none;\n}\n.agent.collapsed[_ngcontent-%COMP%]   .rail[_ngcontent-%COMP%] {\n  display: flex;\n}\n.mobile-only[_ngcontent-%COMP%] {\n  display: none;\n}\n.convs-head[_ngcontent-%COMP%] {\n  padding: 16px;\n  border-bottom: 1px solid var(--border);\n}\n.list[_ngcontent-%COMP%] {\n  flex: 1;\n  overflow-y: auto;\n  padding: 12px 8px;\n}\n.px[_ngcontent-%COMP%] {\n  padding: 0 8px 6px;\n}\n.conv[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 10px;\n  border-radius: 9px;\n  color: var(--text);\n  text-decoration: none;\n}\n.conv[_ngcontent-%COMP%]:hover {\n  background: var(--surface-3);\n  text-decoration: none;\n}\n.conv.active[_ngcontent-%COMP%] {\n  background: var(--primary-50);\n}\n.conv[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  color: var(--text-3);\n}\n.conv.active[_ngcontent-%COMP%]    > .bi[_ngcontent-%COMP%] {\n  color: var(--primary);\n}\n.d-block[_ngcontent-%COMP%] {\n  display: block;\n}\n.del[_ngcontent-%COMP%] {\n  opacity: 0;\n  background: none;\n  border: none;\n  color: var(--text-3);\n  cursor: pointer;\n  padding: 2px;\n}\n.conv[_ngcontent-%COMP%]:hover   .del[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.del[_ngcontent-%COMP%]:hover {\n  color: var(--danger);\n}\n.main[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  background: var(--bg);\n}\n.chat-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 20px;\n  border-bottom: 1px solid var(--border);\n  background: var(--surface);\n}\n.chat[_ngcontent-%COMP%] {\n  flex: 1;\n  min-height: 0;\n}\n@media (max-width: 900px) {\n  .agent[_ngcontent-%COMP%], .agent.collapsed[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .convs[_ngcontent-%COMP%] {\n    position: fixed;\n    top: 0;\n    bottom: 0;\n    left: 0;\n    width: 280px;\n    z-index: 1001;\n    box-shadow: var(--shadow-lg);\n    transform: translateX(-100%);\n    transition: transform 0.2s ease;\n  }\n  .convs.open[_ngcontent-%COMP%] {\n    transform: none;\n  }\n  .agent.collapsed[_ngcontent-%COMP%]   .full[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .agent.collapsed[_ngcontent-%COMP%]   .rail[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .mobile-only[_ngcontent-%COMP%] {\n    display: inline-flex;\n  }\n  .overlay.mobile-only[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .desktop-only[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=agent.component-MRFXKM6K.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AgentComponent, { className: "AgentComponent", filePath: "src/app/features/agent/agent.component.ts", lineNumber: 119 });
})();
export {
  AgentComponent
};
//# sourceMappingURL=chunk-ZLFNNBZB.js.map
