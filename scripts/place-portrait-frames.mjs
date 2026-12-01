// Places tall-screen (9:16) artwork onto the photo of the framed portrait TV in the shop,
// following the screen's four corners so the picture sits in the photo's perspective.
//
//   node scripts/place-portrait-frames.mjs
//
// Reads  ../portrait-screen/wall.png            the photo of the wall
//        ../portrait-screen/frames/*.png        the flat screen artwork
// Writes ../portrait-screen/on-wall/<name>.jpg  the artwork on the wall, cropped around the TV
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const studio = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../portrait-screen');
const SCALE = 2; // the photo is enlarged first, so the artwork keeps its detail
// The screen's corners in the photo, in photo pixels: top-left, top-right, bottom-right, bottom-left.
const CORNERS = [
  [355, 476],
  [761, 462],
  [772, 1198],
  [367, 1201],
].map(([x, y]) => [x * SCALE, y * SCALE]);
// The part of the photo kept around the TV: the light above, the white frame, some wall.
const CROP = { left: 205 * SCALE, top: 195 * SCALE, width: 720 * SCALE, height: 1130 * SCALE };

// Solve the 3×3 perspective matrix that maps the four `from` points onto the four `to` points.
function perspective(from, to) {
  const rows = [];
  const rhs = [];
  from.forEach(([x, y], i) => {
    const [u, v] = to[i];
    rows.push([x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]);
    rhs.push(u, v);
  });
  // Gaussian elimination on the 8×8 system.
  const n = 8;
  const m = rows.map((row, i) => [...row, rhs[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) if (Math.abs(m[r][col]) > Math.abs(m[pivot][col])) pivot = r;
    [m[col], m[pivot]] = [m[pivot], m[col]];
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = m[r][col] / m[col][col];
      for (let c = col; c <= n; c++) m[r][c] -= factor * m[col][c];
    }
  }
  const h = m.map((row, i) => row[n] / row[i]);
  return [...h, 1];
}

async function place(wall, wallInfo, file) {
  // Photo pixel → artwork pixel, so every screen pixel looks up its colour in the artwork.
  const art = await sharp(path.join(studio, 'frames', file))
    .resize(1080, 1920, { fit: 'cover' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const [aw, ah] = [art.info.width, art.info.height];
  const h = perspective(CORNERS, [
    [0, 0],
    [aw, 0],
    [aw, ah],
    [0, ah],
  ]);
  const out = Buffer.from(wall);
  const xs = CORNERS.map((p) => p[0]);
  const ys = CORNERS.map((p) => p[1]);
  const SUB = 3; // samples per pixel side, to smooth the edges and the shrink
  for (let y = Math.min(...ys) - 1; y <= Math.max(...ys) + 1; y++) {
    for (let x = Math.min(...xs) - 1; x <= Math.max(...xs) + 1; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let hits = 0;
      for (let sy = 0; sy < SUB; sy++) {
        for (let sx = 0; sx < SUB; sx++) {
          const px = x + (sx + 0.5) / SUB;
          const py = y + (sy + 0.5) / SUB;
          const w = h[6] * px + h[7] * py + h[8];
          const u = (h[0] * px + h[1] * py + h[2]) / w;
          const v = (h[3] * px + h[4] * py + h[5]) / w;
          if (u < 0 || v < 0 || u >= aw || v >= ah) continue;
          const i = (Math.floor(v) * aw + Math.floor(u)) * 3;
          r += art.data[i];
          g += art.data[i + 1];
          b += art.data[i + 2];
          hits++;
        }
      }
      if (!hits) continue;
      const cover = hits / (SUB * SUB);
      const o = (y * wallInfo.width + x) * 3;
      // A lit screen in a bright room: a touch darker than the file.
      out[o] = Math.round(out[o] * (1 - cover) + (r / hits) * 0.96 * cover);
      out[o + 1] = Math.round(out[o + 1] * (1 - cover) + (g / hits) * 0.96 * cover);
      out[o + 2] = Math.round(out[o + 2] * (1 - cover) + (b / hits) * 0.96 * cover);
    }
  }
  const name = file.replace(/\.png$/, '');
  await sharp(out, { raw: { width: wallInfo.width, height: wallInfo.height, channels: 3 } })
    .extract(CROP)
    .resize({ width: 900 })
    .jpeg({ quality: 86 })
    .toFile(path.join(studio, 'on-wall', `${name}.jpg`));
  console.log(`Placed ${name}`);
}

const photo = sharp(path.join(studio, 'wall.png'));
const meta = await photo.metadata();
const { data: wall, info: wallInfo } = await photo
  .resize({ width: meta.width * SCALE, kernel: 'lanczos3' })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
await mkdir(path.join(studio, 'on-wall'), { recursive: true });
const only = process.argv.slice(2);
for (const file of (await readdir(path.join(studio, 'frames')))
  .filter((f) => f.endsWith('.png'))
  .sort()) {
  if (only.length && !only.some((name) => file.startsWith(name))) continue;
  await place(wall, wallInfo, file);
}
