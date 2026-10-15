import manifest from '../../assets/illustrations.json';

export const illustrationNames = [
  'mascot-wave',
  'mascot-rolls',
  'mascot-wok',
  'mascot-dumplings',
  'mascot-delivery',
  'mascot-takeout',
  'mascot-spicy',
  'mascot-greens',
  'mascot-feast',
  'mascot-thank-you',
  'mascot-noodles',
] as const;
export type IllustrationName = (typeof illustrationNames)[number];
export const illustrations = manifest.map(({ id, title, file, width, height }) => ({
  id: id as IllustrationName,
  title,
  file,
  width,
  height,
}));
export const illustrationByName = Object.fromEntries(
  illustrations.map((illustration) => [illustration.id, illustration]),
) as Record<IllustrationName, (typeof illustrations)[number]>;
