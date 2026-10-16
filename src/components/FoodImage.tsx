import { useLocale } from '../i18n';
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
      srcSet={`/images/${image}-small.webp 640w, /images/${image}.webp 1600w`}
      sizes={sizes}
      alt={t(alt)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
    />
  );
}
