export type PageMetadata = {
  canonical: string;
  title: string;
  shareTitle: string;
  description: string;
};

// Titles lead with what people search for: the food and the town.
export const pageMetadata = {
  menu: {
    canonical: '/',
    title: 'Rollin’ Asia | Chinese Noodles & Dumplings in Woburn, MA',
    shareTitle: 'Rollin’ Asia — Good Food. Good Mood.',
    description:
      'Chinese comfort food. Made with Joy. Explore noodles, dumplings, and takeaway favorites from Rollin’ Asia in Woburn, MA.',
  },
  catering: {
    canonical: '/catering',
    title: 'Chinese Catering in Woburn, MA | Rollin’ Asia',
    shareTitle: 'Catering — Rollin’ Asia',
    description:
      'Bring your people. Explore Rollin’ Asia’s catering menu, generous portions, and Chinese comfort food for your next gathering in Woburn, MA.',
  },
  story: {
    canonical: '/our-story',
    title: 'Our Story — Joy, Marcus & Leo | Rollin’ Asia, Woburn MA',
    shareTitle: 'Our Story — Rollin’ Asia',
    description:
      'Meet Joy, Marcus, and Leo, the family behind Rollin’ Asia. From our family to your table: Chinese comfort food, made with Joy in Woburn, MA.',
  },
} satisfies Record<string, PageMetadata>;

export const routes: Record<string, PageMetadata> = {
  '/': pageMetadata.menu,
  '/menu': pageMetadata.menu,
  '/home': pageMetadata.menu,
  '/catering': pageMetadata.catering,
  '/our-story': pageMetadata.story,
};
