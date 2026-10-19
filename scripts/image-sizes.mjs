import { access, readdir } from 'node:fs/promises';
import sharp from 'sharp';

// Add in-between widths for each photo with a -small version, so phones and thumbnails
// download a file close to the size they display instead of the 1600px original.
const images = new URL('../public/images/', import.meta.url);
const sizes = [
  { suffix: 'thumb', width: 400, quality: 76 },
  { suffix: 'medium', width: 960, quality: 80 },
];
const files = await readdir(images);
for (const file of files.filter((name) => name.endsWith('-small.webp'))) {
  const id = file.slice(0, -'-small.webp'.length);
  for (const { suffix, width, quality } of sizes) {
    const target = new URL(`${id}-${suffix}.webp`, images);
    try {
      await access(target);
      continue;
    } catch {
      /* Not generated yet. */
    }
    await sharp(new URL(`${id}.webp`, images).pathname)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toFile(target.pathname);
    console.log(`Prepared ${id}-${suffix}.webp`);
  }
}
