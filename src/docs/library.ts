import manifest from '../../brand-library/manifest.json';

// The brand library: every consolidated image, grouped into collections.
// brand-library/ is served at ./library by Storybook only; the website never ships it.
export type LibraryItem = {
  name: string;
  title: string;
  note?: string;
  detail?: string;
  group?: string;
  concept?: boolean;
  jobId?: string;
  width?: number;
  height?: number;
};
export type LibraryCollection = {
  id: string;
  title: string;
  made: string;
  vector?: boolean;
  items: LibraryItem[];
};

export const library = manifest as LibraryCollection[];

export function collection(id: string): LibraryCollection {
  const found = library.find((entry) => entry.id === id);
  if (!found) throw new Error(`No brand-library collection named ${id}`);
  return found;
}

// Relative on purpose, so the built Storybook works from any folder it is hosted in.
export const libraryUrl = (collectionId: string, name: string, size: 'full' | 'thumb' = 'full') =>
  `./library/${collectionId}/${name}${size === 'thumb' ? '-thumb' : ''}.webp`;
export const iconUrl = (name: string) => `./library/icons/${name}.svg`;

export const libraryCount = library.reduce((total, entry) => total + entry.items.length, 0);
