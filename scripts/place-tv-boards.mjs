// Places the real TV menu board screens onto the generated shop-wall backgrounds.
// The backgrounds have flat green screens; each green rectangle is found by scanning
// pixels, then covered with the matching exported screen.
// The backgrounds live beside this repo in tv-menu-boards-in-place/ on the studio machine.
//   node scripts/place-tv-boards.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const here = path.resolve(repo, '..', 'tv-menu-boards-in-place');
const boards = path.join(repo, 'tv-menu-boards');
const sets = [
  [
    'wall-two.png',
    'two-screens-on-the-wall.png',
    ['two-screens-1-noodles-and-rice-bowls', 'two-screens-2-dumplings-crispy-and-frozen'],
  ],
  [
    'wall-three.png',
    'three-screens-on-the-wall.png',
    [
      'three-screens-1-noodles',
      'three-screens-2-dumplings-and-rice-bowls',
      'three-screens-3-crispy-and-frozen',
    ],
  ],
];

const isGreen = (r, g, b) => g > 150 && g > r * 1.6 && g > b * 1.6;

for (const [wall, output, screens] of sets) {
  const image = sharp(path.join(here, wall));
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  // Column profile: how many green pixels each column holds.
  const columns = new Uint32Array(width);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels;
      if (isGreen(data[i], data[i + 1], data[i + 2])) columns[x]++;
    }
  const threshold = height * 0.08;
  const runs = [];
  let start = -1;
  for (let x = 0; x <= width; x++) {
    const on = x < width && columns[x] > threshold;
    if (on && start < 0) start = x;
    if (!on && start >= 0) {
      if (x - start > width * 0.08) runs.push([start, x - 1]);
      start = -1;
    }
  }
  if (runs.length !== screens.length)
    throw new Error(`${wall}: found ${runs.length} screens, expected ${screens.length}`);
  const layers = [];
  for (const [index, [left, right]] of runs.entries()) {
    let top = height;
    let bottom = 0;
    for (let y = 0; y < height; y++) {
      let count = 0;
      for (let x = left; x <= right; x++) {
        const i = (y * width + x) * channels;
        if (isGreen(data[i], data[i + 1], data[i + 2])) count++;
      }
      if (count > (right - left) * 0.5) {
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
    }
    // Grow by two pixels to cover the green fringe at the bezel.
    const box = { left: left - 2, top: top - 2, width: right - left + 5, height: bottom - top + 5 };
    console.log(
      `${wall} screen ${index + 1}:`,
      box,
      `ratio ${(box.width / box.height).toFixed(3)}`,
    );
    layers.push({
      input: await sharp(path.join(boards, `${screens[index]}.png`))
        .resize(box.width, box.height, { fit: 'fill' })
        .toBuffer(),
      left: box.left,
      top: box.top,
    });
  }
  await sharp(path.join(here, wall)).composite(layers).png().toFile(path.join(here, output));
  console.log(`Saved ${output}`);
}
