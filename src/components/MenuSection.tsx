import { useLocale } from '../i18n';
import type { MenuItem, categories } from '../data/menu';
import { BrandIcon } from './BrandIcon';
import { FoodImage } from './FoodImage';
import { HeatIndicator } from './HeatIndicator';
export function MenuItemCard({
  item,
  featured = false,
  onView,
}: {
  item: MenuItem;
  featured?: boolean;
  onView: (item: MenuItem) => void;
}) {
  const { t } = useLocale();
  return (
    <article id={item.id} className={`menu-item ${featured ? 'menu-item--featured' : ''}`}>
      <button
        className="menu-item-photo"
        onClick={() => onView(item)}
        aria-label={t('View {name} image', { name: t(item.name) })}
      >
        <FoodImage
          image={item.image}
          alt={t('{name} in Rollin’ Asia takeout packaging', { name: t(item.name) })}
          sizes={
            featured
              ? '(max-width: 700px) calc(100vw - 48px), 35vw'
              : '(max-width: 700px) 120px, 180px'
          }
        />
        <span className="photo-open" aria-hidden="true">
          <BrandIcon name="arrow-up-right" className="ui-icon" />
        </span>
      </button>
      <div className="menu-item-copy">
        {(item.note || item.concept) && (
          <p className="item-note">{t(item.concept ? 'EXPLORATION · CONCEPT DISH' : item.note)}</p>
        )}
        <h3>{t(item.name)}</h3>
        <p>{t(item.description)}</p>
        {item.heatIdea && (
          <HeatIndicator
            level={item.heatIdea.level}
            reaction={t(item.heatIdea.reaction)}
            dish={item.name}
            suggested
          />
        )}
        <button className="text-link" onClick={() => onView(item)}>
          {t('Take a closer look ')}
          <BrandIcon name="arrow" />
        </button>
      </div>
    </article>
  );
}
export function MenuSection({
  category,
  items,
  onView,
}: {
  category: (typeof categories)[number];
  items: MenuItem[];
  onView: (item: MenuItem) => void;
}) {
  const { t } = useLocale();
  return (
    <section
      id={category.id}
      className={`menu-section ${category.id === 'noodles' ? 'menu-section--noodles' : ''}`}
      aria-labelledby={`${category.id}-title`}
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            {t(category.id === 'noodles' ? 'THE MAIN EVENT' : 'A LITTLE MORE COMFORT')}
          </p>
          <h2 id={`${category.id}-title`}>{t(category.name)}</h2>
        </div>
        <span
          className="section-count"
          aria-label={t(items.length === 1 ? '{count} dish' : '{count} dishes', {
            count: items.length,
          })}
        >
          {t(String(items.length).padStart(2, '0'))}
        </span>
      </div>
      <p className="section-intro">{t(category.intro)}</p>
      <div className={category.id === 'noodles' ? 'noodle-grid' : 'menu-list'}>
        {items.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            featured={category.id === 'noodles'}
            onView={onView}
          />
        ))}
      </div>
    </section>
  );
}
