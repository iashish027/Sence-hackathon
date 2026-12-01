import {
  SettingsApi
} from "./chunk-6XHDBENQ.js";
import {
  __spreadValues,
  inject,
  signal,
  ɵɵdefineInjectable
} from "./chunk-7TRY75ZQ.js";

// src/environments/environment.base.ts
var baseEnvironment = {
  production: false,
  useMockApi: true,
  /** Sense backend (submission pipeline, agent, nudges, approvals). */
  apiBaseUrl: "http://localhost:8080/api/v1",
  /** Tenant / carrier this deployment is configured for (product is multi-tenant). */
  tenant: {
    id: "demo",
    name: "Velocity",
    logoText: "V"
  },
  /**
   * Microsoft Graph / Entra ID app registration.
   * Mail + Teams ingestion runs server-side (Graph change notifications -> pipeline);
   * the SPA only needs delegated scopes for user-scoped calls (e.g. "send from my mailbox").
   */
  microsoft: {
    clientId: "<entra-app-client-id>",
    authority: "https://login.microsoftonline.com/<tenant-id>",
    redirectUri: "http://localhost:4200",
    graphBaseUrl: "https://graph.microsoft.com/v1.0",
    scopes: ["User.Read", "Mail.Read", "Mail.Send", "Chat.ReadWrite", "ChannelMessage.Send"],
    submissionsMailbox: "submissions@northbridge-demo.com"
  },
  /** Mock layer tuning — simulated latency + realtime nudge frequency. */
  mock: {
    latencyMs: 350,
    nudgeIntervalMs: 75e3
  }
};

// src/environments/environment.ts
var environment = __spreadValues({}, baseEnvironment);

// src/app/core/state/session.store.ts
var SessionStore = class _SessionStore {
  constructor() {
    this.api = inject(SettingsApi);
    this.user = signal(null);
    this.tenant = environment.tenant;
  }
  load() {
    if (!this.user())
      this.api.currentUser().subscribe((u) => this.user.set(u));
  }
  static {
    this.\u0275fac = function SessionStore_Factory(t) {
      return new (t || _SessionStore)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SessionStore, factory: _SessionStore.\u0275fac, providedIn: "root" });
  }
};
var SensePanelService = class _SensePanelService {
  constructor() {
    this.open = signal(false);
    this.submissionId = signal(void 0);
    this.submissionLabel = signal(void 0);
    this.prefill = signal(void 0);
    this.session = signal(0);
  }
  show(opts = {}) {
    this.submissionId.set(opts.submissionId);
    this.submissionLabel.set(opts.submissionLabel);
    this.prefill.set(opts.prompt);
    this.session.update((n) => n + 1);
    this.open.set(true);
  }
  close() {
    this.open.set(false);
  }
  static {
    this.\u0275fac = function SensePanelService_Factory(t) {
      return new (t || _SensePanelService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SensePanelService, factory: _SensePanelService.\u0275fac, providedIn: "root" });
  }
};

export {
  environment,
  SessionStore,
  SensePanelService
};
//# sourceMappingURL=chunk-SNNTU25B.js.map
