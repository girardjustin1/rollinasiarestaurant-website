import { useLocale } from '../i18n';
import { useEffect, useRef } from 'react';
import { categories, type CategoryId } from '../data/menu';
import { BrandIcon } from './BrandIcon';

function alignCategory(container: HTMLDivElement | null, id: CategoryId, motion: 'auto' | 'off') {
  const element = container?.querySelector<HTMLAnchorElement>(`[href="#${id}"]`);
  if (!container || !element || container.scrollWidth <= container.clientWidth) return;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  container.scrollTo({
    left: element.offsetLeft,
    behavior: motion === 'off' || reducedMotion ? 'instant' : 'smooth',
  });
}

export function CategoryNav({
  active = 'noodles',
  onSelect,
  motion = 'auto',
}: {
  active?: CategoryId;
  onSelect?: (id: CategoryId) => void;
  motion?: 'auto' | 'off';
}) {
  const { t } = useLocale();
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    alignCategory(track.current, active, motion);
  }, [active, motion]);
  return (
    <div className="category-sticky">
      <div className="service-note">
        <span className="status-dot" /> {t(' MADE FOR TAKEOUT')}
        {t(' ')}
        <span className="service-note-divider">/</span> {t(' GOOD ANYWHERE')}
      </div>
      <nav className="category-nav" aria-label={t('Menu categories')} data-motion={motion}>
        <button
          className="category-arrow icon-button"
          aria-label={t('Previous categories')}
          onClick={() => track.current?.scrollBy({ left: -240, behavior: 'smooth' })}
        >
          <BrandIcon name="chevron-left" className="ui-icon" />
        </button>
        <div className="category-track" ref={track}>
          {categories.map((category) => (
            <a
              key={category.id}
              className={active === category.id ? 'category-link is-active' : 'category-link'}
              data-icon-motion={motion}
              href={`#${category.id}`}
              aria-current={active === category.id ? 'location' : undefined}
              onClick={(event) => {
                alignCategory(track.current, category.id, motion);
                if (onSelect) {
                  event.preventDefault();
                  onSelect(category.id);
                }
              }}
            >
              <BrandIcon name={category.id} className="category-icon" />
              <span>{t(category.shortName)}</span>
              <span className="category-dot" />
            </a>
          ))}
        </div>
        <button
          className="category-arrow icon-button"
          aria-label={t('Next categories')}
          onClick={() => track.current?.scrollBy({ left: 240, behavior: 'smooth' })}
        >
          <BrandIcon name="chevron-right" className="ui-icon" />
        </button>
      </nav>
    </div>
  );
}
