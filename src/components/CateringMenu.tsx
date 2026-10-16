import { useLocale } from '../i18n';
import { BrandIcon } from './BrandIcon';
import { FoodImage } from './FoodImage';
import { HeatIndicator } from './HeatIndicator';
import {
  cateringContact,
  cateringEmailHref,
  cateringGroups,
  cateringPrice,
} from '../data/catering';

export function CateringMenu({ motion = 'auto' }: { motion?: 'auto' | 'off' }) {
  const { t } = useLocale();
  return (
    <section className="catering-menu" id="catering-menu" aria-labelledby="catering-menu-title">
      <div className="catering-menu-heading">
        <div>
          <p className="eyebrow">{t('GOOD FOOD. BY THE TRAY.')}</p>
          <h2 id="catering-menu-title">
            {t('A bigger helping')}
            <br />
            <em>{t('of happiness.')}</em>
          </h2>
          <p>
            {t(
              'Build your spread with shareable favorites, fresh salads, and something good for everyone.',
            )}
          </p>
        </div>
        <aside className="catering-notice" aria-label={t('Catering advance notice')}>
          <img src="/icons/rounded/service-catering.svg" alt="" width="56" height="56" />
          <strong>{t('A little planning. A lot of Joy.')}</strong>
          <p>
            {t('Please submit catering orders at least')}
            {t(' ')}
            <b>
              {cateringContact.advanceDays} {t(' days in advance.')}
            </b>
          </p>
          <a className="text-link" href={cateringEmailHref}>
            {t('Let’s plan your spread ')}
            <BrandIcon name="arrow" />
          </a>
        </aside>
      </div>

      <nav className="catering-menu-nav" aria-label={t('Catering menu categories')}>
        <a href="#catering-noodles" data-icon-motion={motion}>
          <BrandIcon name="noodles" className="category-icon" />
          {t('Noodles')}
        </a>
        <a href="#catering-appetizers" data-icon-motion={motion}>
          <BrandIcon name="dumplings" className="category-icon" />
          {t('Appetizers')}
        </a>
        <a href="#catering-entrees" data-icon-motion={motion}>
          <BrandIcon name="crispy-favorites" className="category-icon" />
          {t('Entrées')}
        </a>
        <a href="#catering-sides" data-icon-motion={motion}>
          <BrandIcon name="rice-bowls" className="category-icon" />
          {t('For the table')}
        </a>
      </nav>

      <section
        className="catering-noodle-feature"
        id="catering-noodles"
        aria-labelledby="catering-noodles-title"
      >
        <FoodImage
          image="catering-noodles"
          alt={t(
            'Illustrative catering pans of Shaanxi mixed noodles and Zha jiang mian, with a generous noodle lift',
          )}
          sizes="(max-width: 760px) 100vw, 55vw"
        />
        <div>
          <p className="eyebrow">{t('NOODLES AT THE CENTER. ALWAYS.')}</p>
          <h3 id="catering-noodles-title">
            {t('More noodles.')}
            <br />
            <em>{t('More good moods.')}</em>
          </h3>
          <p>{t('Let’s build your gathering around the heart of our kitchen.')}</p>
          <ul>
            <li>{t('Shaanxi mixed noodles')}</li>
            <li>{t('Zha jiang mian')}</li>
          </ul>
          <p className="catering-noodle-note">
            {t(
              'Ask us about catering portions. Tray sizes and pricing are confirmed with your inquiry.',
            )}
          </p>
          <a className="text-link" href={cateringEmailHref}>
            {t('Talk noodle trays ')}
            <BrandIcon name="arrow" />
          </a>
        </div>
      </section>

      {cateringGroups.map((group) => (
        <section
          className="catering-menu-group"
          id={`catering-${group.id}`}
          key={group.id}
          aria-labelledby={`catering-${group.id}-title`}
        >
          <header>
            <div>
              <p className="eyebrow">{t('MADE FOR SHARING')}</p>
              <h3 id={`catering-${group.id}-title`}>{t(group.name)}</h3>
              <p>{t(group.intro)}</p>
            </div>
            <span
              className="catering-dish-count"
              aria-label={t(group.dishes.length === 1 ? '{count} dish' : '{count} dishes', {
                count: group.dishes.length,
              })}
            >
              {t(String(group.dishes.length).padStart(2, '0'))}
            </span>
          </header>
          {group.image && (
            <FoodImage
              image={group.image}
              alt={t(group.imageAlt ?? '')}
              className="catering-group-photo"
              sizes="90vw"
            />
          )}
          <div className="catering-dish-list">
            {group.dishes.map((dish) => (
              <article
                className="catering-dish"
                key={dish.id}
                aria-labelledby={`catering-dish-${dish.id}`}
              >
                <div className="catering-dish-copy">
                  <h4 id={`catering-dish-${dish.id}`}>{t(dish.name)}</h4>
                  {dish.description && <p>{t(dish.description)}</p>}
                  {dish.chiliCount && (
                    <HeatIndicator level={dish.chiliCount} dish={dish.name} motion={motion} />
                  )}
                </div>
                <dl
                  className="catering-portions"
                  aria-label={t('{name} portions and prices', { name: t(dish.name) })}
                >
                  {dish.portions.map((portion) => (
                    <div key={portion.label}>
                      <dt>{t(portion.label)}</dt>
                      <dd>{cateringPrice(portion.price)}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>
      ))}
      <div className="catering-menu-footnote">
        <p>
          {t(
            'Tell us your guest count and we’ll help you choose quantities. Please share allergies and dietary needs when you inquire.',
          )}
        </p>
        <p>{t('All prices in USD. Food and packaging imagery is illustrative.')}</p>
      </div>
    </section>
  );
}
