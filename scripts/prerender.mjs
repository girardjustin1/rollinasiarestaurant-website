import { readdir, readFile, rm, writeFile } from 'node:fs/promises';

// Fill each built page's empty root with its rendered HTML, so visitors and search engines
// get the content without waiting for JavaScript. React then hydrates it in the browser.
const dist = new URL('../dist/', import.meta.url);
const server = new URL('../dist-ssr/', import.meta.url);
const { render } = await import(new URL('entry-server.js', server));
const emptyRoot = '<div id="root"></div>';
// The stylesheet is small (about 20 KB compressed), so it ships inside each page instead of
// as a separate render-blocking request. Its font URLs are absolute, so they still resolve.
const stylesheet = /<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/;

// Search engines expect exactly one of each in the initial HTML. Titles inside inline SVG icons
// are SVG labels, not page titles, so those are set aside before counting.
const singleTags = {
  title: /<title>/g,
  description: /<meta name="description"/g,
  canonical: /<link rel="canonical"/g,
  'og:title': /<meta property="og:title"/g,
  'og:description': /<meta property="og:description"/g,
  'og:url': /<meta property="og:url"/g,
  'twitter:title': /<meta name="twitter:title"/g,
  'twitter:description': /<meta name="twitter:description"/g,
  'structured data': /<script type="application\/ld\+json">/g,
};
function assertSingleMetadata(html, file) {
  const page = html.replace(/<svg[\s\S]*?<\/svg>/g, '');
  for (const [name, pattern] of Object.entries(singleTags)) {
    const count = page.match(pattern)?.length ?? 0;
    if (count !== 1) throw new Error(`${file}: expected one ${name}, found ${count}`);
  }
}

const pages = [{ file: 'index.html', pathname: '/' }];
for (const entry of await readdir(dist, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const file = `${entry.name}/index.html`;
  const exists = await readFile(new URL(file, dist), 'utf8').then(
    () => true,
    () => false,
  );
  if (exists) pages.push({ file, pathname: `/${entry.name}` });
}

for (const { file, pathname } of pages) {
  const target = new URL(file, dist);
  let html = await readFile(target, 'utf8');
  if (!html.includes(emptyRoot)) throw new Error(`${file}: no empty root to fill`);
  html = html.replace(emptyRoot, `<div id="root">${render(pathname)}</div>`);
  const link = html.match(stylesheet);
  if (!link) throw new Error(`${file}: no stylesheet link to inline`);
  const css = await readFile(new URL(`.${link[1]}`, dist), 'utf8');
  if (css.includes('</style')) throw new Error(`${link[1]}: cannot be inlined safely`);
  html = html.replace(link[0], () => `<style>${css}</style>`);
  assertSingleMetadata(html, file);
  await writeFile(target, html);
  console.log(`Pre-rendered ${pathname} → dist/${file}`);
}
await rm(server, { recursive: true, force: true });
