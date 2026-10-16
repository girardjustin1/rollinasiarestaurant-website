export type DailyHours = { pickup: string; delivery: string } | null;
export type Business = {
  address?: string;
  directionsUrl?: string;
  phone?: string;
  email?: string;
  doorDashUrl?: string;
  uberEatsUrl?: string;
  hours: DailyHours[];
};

// Replace only with confirmed restaurant details. Sunday = 0, Saturday = 6.
export const business: Business = {
  address: '486 Main St, Woburn, MA 01801',
  directionsUrl: 'https://maps.app.goo.gl/chTCKRpHdRXErHri7',
  phone: '(857) 233-7099',
  email: 'hello@rollinasiarestaurant.com',
  hours: [null, null, null, null, null, null, null],
};
export const easternTimeZone = 'America/New_York';
export function easternDay(date: Date) {
  const day = new Intl.DateTimeFormat('en-US', {
    timeZone: easternTimeZone,
    weekday: 'long',
  }).format(date);
  return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].indexOf(
    day,
  );
}
export const dayNames = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
