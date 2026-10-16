import type { Plugin } from 'vite';

const siteUrl = 'https://rollinasiarestaurant.com';
const imageUrl = `${siteUrl}/images/social/rollinasia-good-food-good-mood-v1.jpg`;
const imageAlt =
  'Rollin’ Asia — Good food. Good mood. Noodles, dumplings, and crispy chicken beside cream lettering on a red background.';
const menu = {
  canonical: '/',
  title: 'Menu — Rollin’ Asia',
  shareTitle: 'Rollin’ Asia — Good Food. Good Mood.',
  description:
    'Chinese comfort food. Made with Joy. Explore noodles, dumplings, and takeaway favorites from Rollin’ Asia in Woburn, MA.',
};
const pages = {
  '/': menu,
  '/menu': menu,
  '/home': menu,
  '/catering': {
    canonical: '/catering',
    title: 'Catering — Rollin’ Asia',
    shareTitle: 'Catering — Rollin’ Asia',
    description:
      'Bring your people. Explore Rollin’ Asia’s catering menu, generous portions, and Chinese comfort food for your next gathering.',
  },
  '/our-story': {
    canonical: '/our-story',
    title: 'Our Story — Rollin’ Asia',
    shareTitle: 'Our Story — Rollin’ Asia',
    description:
      'Meet Joy, Marcus, and Leo, the family behind Rollin’ Asia. From our family to your table: Chinese comfort food, made with Joy in Woburn, MA.',
  },
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

function renderMetadata(html: string, pathname: string) {
  const path = pathname.split('?')[0].replace(/\/$/, '') || '/';
  const page = pages[path as keyof typeof pages] ?? menu;
  const url = new URL(page.canonical, siteUrl).href;
  const meta = (attribute: 'name' | 'property', key: string, value: string) =>
    `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    meta('name', 'description', page.description),
    `<link rel="canonical" href="${url}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'Rollin’ Asia'),
    meta('property', 'og:locale', 'en_US'),
    meta('property', 'og:title', page.shareTitle),
    meta('property', 'og:description', page.description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', imageUrl),
    meta('property', 'og:image:secure_url', imageUrl),
    meta('property', 'og:image:type', 'image/jpeg'),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '633'),
    meta('property', 'og:image:alt', imageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', page.shareTitle),
    meta('name', 'twitter:description', page.description),
    meta('name', 'twitter:image', imageUrl),
    meta('name', 'twitter:image:alt', imageAlt),
  ];
  return html.replace(
    /<!-- sharing-metadata:start -->[\s\S]*?<!-- sharing-metadata:end -->/,
    `<!-- sharing-metadata:start -->\n    ${tags.join('\n    ')}\n    <!-- sharing-metadata:end -->`,
  );
}

export function sharingMetadata(): Plugin {
  return {
    name: 'rollinasia-sharing-metadata',
    transformIndexHtml: {
      order: 'pre',
      handler: (html, context) => renderMetadata(html, context.originalUrl ?? context.path),
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html'];
        if (!index || index.type !== 'asset') return;
        const html = String(index.source);
        if (!html.includes('<!-- sharing-metadata:start -->')) return;
        for (const path of Object.keys(pages).filter((path) => path !== '/')) {
          this.emitFile({
            type: 'asset',
            fileName: `${path.slice(1)}/index.html`,
            source: renderMetadata(html, path),
          });
        }
      },
    },
  };
}
