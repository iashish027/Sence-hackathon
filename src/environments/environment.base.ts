/**
 * Runtime configuration.
 *
 * `useMockApi: true`  -> every *Api abstraction is served by the in-memory mock layer
 *                        (src/app/core/api/mock). No backend required.
 * `useMockApi: false` -> the HTTP implementations (src/app/core/api/http) call `apiBaseUrl`.
 *
 * Switching is done in one place: src/app/core/api/api.providers.ts
 *
 * environment.ts (dev) and environment.production.ts both spread this base config.
 */
export const baseEnvironment = {
  production: false,
  useMockApi: true,

  /** Sense backend (submission pipeline, agent, nudges, approvals). */
  apiBaseUrl: 'http://localhost:8080/api/v1',

  /** Tenant / carrier this deployment is configured for (product is multi-tenant). */
  tenant: {
    id: 'demo',
    name: 'Northbridge Specialty',
    logoText: 'NS',
  },

  /**
   * Microsoft Graph / Entra ID app registration.
   * Mail + Teams ingestion runs server-side (Graph change notifications -> pipeline);
   * the SPA only needs delegated scopes for user-scoped calls (e.g. "send from my mailbox").
   */
  microsoft: {
    clientId: '<entra-app-client-id>',
    authority: 'https://login.microsoftonline.com/<tenant-id>',
    redirectUri: 'http://localhost:4200',
    graphBaseUrl: 'https://graph.microsoft.com/v1.0',
    scopes: ['User.Read', 'Mail.Read', 'Mail.Send', 'Chat.ReadWrite', 'ChannelMessage.Send'],
    submissionsMailbox: 'submissions@northbridge-demo.com',
  },

  /** Mock layer tuning — simulated latency + realtime nudge frequency. */
  mock: {
    latencyMs: 350,
    nudgeIntervalMs: 75000,
  },
};

export type AppEnvironment = typeof baseEnvironment;
