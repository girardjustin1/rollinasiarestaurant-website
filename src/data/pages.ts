export type PageMetadata = {
  canonical: string;
  title: string;
  shareTitle: string;
  description: string;
};

// Titles lead with what people search for: the food and the town. Descriptions double as the
// Open Graph and Twitter descriptions; shareTitle is the social-sharing title.
export const pageMetadata = {
  menu: {
    canonical: '/',
    title: 'Rollin’ Asia | Chinese Noodles & Dumplings in Woburn, MA',
    shareTitle: 'Chinese Noodles & Dumplings in Woburn | Rollin’ Asia',
    description:
      'Explore Chinese noodles, pork and vegetable dumplings, rice bowls, and katsu at Rollin’ Asia, 486 Main Street in Woburn, MA. View our menu.',
  },
  catering: {
    canonical: '/catering',
    title: 'Chinese Catering in Woburn, MA | Rollin’ Asia',
    shareTitle: 'Chinese Catering in Woburn | Rollin’ Asia',
    description:
      'Explore Rollin’ Asia’s catering menu for office lunches and gatherings in Woburn, MA. View tray options, prices, and our three-day ordering notice.',
  },
  story: {
    canonical: '/our-story',
    title: 'Our Story | Rollin’ Asia Chinese Restaurant in Woburn',
    shareTitle: 'Meet the Family Behind Rollin’ Asia in Woburn',
    description:
      'Meet Joy, Marcus, and Leo, the family behind Rollin’ Asia in Woburn, MA. Discover the story behind our Chinese comfort food, noodles, and dumplings.',
  },
} satisfies Record<string, PageMetadata>;

export const routes: Record<string, PageMetadata> = {
  '/': pageMetadata.menu,
  '/menu': pageMetadata.menu,
  '/home': pageMetadata.menu,
  '/catering': pageMetadata.catering,
  '/our-story': pageMetadata.story,
};
