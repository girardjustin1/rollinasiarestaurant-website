import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { promisify } from 'node:util';
import sharp from 'sharp';
import potrace from 'potrace';
import { animateDumplingSvg } from './dumpling-motion.mjs';
import { animateDeliverySvg } from './delivery-motion.mjs';

const trace = promisify(potrace.trace);
const root = fileURLToPath(new URL('../', import.meta.url));
const inputDirectory = resolve(process.argv[2] ?? join(root, '../brand-illustrations'));
const exportDirectory = resolve(process.argv[3] ?? join(inputDirectory, 'svg'));
const destination = join(root, 'public/illustrations');
const color = '#C63B16';
const sources = JSON.parse(await readFile(join(root, 'assets/illustration-sources.json'), 'utf8'));
const items = [
  ...sources.map((source) => ({ ...source, input: join(inputDirectory, source.source) })),
  {
    id: 'mascot-noodles',
    title: 'Noodle-loving original',
    source: 'public/images/mascot-original.webp',
    input: join(root, 'public/images/mascot-original.webp'),
  },
];
await mkdir(destination, { recursive: true });
await mkdir(exportDirectory, { recursive: true });
const manifest = [];

for (const item of items) {
  const sourceBytes = await readFile(item.input);
  const { data, info } = await sharp(sourceBytes)
    .rotate()
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const mask = Buffer.alloc(width * height, 255);
  let inkPixels = 0;
  // The supplied artwork has one red ink on cream. Select the ink by chroma,
  // making the cream background AND internal cream spaces genuinely empty.
  for (let pixel = 0; pixel < mask.length; pixel++) {
    const offset = pixel * channels;
    const red = data[offset];
    if (red - data[offset + 1] >= 70 && red - data[offset + 2] >= 85) {
      mask[pixel] = 0;
      inkPixels++;
    }
  }
  if (inkPixels < mask.length * 0.02) throw new Error(`No usable ink found: ${item.id}`);
  const bitmap = await sharp(mask, { raw: { width, height, channels: 1 } })
    .png()
    .toBuffer();
  let svg = await trace(bitmap, {
    color,
    background: 'transparent',
    threshold: 128,
    turdSize: 8,
    optCurve: true,
    optTolerance: 0.25,
    alphaMax: 1,
  });
  svg = svg.replace(/(<svg\b[^>]*>)/, `$1\n<title>Rollin’ Asia — ${item.title}</title>`);
  if (item.id === 'mascot-dumplings') svg = animateDumplingSvg(svg);
  if (item.id === 'mascot-delivery') svg = animateDeliverySvg(svg);
  if (/<(?:image|rect|foreignObject)\b/i.test(svg) || /data:image|base64/i.test(svg)) {
    throw new Error(`Unexpected raster or background element: ${item.id}`);
  }
  const pathFills = [...svg.matchAll(/<path\b[^>]*\bfill="([^"]+)"/g)].map((match) => match[1]);
  if (!pathFills.length || pathFills.some((fill) => fill !== color)) {
    throw new Error(`Incorrect vector fill: ${item.id}`);
  }

  // Check the traced silhouette against the selected source ink, including holes.
  const rendered = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer();
  let intersection = 0;
  let union = 0;
  let transparentPixels = 0;
  for (let pixel = 0; pixel < mask.length; pixel++) {
    const alpha = rendered[pixel * 4 + 3];
    const originalInk = mask[pixel] === 0;
    const vectorInk = alpha >= 128;
    if (originalInk && vectorInk) intersection++;
    if (originalInk || vectorInk) union++;
    if (!alpha) transparentPixels++;
    if (
      alpha === 255 &&
      (rendered[pixel * 4] !== 198 ||
        rendered[pixel * 4 + 1] !== 59 ||
        rendered[pixel * 4 + 2] !== 22)
    ) {
      throw new Error(`Unexpected rendered color: ${item.id}`);
    }
  }
  const overlap = intersection / union;
  if (overlap < 0.98 || transparentPixels < mask.length * 0.25) {
    throw new Error(`Trace or transparency check failed: ${item.id} (${overlap})`);
  }
  const output = join(destination, `${item.id}.svg`);
  await writeFile(output, svg);
  await copyFile(output, join(exportDirectory, `${item.id}.svg`));
  manifest.push({
    id: item.id,
    title: item.title,
    source: item.source,
    sourceSha256: createHash('sha256').update(sourceBytes).digest('hex'),
    file: `/illustrations/${item.id}.svg`,
    width,
    height,
    color,
    bytes: Buffer.byteLength(svg),
    silhouetteOverlap: Number(overlap.toFixed(5)),
    transparentFraction: Number((transparentPixels / mask.length).toFixed(5)),
    ...(item.id === 'mascot-dumplings'
      ? {
          motion:
            'Hover/focus happy hug, heartbeat, steam wisps, and floating hearts; respects reduced motion',
        }
      : {}),
    ...(item.id === 'mascot-delivery'
      ? {
          motion:
            'Hover/focus scooter ride, rolling wheel details, and trailing speed lines; respects reduced motion',
        }
      : {}),
  });
  console.log(
    `${item.id}: ${Math.round(overlap * 10000) / 100}% silhouette match, ${Math.round(Buffer.byteLength(svg) / 1024)} KB, transparent`,
  );
}
await writeFile(join(root, 'assets/illustrations.json'), `${JSON.stringify(manifest, null, 2)}\n`);
await writeFile(join(exportDirectory, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
await writeFile(
  join(exportDirectory, 'README.md'),
  `# Rollin’ Asia transparent SVG illustrations\n\nAll ten supplied PNG scenes, plus the original noodle mascot, are traced into real SVG paths. The single ink color is ${color}. There are no embedded bitmap images, background rectangles, cream fills, or CSS blend modes. The spaces inside the drawings are transparent too. Original PNG files have been preserved.\n\nMatching website files live in website/public/illustrations. The manifest maps each source filename to its descriptive SVG name and records source hashes and silhouette checks.\n`,
);
console.log(`Saved ${manifest.length} SVGs to ${destination} and ${exportDirectory}`);
