import type { AnchorHTMLAttributes } from 'react';
import { instagramUrl } from '../data/navigation';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel'>;

export function InstagramLink({ children = 'Follow us', className = '', ...props }: Props) {
  return (
    <a
      {...props}
      className={`instagram-link ${className}`}
      href={instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children} <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
