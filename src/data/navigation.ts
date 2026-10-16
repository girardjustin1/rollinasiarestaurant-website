export const siteLinks = [
  { label: 'The menu', href: '/', page: 'menu' },
  { label: 'Catering', href: '/catering', page: 'catering' },
  { label: 'Our story', href: '/our-story', page: 'story' },
] as const;

export type SitePage = (typeof siteLinks)[number]['page'];
export const instagramUrl = 'https://www.instagram.com/rolling_asia_woburn/';
