import { Provider } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  ActionsApi,
  AgentApi,
  DashboardApi,
  MailboxApi,
  NudgesApi,
  SettingsApi,
  SubmissionsApi,
  TeamsApi,
} from './api.contracts';
import {
  HttpActionsApi,
  HttpAgentApi,
  HttpDashboardApi,
  HttpMailboxApi,
  HttpNudgesApi,
  HttpSettingsApi,
  HttpSubmissionsApi,
  HttpTeamsApi,
} from './http/http-apis';
import { MockActionsApi } from './mock/mock-actions.api';
import { MockAgentApi } from './mock/mock-agent.api';
import { MockMailboxApi } from './mock/mock-mailbox.api';
import { MockDashboardApi, MockSettingsApi, MockTeamsApi } from './mock/mock-misc.api';
import { MockNudgesApi } from './mock/mock-nudges.api';
import { MockSubmissionsApi } from './mock/mock-submissions.api';

/**
 * THE switch between dummy data and the real backend.
 * Flip `environment.useMockApi` (or override one line here to migrate one API at a time,
 * e.g. use HttpSubmissionsApi while the agent is still mocked).
 */
export function provideApis(useMock = environment.useMockApi): Provider[] {
  return [
    { provide: SubmissionsApi, useClass: useMock ? MockSubmissionsApi : HttpSubmissionsApi },
    { provide: MailboxApi, useClass: useMock ? MockMailboxApi : HttpMailboxApi },
    { provide: NudgesApi, useClass: useMock ? MockNudgesApi : HttpNudgesApi },
    { provide: ActionsApi, useClass: useMock ? MockActionsApi : HttpActionsApi },
    { provide: AgentApi, useClass: useMock ? MockAgentApi : HttpAgentApi },
    { provide: TeamsApi, useClass: useMock ? MockTeamsApi : HttpTeamsApi },
    { provide: DashboardApi, useClass: useMock ? MockDashboardApi : HttpDashboardApi },
    { provide: SettingsApi, useClass: useMock ? MockSettingsApi : HttpSettingsApi },
  ];
}
