import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { foodImageSizes } from '../components/FoodImage';
import { menuItems, noodleConcepts } from '../data/menu';

const files = new Set(readdirSync(resolve('public/images')));
const photos = [...files]
  .filter((name) => name.endsWith('-small.webp'))
  .map((name) => name.slice(0, -'-small.webp'.length));

describe('photo sizes', () => {
  it.each(photos)('%s has every width the photo component offers', (photo) => {
    for (const [suffix] of foodImageSizes) expect(files).toContain(`${photo}${suffix}.webp`);
  });

  it('covers every menu photo', () => {
    for (const item of [...menuItems, ...noodleConcepts]) expect(photos).toContain(item.image);
  });
});
