import { BrandIcon } from './BrandIcon';
import { useLocale } from '../i18n';
import type { AnchorHTMLAttributes } from 'react';
import { instagramUrl } from '../data/navigation';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'>;

export function InstagramLink({ children = 'Follow us', className = '', ...props }: Props) {
  const { t } = useLocale();
  return (
    <a
      {...props}
      className={`instagram-link ${className}`}
      href={instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {t(children)}{' '}
      <span aria-hidden="true">
        <BrandIcon name="arrow-up-right" className="ui-icon" />
      </span>
      <span className="sr-only"> {t(' (opens in a new tab)')}</span>
    </a>
  );
}
