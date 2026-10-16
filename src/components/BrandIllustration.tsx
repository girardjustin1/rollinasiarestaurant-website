import { useLocale } from '../i18n';
import type { ImgHTMLAttributes } from 'react';
import { illustrationByName, type IllustrationName } from '../data/illustrations';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> & {
  name: IllustrationName;
  alt: string;
};

export function BrandIllustration({ name, alt, ...props }: Props) {
  const { t } = useLocale();
  const illustration = illustrationByName[name];
  return (
    <img
      src={illustration.file}
      alt={t(alt)}
      width={illustration.width}
      height={illustration.height}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
}
