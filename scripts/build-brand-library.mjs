// Gathers every brand image into brand-library/ as web-sized copies, and writes
// brand-library/manifest.json for Storybook's Brand, Menus, Packaging and Marketing pages.
//
// Sources are the working folders that sit beside this repo on the studio machine
// (generated images are fetched from their recorded URLs). Run it there:
//   npm run library:build            add what is missing
//   npm run library:build -- --force rebuild everything
//
// Each image is saved twice: <name>.webp (long edge 2000px) and <name>-thumb.webp (640px).
// Full-size originals stay in the working folders; they are too large for the repo.
import { mkdir, readFile, writeFile, access, copyFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const studio = path.resolve(repo, '..');
const out = path.join(repo, 'brand-library');
const force = process.argv.includes('--force');

const slug = (text) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[’'.]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const pad = (n) => String(n).padStart(2, '0');
const exists = (file) =>
  access(file).then(
    () => true,
    () => false,
  );
const gallery = async (folder) =>
  JSON.parse(await readFile(path.join(studio, folder, 'gallery-data.json'), 'utf8'));

// One entry per collection. `items` resolves to { name, title, note, group, source } records,
// where source is a URL or a path inside the studio folder.
const collections = [
  {
    id: 'mascot-scenes',
    title: 'Mascot scenes',
    made: '2026-10-15',
    items: async () =>
      (await gallery('brand-exploration')).slice(0, 10).map((item) => ({
        name: `${pad(item.index)}-${slug(item.title)}`,
        title: item.title,
        note: item.use,
        group: 'Scene',
        source: item.url,
        jobId: item.job_id,
      })),
  },
  {
    id: 'icon-directions',
    title: 'Icon directions',
    made: '2026-10-15',
    items: async () =>
      (await gallery('brand-exploration')).slice(10).map((item, index) => ({
        name: `${pad(index + 1)}-${slug(item.title)}`,
        title: item.title,
        note: item.use.replace(/^Pass \d+ · /, ''),
        group: 'Icon sheet',
        source: item.url,
        jobId: item.job_id,
      })),
  },
  {
    id: 'packaging',
    title: 'Takeout packaging',
    made: '2026-10-15',
    items: async () =>
      (await gallery('takeout-packaging')).map((item) => ({
        name: `${pad(item.index)}-${slug(item.title)}`,
        title: item.title,
        note: item.description,
        detail: item.packaging,
        group: item.category,
        source: item.url,
        jobId: item.job_id,
      })),
  },
  {
    id: 'packaging-system',
    title: 'Packaging system',
    made: '2026-12-01',
    items: async () =>
      (await gallery('takeout-packaging-system')).map((item) => ({
        name: `${pad(item.index)}-${slug(item.title)}`,
        title: item.title,
        note: item.description,
        group: item.category,
        source: item.url,
        jobId: item.job_id,
      })),
  },
  {
    id: 'food',
    title: 'Menu food photography',
    made: '2026-10-15',
    items: async () =>
      (await gallery('takeout-food-library')).map((item) => ({
        name: `${pad(item.index)}-${slug(item.title)}`,
        title: item.title,
        note: item.description,
        detail: item.packaging,
        group: item.kind === 'Menu item' ? item.category : 'Noodle concepts',
        concept: item.kind !== 'Menu item',
        source: item.url,
        jobId: item.job_id,
      })),
  },
  {
    id: 'campaign',
    title: 'Made for good company',
    made: '2026-10-15',
    items: async () =>
      (await gallery('takeout-campaign')).map((item) => ({
        name: `${pad(item.index)}-${slug(item.title)}`,
        title: item.title,
        note: item.description,
        detail: item.packaging,
        group: item.category,
        source: item.url,
        jobId: item.job_id,
      })),
  },
  {
    id: 'instagram',
    title: 'Instagram · Good mood',
    made: '2026-10-15',
    items: async () =>
      (await gallery('instagram-good-mood')).map((item) => ({
        name: `${pad(item.index)}-${slug(item.title)}`,
        title: item.title,
        note: item.description,
        detail: item.caption,
        group: item.category,
        source: item.url,
        jobId: item.job_id,
      })),
  },
  {
    id: 'tv-menu-boards',
    title: 'TV menu boards',
    made: '2026-12-01',
    items: async () =>
      [
        [
          'two-screens-1-noodles-and-rice-bowls',
          'Two screens · 1',
          'Noodles and rice bowls.',
          'Two screens',
        ],
        [
          'two-screens-2-dumplings-crispy-and-frozen',
          'Two screens · 2',
          'Dumplings, crispy favorites and frozen packs.',
          'Two screens',
        ],
        ['three-screens-1-noodles', 'Three screens · 1', 'Noodles.', 'Three screens'],
        [
          'three-screens-2-dumplings-and-rice-bowls',
          'Three screens · 2',
          'Dumplings and rice bowls.',
          'Three screens',
        ],
        [
          'three-screens-3-crispy-and-frozen',
          'Three screens · 3',
          'Crispy favorites and frozen packs.',
          'Three screens',
        ],
      ].map(([name, title, note, group]) => ({
        name,
        title,
        note,
        group,
        source: path.join(repo, 'tv-menu-boards', `${name}.png`),
      })),
  },
  {
    id: 'tv-in-place',
    title: 'TV menu boards on the wall',
    made: '2026-12-01',
    items: async () =>
      [
        [
          'two-screens-on-the-wall',
          'Two screens on the wall',
          'The two-screen set above a counter. The room is generated; the screens are the real files.',
          'Two screens',
        ],
        [
          'three-screens-on-the-wall',
          'Three screens on the wall',
          'The three-screen set above a counter. The room is generated; the screens are the real files.',
          'Three screens',
        ],
      ].map(([name, title, note, group]) => ({
        name,
        title,
        note,
        group,
        source: `tv-menu-boards-in-place/${name}.png`,
      })),
  },
  {
    id: 'website-mockups',
    title: 'The website on a phone',
    made: '2026-12-01',
    items: async () =>
      (await gallery('website-mockups')).map((item) => ({
        name: `${pad(item.index)}-${slug(item.title)}`,
        title: item.title,
        note: item.description,
        group: item.category,
        source: `website-mockups/${item.file}`,
      })),
  },
  {
    id: 'brand-scenes',
    title: 'Brand scenes',
    made: '2026-12-01',
    items: async () =>
      (await gallery('storybook-hero')).map((item) => ({
        name: `${pad(item.index)}-${slug(item.title)}`,
        title: item.title,
        note: item.description,
        group: item.category,
        source: `storybook-hero/${item.file}`,
        jobId: item.job_id,
      })),
  },
  {
    id: 'tv-menu-concepts',
    title: 'TV menu concepts, livelier',
    made: '2026-12-01',
    items: async () =>
      (await gallery('tv-menu-concepts')).map((item) => ({
        name: `${pad(item.index)}-${slug(item.title)}`,
        title: item.title,
        note: item.description,
        group: item.category,
        source: `tv-menu-concepts/${item.file}`,
        jobId: item.job_id,
      })),
  },
  {
    id: 'tall-screen-on-wall',
    title: 'Tall screen storyboards, on the wall',
    made: '2026-12-01',
    items: async () =>
      (await gallery('portrait-screen')).map((item) => ({
        name: item.name,
        title: `${item.category} · ${item.title}`,
        note: item.description,
        group: item.category,
        source: `portrait-screen/on-wall/${item.name}.jpg`,
        jobId: item.job_id,
      })),
  },
  {
    id: 'tall-screen-frames',
    title: 'Tall screen storyboards, the frames',
    made: '2026-12-01',
    items: async () =>
      (await gallery('portrait-screen')).map((item) => ({
        name: item.name,
        title: `${item.category} · ${item.title}`,
        note: item.description,
        group: item.category,
        source: `portrait-screen/frames/${item.name}.png`,
        jobId: item.job_id,
      })),
  },
  {
    id: 'printed-menu',
    title: 'Fold-out printed menu',
    made: '2026-10-19',
    items: async () =>
      [
        [
          '01-the-family-table',
          'The family table',
          'Cream pages, red serif headings and small food cut-outs.',
          'Round 1',
        ],
        [
          '02-good-food-bold-mood',
          'Good food. Bold mood.',
          'A red cover with cream lettering and red heading bands inside.',
          'Round 1',
        ],
        [
          '03-the-noodle-edition',
          'The noodle edition',
          'Illustrated noodle widths and styles lead the menu.',
          'Round 2',
        ],
        [
          '04-your-bowl-your-way',
          'Your bowl, your way',
          'Build-your-bowl panels with proposed add-ons.',
          'Round 2',
        ],
        [
          '05-the-staggered-classic',
          'The staggered classic',
          'Photo and text rows alternate dish by dish.',
          'Round 3',
        ],
        [
          '06-the-playful-zigzag',
          'The playful zigzag',
          'A looser zigzag of photos and dish notes.',
          'Round 3',
        ],
      ].map(([name, title, note, group]) => ({
        name,
        title,
        note,
        group,
        source: `accordion-menu-concepts/originals/${name}.png`,
      })),
  },
  {
    id: 'review-cards',
    title: 'Google review print pieces',
    made: '2026-10-19',
    items: async () =>
      [
        [
          '01-thanks-for-rolling',
          'Thanks for rolling with us.',
          '80 mm receipt footer, one color.',
          'Receipt',
        ],
        [
          '02-a-little-review',
          'A little review. A lot of Joy.',
          '3 × 3 inch square bag sticker.',
          'Sticker',
        ],
        ['03-how-did-we-roll', 'How did we roll?', '2.5 × 4.5 inch bag hangtag.', 'Hangtag'],
        [
          '04-made-with-joy',
          'Made with Joy. / Tell us how it was.',
          '4 × 6 inch two-sided insert.',
          'Insert',
        ],
        [
          '05-your-thoughts-mean-a-lot',
          'Your thoughts mean a lot.',
          '3.5 × 2 inch card in English and Simplified Chinese.',
          'Card',
        ],
      ].map(([name, title, note, group]) => ({
        name,
        title,
        note,
        group,
        source: `review-qr-concepts/originals/${name}.png`,
      })),
  },
  {
    id: 'sharing-banners',
    title: 'Link-sharing banners',
    made: '2026-10-16',
    items: async () =>
      [
        [
          '01-good-food-good-mood',
          'Good food. Good mood.',
          'The approved banner, used on every page of the website.',
          'Approved',
        ],
        ['02-from-our-family', 'From our family', 'A family-led alternative.', 'Alternative'],
        [
          '03-good-things-are-rollin',
          'Good things are rollin’',
          'An opening-announcement alternative.',
          'Alternative',
        ],
      ].map(([name, title, note, group]) => ({
        name,
        title,
        note,
        group,
        source: `sharing-banners/originals/${name}.png`,
      })),
  },
  {
    id: 'google-profile',
    title: 'Google Business Profile',
    made: '2026-10-16',
    items: async () =>
      [
        [
          'logo-01-signature',
          'L1 · The signature',
          'Stacked brush lettering and a noodle bowl on red. Selected.',
          'Logo',
        ],
        ['logo-02-mascot', 'L2 · A little Joy', 'The sunglasses mascot in an ivory seal.', 'Logo'],
        [
          'logo-03-delivery',
          'L3 · On a roll',
          'The delivery scooter mascot in a red and ivory badge.',
          'Logo',
        ],
        [
          'cover-01-noodles',
          'C1 · Noodles at heart',
          'A noodle bowl on a wooden table with dumplings. Selected.',
          'Cover',
        ],
        [
          'cover-02-sharing',
          'C2 · Better together',
          'Noodles, dumplings and chicken katsu as a sharing spread.',
          'Cover',
        ],
        [
          'cover-03-takeout',
          'C3 · Good food to go',
          'A red backdrop with a branded bag, noodles and dumplings.',
          'Cover',
        ],
      ].map(([name, title, note, group]) => ({
        name,
        title,
        note,
        group,
        source: `google-business-profile/originals/${name}.png`,
      })),
  },
  {
    id: 'website-directions',
    title: 'Early website directions',
    made: '2026-10-15',
    items: async () => [
      ...(await gallery('hybrid-homepages')).map((item) => ({
        name: `homepage-${slug(item.letter)}-${slug(item.name)}`,
        title: `Homepage ${item.letter} · ${item.name}`,
        note: 'One of three blended homepage directions from the first round.',
        group: 'Homepage',
        source: item.url,
        jobId: item.job_id,
      })),
      ...(await gallery('takeout-menu')).map((item) => ({
        name: `menu-${item.letter}-${slug(item.name)}`,
        title: `Menu ${item.letter} · ${item.name}`,
        note: 'A noodles-first menu page direction. The live menu page grew out of these.',
        group: 'Menu page',
        source: item.url,
        jobId: item.job_id,
      })),
      ...(await gallery('our-story')).map((item) => ({
        name: `story-${item.letter}-${slug(item.name)}`,
        title: `Our story ${item.letter} · ${item.name}`,
        note: 'A direction for the family story page.',
        group: 'Our story',
        source: item.url,
        jobId: item.job_id,
      })),
    ],
  },
];

async function load(source) {
  if (/^https?:/.test(source)) {
    const response = await fetch(source);
    if (!response.ok) throw new Error(`${source}: HTTP ${response.status}`);
    return Buffer.from(await response.arrayBuffer());
  }
  return readFile(path.isAbsolute(source) ? source : path.join(studio, source));
}

const manifest = [];
const queue = [];
for (const collection of collections) {
  const folder = path.join(out, collection.id);
  await mkdir(folder, { recursive: true });
  const entry = { id: collection.id, title: collection.title, made: collection.made, items: [] };
  manifest.push(entry);
  for (const item of await collection.items()) {
    const record = { ...item };
    delete record.source;
    entry.items.push(record);
    queue.push({ item, record, folder, id: collection.id });
  }
}

let cursor = 0;
async function worker() {
  while (cursor < queue.length) {
    const { item, record, folder, id } = queue[cursor++];
    const full = path.join(folder, `${item.name}.webp`);
    const thumb = path.join(folder, `${item.name}-thumb.webp`);
    if (force || !(await exists(full)) || !(await exists(thumb))) {
      const bytes = await load(item.source);
      await sharp(bytes)
        .rotate()
        .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 82, effort: 6 })
        .toFile(full);
      await sharp(bytes)
        .rotate()
        .resize({ width: 640, height: 640, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 76, effort: 6 })
        .toFile(thumb);
      console.log(`Prepared ${id}/${item.name}`);
    }
    const meta = await sharp(full).metadata();
    record.width = meta.width;
    record.height = meta.height;
  }
}
await Promise.all(Array.from({ length: 4 }, worker));

// The rounded icon set: small SVGs, copied as they are.
const iconSource = path.join(studio, 'brand-illustrations', 'rounded-originals');
if (await exists(iconSource)) {
  const folder = path.join(out, 'icons');
  await mkdir(folder, { recursive: true });
  const icons = (await readdir(iconSource)).filter((name) => name.endsWith('.svg')).sort();
  for (const name of icons) await copyFile(path.join(iconSource, name), path.join(folder, name));
  manifest.push({
    id: 'icons',
    title: 'Rounded icon set',
    made: '2026-10-15',
    vector: true,
    items: icons.map((name) => {
      const base = name.replace(/\.svg$/, '');
      const [group, ...rest] = base.split('-');
      const label = rest.join(' ');
      return {
        name: base,
        title: label.charAt(0).toUpperCase() + label.slice(1),
        group: group.charAt(0).toUpperCase() + group.slice(1),
      };
    }),
  });
}

await writeFile(path.join(out, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(
  `brand-library: ${manifest.reduce((n, c) => n + c.items.length, 0)} items in ${manifest.length} collections`,
);
