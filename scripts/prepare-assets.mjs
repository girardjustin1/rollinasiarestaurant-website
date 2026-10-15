import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import sharp from 'sharp';

// Rebuild the optimized, local-only image library from recorded source URLs.
// Local brand originals are committed directly, so this command is portable.
const sources = JSON.parse(
  await readFile(new URL('../assets/sources.json', import.meta.url), 'utf8'),
);
const destination = new URL('../public/images/', import.meta.url);
await mkdir(destination, { recursive: true });
let cursor = 0;
async function worker() {
  while (cursor < sources.length) {
    const source = sources[cursor++];
    const full = new URL(`${source.id}.webp`, destination);
    const small = new URL(`${source.id}-small.webp`, destination);
    try {
      await access(full);
      await access(small);
      continue;
    } catch {
      /* First preparation. */
    }
    const response = await fetch(source.url);
    if (!response.ok) throw new Error(`${source.id}: HTTP ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    await sharp(bytes)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toFile(full.pathname);
    await sharp(bytes)
      .rotate()
      .resize({ width: 640, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(small.pathname);
    console.log(`Prepared ${source.id}: ${source.title}`);
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
await writeFile(
  new URL('../assets/README.md', import.meta.url),
  `# Asset provenance\n\nThe source manifest records the approved Rollin’ Asia concept imagery generated in the earlier Higgsfield exploration. Optimized WebP copies are committed under public/images; the app never requires the source CDN. These are illustrative mockups, not photographs of the final dishes.\n\nEnglish and Chinese SVG logos are the supplied originals. Joy’s family portrait is the supplied, unaltered photograph (resized and encoded as WebP). The original mascot is retained as a separate brand asset. The functional SVG icon family in src/components/BrandIcon.tsx is drawn for this website, following the rounded line style of the earlier icon sheets.\n`,
);
