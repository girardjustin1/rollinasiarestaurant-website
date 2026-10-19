import { readdir, readFile, rm, writeFile } from 'node:fs/promises';

// Fill each built page's empty root with its rendered HTML, so visitors and search engines
// get the content without waiting for JavaScript. React then hydrates it in the browser.
const dist = new URL('../dist/', import.meta.url);
const server = new URL('../dist-ssr/', import.meta.url);
const { render } = await import(new URL('entry-server.js', server));
const emptyRoot = '<div id="root"></div>';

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
  const html = await readFile(target, 'utf8');
  if (!html.includes(emptyRoot)) throw new Error(`${file}: no empty root to fill`);
  await writeFile(target, html.replace(emptyRoot, `<div id="root">${render(pathname)}</div>`));
  console.log(`Pre-rendered ${pathname} → dist/${file}`);
}
await rm(server, { recursive: true, force: true });
