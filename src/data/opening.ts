// Count down to the start of the opening date in Eastern Time.
export const fullOpening = {
  dateTime: '2026-11-03T00:00:00-05:00',
  label: 'November 3, 2026',
  shortLabel: 'November 3',
  timeZone: 'America/New_York',
} as const;

const openingTime = Date.parse(fullOpening.dateTime);

export function secondsUntilOpening(now: number) {
  return Math.max(0, Math.ceil((openingTime - now) / 1000));
}

export const openingNotice = {
  delayMs: 12_000,
  sessionKey: 'rollinasia-opening-notice-2026',
} as const;
