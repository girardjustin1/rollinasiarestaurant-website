import { useLocale } from '../i18n';
// Widths produced by scripts/prepare-assets.mjs and scripts/image-sizes.mjs.
export const foodImageSizes = [
  ['-tiny', 240],
  ['-thumb', 400],
  ['-small', 640],
  ['-medium', 960],
  ['', 1600],
] as const;
type Props = { image: string; alt: string; className?: string; eager?: boolean; sizes?: string };
export function FoodImage({
  image,
  alt,
  className,
  eager = false,
  sizes = '(max-width: 700px) 100vw, 50vw',
}: Props) {
  const { t } = useLocale();
  return (
    <img
      className={className}
      src={`/images/${image}.webp`}
      srcSet={foodImageSizes
        .map(([suffix, width]) => `/images/${image}${suffix}.webp ${width}w`)
        .join(', ')}
      sizes={sizes}
      alt={t(alt)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
    />
  );
}
