import { AppEnvironment, baseEnvironment } from './environment.base';

/** Development: in-memory dummy data, no backend needed. */
export const environment: AppEnvironment = {
  ...baseEnvironment,
};
