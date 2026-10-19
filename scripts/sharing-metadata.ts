import type { Plugin } from 'vite';
import { routes } from '../src/data/pages';
import { restaurantStructuredData, siteUrl } from '../src/data/structured-data';

const imageUrl = `${siteUrl}/images/social/rollinasia-good-food-good-mood-v1.jpg`;
const imageAlt =
  'Rollin’ Asia — Good food. Good mood. Noodles, dumplings, and crispy chicken beside cream lettering on a red background.';
// JSON inside <script> must not be able to close the tag early.
const structuredData = JSON.stringify(restaurantStructuredData()).replace(/</g, '\\u003c');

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
  const page = routes[path] ?? routes['/'];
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
    `<script type="application/ld+json">${structuredData}</script>`,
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
        for (const path of Object.keys(routes).filter((path) => path !== '/')) {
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
