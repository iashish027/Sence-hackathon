/** Relative-time helpers so dummy data always looks "live". */
const HOUR = 3600_000;

export const hoursAgo = (h: number): string => new Date(Date.now() - h * HOUR).toISOString();
export const hoursFromNow = (h: number): string => new Date(Date.now() + h * HOUR).toISOString();
export const daysFromNow = (d: number): string => {
  const dt = new Date(Date.now() + d * 24 * HOUR);
  dt.setHours(0, 0, 0, 0);
  return dt.toISOString();
};
export const minutesAgo = (m: number): string => new Date(Date.now() - m * 60_000).toISOString();

let counter = 1000;
export const uid = (prefix: string): string => `${prefix}_${(++counter).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
