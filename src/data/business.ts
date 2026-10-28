export type DailyHours = { pickup: string; delivery: string } | null;
export type Business = {
  address?: string;
  directionsUrl?: string;
  phone?: string;
  phoneHref?: string;
  email?: string;
  doorDashUrl?: string;
  uberEatsUrl?: string;
  googleReviewUrl?: string;
  geo?: { latitude: number; longitude: number };
  hours: DailyHours[];
};

// Replace only with confirmed restaurant details. Sunday = 0, Saturday = 6.
export const business: Business = {
  address: '486 Main St, Woburn, MA 01801',
  directionsUrl: 'https://maps.app.goo.gl/chTCKRpHdRXErHri7',
  phone: '(585) 406-9138',
  phoneHref: 'tel:+15854069138',
  email: 'hello@rollinasiarestaurant.com',
  // Google Business Profile "Rollin Asia Restaurant" (place ID ChIJfyWc5ch144kRoYtMf_YJB7w).
  googleReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJfyWc5ch144kRoYtMf_YJB7w',
  geo: { latitude: 42.4820717, longitude: -71.1508162 },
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
