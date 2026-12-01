import {
  InputFlags,
  NgClass,
  computed,
  input,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-7TRY75ZQ.js";

// src/app/shared/meta.ts
var STATUS_META = {
  new: { label: "New", pill: "pill-info", icon: "bi-stars" },
  processing: { label: "Processing", pill: "pill-primary", icon: "bi-arrow-repeat" },
  in_review: { label: "In review", pill: "pill-primary", icon: "bi-eye" },
  awaiting_info: { label: "Awaiting info", pill: "pill-warning", icon: "bi-hourglass-split" },
  referred: { label: "Referred", pill: "pill-warning", icon: "bi-person-up" },
  quoted: { label: "Quoted", pill: "pill-success", icon: "bi-file-earmark-check" },
  bound: { label: "Bound", pill: "pill-success", icon: "bi-patch-check-fill" },
  declined: { label: "Declined", pill: "pill-neutral", icon: "bi-x-circle" }
};
var APPETITE_META = {
  in: { label: "In appetite", pill: "pill-success", icon: "bi-check-circle-fill" },
  borderline: { label: "Borderline", pill: "pill-warning", icon: "bi-dash-circle-fill" },
  out: { label: "Out of appetite", pill: "pill-danger", icon: "bi-x-circle-fill" }
};
var BAND_META = {
  hot: { label: "Hot", pill: "pill-danger", icon: "bi-fire", color: "#e5484d" },
  warm: { label: "Warm", pill: "pill-warning", icon: "bi-thermometer-half", color: "#d97706" },
  cold: { label: "Cold", pill: "pill-info", icon: "bi-snow", color: "#2e7cf6" }
};
var CHANNEL_META = {
  outlook: { label: "Outlook", pill: "pill-outlook", icon: "bi-microsoft" },
  teams: { label: "Teams", pill: "pill-teams", icon: "bi-microsoft-teams" },
  web: { label: "Sense", pill: "pill-primary", icon: "bi-window" },
  system: { label: "System", pill: "pill-neutral", icon: "bi-cpu" }
};
var ACTION_META = {
  quote: { label: "Quote", pill: "pill-success", icon: "bi-file-earmark-text" },
  referral_note: { label: "Referral note", pill: "pill-warning", icon: "bi-person-up" },
  decline_letter: { label: "Decline letter", pill: "pill-danger", icon: "bi-x-octagon" },
  broker_email: { label: "Broker email", pill: "pill-info", icon: "bi-envelope" },
  info_request: { label: "Info request", pill: "pill-primary", icon: "bi-question-circle" },
  status_update: { label: "Status update", pill: "pill-neutral", icon: "bi-arrow-left-right" }
};

// src/app/shared/ui/badges.component.ts
function SlaBadgeComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 0);
    \u0275\u0275text(1, "\u2014");
    \u0275\u0275elementEnd();
  }
}
function SlaBadgeComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 1);
    \u0275\u0275element(1, "i", 2);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.cls());
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.hours() < 0 ? "bi-alarm-fill" : "bi-clock");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.text());
  }
}
function ChannelPillComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.m().label);
  }
}
var StatusPillComponent = class _StatusPillComponent {
  constructor() {
    this.status = input.required();
    this.m = computed(() => STATUS_META[this.status()]);
  }
  static {
    this.\u0275fac = function StatusPillComponent_Factory(t) {
      return new (t || _StatusPillComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StatusPillComponent, selectors: [["sense-status"]], inputs: { status: [InputFlags.SignalBased, "status"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 3, vars: 3, consts: [[1, "pill", 3, "ngClass"], [1, "bi", 3, "ngClass"]], template: function StatusPillComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 0);
        \u0275\u0275element(1, "i", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("ngClass", ctx.m().pill);
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.m().icon);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.m().label);
      }
    }, dependencies: [NgClass], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StatusPillComponent, { className: "StatusPillComponent", filePath: "src/app/shared/ui/badges.component.ts", lineNumber: 13 });
})();
var AppetitePillComponent = class _AppetitePillComponent {
  constructor() {
    this.fit = input.required();
    this.m = computed(() => APPETITE_META[this.fit()]);
  }
  static {
    this.\u0275fac = function AppetitePillComponent_Factory(t) {
      return new (t || _AppetitePillComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppetitePillComponent, selectors: [["sense-appetite"]], inputs: { fit: [InputFlags.SignalBased, "fit"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 3, vars: 3, consts: [[1, "pill", 3, "ngClass"], [1, "bi", 3, "ngClass"]], template: function AppetitePillComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 0);
        \u0275\u0275element(1, "i", 1);
        \u0275\u0275text(2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("ngClass", ctx.m().pill);
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.m().icon);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.m().label);
      }
    }, dependencies: [NgClass], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppetitePillComponent, { className: "AppetitePillComponent", filePath: "src/app/shared/ui/badges.component.ts", lineNumber: 25 });
})();
var TriageBadgeComponent = class _TriageBadgeComponent {
  constructor() {
    this.score = input.required();
    this.band = input.required();
    this.m = computed(() => BAND_META[this.band()]);
  }
  static {
    this.\u0275fac = function TriageBadgeComponent_Factory(t) {
      return new (t || _TriageBadgeComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TriageBadgeComponent, selectors: [["sense-triage"]], inputs: { score: [InputFlags.SignalBased, "score"], band: [InputFlags.SignalBased, "band"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 6, consts: [[1, "tri", 3, "title"], [1, "bar"], [1, "num", "strong"]], template: function TriageBadgeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 0)(1, "span", 1);
        \u0275\u0275element(2, "span");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "span", 2);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275property("title", ctx.m().label + " \u2014 triage score " + ctx.score());
        \u0275\u0275advance(2);
        \u0275\u0275styleProp("width", ctx.score(), "%")("background", ctx.m().color);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.score());
      }
    }, styles: ["\n\n.tri[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n}\n.bar[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 6px;\n  border-radius: 99px;\n  background: var(--surface-3);\n  overflow: hidden;\n  display: block;\n}\n.bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  border-radius: 99px;\n}\n.num[_ngcontent-%COMP%] {\n  font-size: 13px;\n  min-width: 20px;\n}\n/*# sourceMappingURL=badges.component-LPC3WSXU.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TriageBadgeComponent, { className: "TriageBadgeComponent", filePath: "src/app/shared/ui/badges.component.ts", lineNumber: 47 });
})();
var SlaBadgeComponent = class _SlaBadgeComponent {
  constructor() {
    this.dueAt = input.required();
    this.closed = input(false);
    this.hours = computed(() => Math.round((new Date(this.dueAt()).getTime() - Date.now()) / 36e5));
    this.cls = computed(() => this.hours() < 0 ? "pill-danger" : this.hours() <= 12 ? "pill-warning" : "pill-neutral");
    this.text = computed(() => {
      const h = this.hours();
      if (h < 0)
        return `Breached ${-h}h`;
      if (h < 48)
        return `${h}h left`;
      return `${Math.round(h / 24)}d left`;
    });
  }
  static {
    this.\u0275fac = function SlaBadgeComponent_Factory(t) {
      return new (t || _SlaBadgeComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SlaBadgeComponent, selectors: [["sense-sla"]], inputs: { dueAt: [InputFlags.SignalBased, "dueAt"], closed: [InputFlags.SignalBased, "closed"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 2, vars: 1, consts: [[1, "faint", "small"], [1, "pill", 3, "ngClass"], [1, "bi", 3, "ngClass"]], template: function SlaBadgeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, SlaBadgeComponent_Conditional_0_Template, 2, 0, "span", 0)(1, SlaBadgeComponent_Conditional_1_Template, 3, 3);
      }
      if (rf & 2) {
        \u0275\u0275conditional(0, ctx.closed() ? 0 : 1);
      }
    }, dependencies: [NgClass], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SlaBadgeComponent, { className: "SlaBadgeComponent", filePath: "src/app/shared/ui/badges.component.ts", lineNumber: 66 });
})();
var ChannelPillComponent = class _ChannelPillComponent {
  constructor() {
    this.channel = input.required();
    this.iconOnly = input(false);
    this.m = computed(() => CHANNEL_META[this.channel()]);
  }
  static {
    this.\u0275fac = function ChannelPillComponent_Factory(t) {
      return new (t || _ChannelPillComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChannelPillComponent, selectors: [["sense-channel"]], inputs: { channel: [InputFlags.SignalBased, "channel"], iconOnly: [InputFlags.SignalBased, "iconOnly"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 3, vars: 4, consts: [[1, "pill", 3, "ngClass", "title"], [1, "bi", 3, "ngClass"]], template: function ChannelPillComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "span", 0);
        \u0275\u0275element(1, "i", 1);
        \u0275\u0275template(2, ChannelPillComponent_Conditional_2_Template, 2, 1, "span");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275property("ngClass", ctx.m().pill)("title", "Via " + ctx.m().label);
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.m().icon);
        \u0275\u0275advance();
        \u0275\u0275conditional(2, !ctx.iconOnly() ? 2 : -1);
      }
    }, dependencies: [NgClass], encapsulation: 2, changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChannelPillComponent, { className: "ChannelPillComponent", filePath: "src/app/shared/ui/badges.component.ts", lineNumber: 86 });
})();

export {
  STATUS_META,
  APPETITE_META,
  BAND_META,
  CHANNEL_META,
  ACTION_META,
  StatusPillComponent,
  AppetitePillComponent,
  TriageBadgeComponent,
  SlaBadgeComponent,
  ChannelPillComponent
};
//# sourceMappingURL=chunk-YEC4QQEV.js.map
