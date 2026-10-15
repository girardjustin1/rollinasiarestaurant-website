import { useEffect, useRef } from 'react';
import { categories, type CategoryId } from '../data/menu';
import { BrandIcon } from './BrandIcon';

export function CategoryNav({
  active = 'noodles',
  onSelect,
  motion = 'auto',
}: {
  active?: CategoryId;
  onSelect?: (id: CategoryId) => void;
  motion?: 'auto' | 'off';
}) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = track.current?.querySelector<HTMLAnchorElement>(`[href="#${active}"]`);
    if (element && track.current && track.current.scrollWidth > track.current.clientWidth) {
      track.current.scrollTo({
        left:
          element.offsetLeft -
          track.current.offsetLeft -
          (track.current.clientWidth - element.clientWidth) / 2,
        behavior: 'smooth',
      });
    }
  }, [active]);
  return (
    <div className="category-sticky">
      <div className="service-note">
        <span className="status-dot" /> MADE FOR TAKEOUT{' '}
        <span className="service-note-divider">/</span> GOOD ANYWHERE
      </div>
      <nav className="category-nav" aria-label="Menu categories" data-motion={motion}>
        <button
          className="category-arrow icon-button"
          aria-label="Previous categories"
          onClick={() => track.current?.scrollBy({ left: -240, behavior: 'smooth' })}
        >
          ‹
        </button>
        <div className="category-track" ref={track}>
          {categories.map((category) => (
            <a
              key={category.id}
              className={active === category.id ? 'category-link is-active' : 'category-link'}
              href={`#${category.id}`}
              aria-current={active === category.id ? 'location' : undefined}
              onClick={(event) => {
                if (onSelect) {
                  event.preventDefault();
                  onSelect(category.id);
                }
              }}
            >
              <BrandIcon name={category.id} className="category-icon" />
              <span>{category.shortName}</span>
              <span className="category-dot" />
            </a>
          ))}
        </div>
        <button
          className="category-arrow icon-button"
          aria-label="Next categories"
          onClick={() => track.current?.scrollBy({ left: 240, behavior: 'smooth' })}
        >
          ›
        </button>
      </nav>
    </div>
  );
}
