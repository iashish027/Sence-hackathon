import { AppEnvironment, baseEnvironment } from './environment.base';

/** Production: real Sense backend (swapped in via angular.json fileReplacements). */
export const environment: AppEnvironment = {
  ...baseEnvironment,
  production: true,
  useMockApi: false,
  apiBaseUrl: '/api/v1',
};
