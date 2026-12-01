// Saves every TV menu board screen as a 1920 × 1080 PNG, ready to load onto a TV or
// a signage player. Needs Storybook running (npm run storybook) and Google Chrome.
//   npm run tv:export                         → tv-menu-boards/*.png
//   npm run tv:export -- --prices             → the same, with the price slots drawn
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(repo, 'tv-menu-boards');
const chrome =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const storybook = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6006';
const slots = process.argv.includes('--prices') ? '&args=priceSlots:!true' : '';

const screens = [
  ['two-screen-1', 'two-screens-1-noodles-and-rice-bowls'],
  ['two-screen-2', 'two-screens-2-dumplings-crispy-and-frozen'],
  ['three-screen-1', 'three-screens-1-noodles'],
  ['three-screen-2', 'three-screens-2-dumplings-and-rice-bowls'],
  ['three-screen-3', 'three-screens-3-crispy-and-frozen'],
];

mkdirSync(out, { recursive: true });
for (const [story, name] of screens) {
  const file = path.join(out, `${name}${slots ? '-price-slots' : ''}.png`);
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--window-size=1920,1080',
      '--virtual-time-budget=8000',
      `--screenshot=${file}`,
      `${storybook}/iframe.html?id=menus-signage-tv-menu-boards--${story}&viewMode=story${slots}`,
    ],
    { stdio: 'ignore' },
  );
  console.log(`Saved ${path.relative(repo, file)}`);
}
