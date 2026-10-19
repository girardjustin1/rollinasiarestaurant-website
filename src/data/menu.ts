import type { HeatLevel } from './heat';

export type CategoryId =
  | 'noodles'
  | 'dumplings'
  | 'rice-bowls'
  | 'crispy-favorites'
  | 'frozen-packs';
export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: CategoryId;
  image: string;
  note?: string;
  concept?: boolean;
  // Visual proposals only, until Joy confirms the recipes. Never an ordering option.
  heatIdea?: { level: HeatLevel; reaction: string };
};
export const categories: { id: CategoryId; name: string; shortName: string; intro: string }[] = [
  {
    id: 'noodles',
    name: 'Noodles',
    shortName: 'Noodles',
    intro: 'The heart of our kitchen. A good bowl makes a good day.',
  },
  {
    id: 'dumplings',
    name: 'Dumplings',
    shortName: 'Dumplings',
    intro: 'Little pockets of comfort, made for passing around.',
  },
  {
    id: 'rice-bowls',
    name: 'Rice bowls',
    shortName: 'Rice bowls',
    intro: 'Something warm. Something comforting. Something to come home to.',
  },
  {
    id: 'crispy-favorites',
    name: 'Crispy favorites',
    shortName: 'Crispy favorites',
    intro: 'For the very satisfying, very crunchy part of your day.',
  },
  {
    id: 'frozen-packs',
    name: 'Frozen dumpling packs',
    shortName: 'Frozen packs',
    intro: 'A little comfort for later. Keep your freezer in a good mood.',
  },
];

// Descriptions are draft editorial copy, not verified recipes or allergen information.
export const menuItems: MenuItem[] = [
  {
    id: 'shaanxi',
    name: 'Shaanxi mixed noodles',
    description: 'A generous bowl of Chinese mixed noodles. Comfort, all tangled up.',
    category: 'noodles',
    image: 'food-01',
    note: 'Noodles first. Always.',
    heatIdea: { level: 2, reaction: 'A little noodle twirl. A little pepper tango.' },
  },
  {
    id: 'zha-jiang-mian',
    name: 'Zha jiang mian',
    description: 'Chinese noodles with a rich, savory sauce. Toss, twirl, enjoy.',
    category: 'noodles',
    image: 'food-10',
    heatIdea: { level: 1, reaction: 'More twirl than tingle. Just a friendly little wiggle.' },
  },
  {
    id: 'pork-dumplings',
    name: 'Pork dumplings',
    description: 'Pork-filled dumplings. A little bite of home.',
    category: 'dumplings',
    image: 'food-03',
  },
  {
    id: 'beef-dumplings',
    name: 'Beef dumplings',
    description: 'Beef-filled dumplings, ready for the middle of the table.',
    category: 'dumplings',
    image: 'food-04',
  },
  {
    id: 'vegetable-dumplings',
    name: 'Vegetable dumplings',
    description: 'A vegetable-filled take on a comfort-food favorite.',
    category: 'dumplings',
    image: 'food-05',
  },
  {
    id: 'bok-choy-dumplings',
    name: 'Bok choy dumplings',
    description: 'Bok choy-filled dumplings. Green goodness, wrapped up.',
    category: 'dumplings',
    image: 'food-06',
  },
  {
    id: 'lu-rou-fan',
    name: 'Lu rou fan with egg',
    description: 'A comforting pork rice bowl, finished with an egg.',
    category: 'rice-bowls',
    image: 'food-09',
  },
  {
    id: 'pork-tonkatsu',
    name: 'Pork tonkatsu',
    description: 'Golden breaded pork cutlet. All about that crunch.',
    category: 'crispy-favorites',
    image: 'food-07',
  },
  {
    id: 'chicken-katsu',
    name: 'Chicken katsu',
    description: 'Golden breaded chicken cutlet. A crispy kind of comfort.',
    category: 'crispy-favorites',
    image: 'food-08',
  },
  {
    id: 'fried-chicken',
    name: 'Fried chicken',
    description: 'Crispy chicken for sharing. Or keeping all to yourself.',
    category: 'crispy-favorites',
    image: 'food-11',
    heatIdea: { level: 3, reaction: 'Crunch, crunch… the peppers have started a conga line.' },
  },
  {
    id: 'frozen-dumplings',
    name: 'Frozen dumpling packs',
    description:
      'Your next cozy meal, tucked away in the freezer. Cook at home and make a moment of it.',
    category: 'frozen-packs',
    image: 'food-02',
  },
];

// Exploration only. These are deliberately excluded from the default customer menu.
export const noodleConcepts: MenuItem[] = [
  {
    id: 'scallion-oil',
    name: 'Scallion-oil noodles',
    description: 'A simple, fragrant scallion-oil noodle concept.',
    category: 'noodles',
    image: 'food-12',
    concept: true,
    heatIdea: { level: 1, reaction: 'Scallions take the lead. This pepper is the backup dancer.' },
  },
  {
    id: 'chili-oil',
    name: 'Chili-oil broad noodles',
    description: 'Broad noodles and a bold chili-oil dressing concept.',
    category: 'noodles',
    image: 'food-13',
    concept: true,
    heatIdea: { level: 'extra-hot', reaction: 'Broad noodles. Big moves. Tiny noodle volcano.' },
  },
  {
    id: 'braised-beef',
    name: 'Braised beef noodles',
    description: 'A warming braised-beef noodle bowl concept.',
    category: 'noodles',
    image: 'food-14',
    concept: true,
    heatIdea: { level: 2, reaction: 'A cozy bowl with a cheeky little kick.' },
  },
  {
    id: 'mushroom-bok-choy',
    name: 'Mushroom & bok choy noodles',
    description: 'A mushroom and greens noodle concept.',
    category: 'noodles',
    image: 'food-15',
    concept: true,
  },
  {
    id: 'ginger-chicken',
    name: 'Ginger-scallion chicken noodles',
    description: 'A fragrant chicken noodle concept.',
    category: 'noodles',
    image: 'food-16',
    concept: true,
  },
];

export function filterMenu(items: MenuItem[], query: string, localized?: (text: string) => string) {
  const normalized = query.trim().toLocaleLowerCase();
  return items.filter((item) =>
    `${item.name} ${item.description} ${localized?.(item.name) ?? ''} ${localized?.(item.description) ?? ''}`
      .toLocaleLowerCase()
      .includes(normalized),
  );
}
