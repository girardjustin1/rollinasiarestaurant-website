import { translate, useLocale } from '../i18n';
import { Fragment, useEffect, useRef, useState } from 'react';
import {
  categories,
  filterMenu,
  menuItems,
  noodleConcepts,
  type CategoryId,
  type MenuItem,
} from '../data/menu';
import { BrandIcon } from '../components/BrandIcon';
import { SiteHeader } from '../components/SiteHeader';
import { CategoryNav } from '../components/CategoryNav';
import { MenuHero } from '../components/MenuHero';
import { DietaryGuide } from '../components/DietaryGuide';
import { MenuSection } from '../components/MenuSection';
import { PhotoDialog } from '../components/PhotoDialog';
import { FoodImage } from '../components/FoodImage';
import { TakeoutBand } from '../components/TakeoutBand';
import { SiteFooter } from '../components/SiteFooter';
import { BrandIllustration } from '../components/BrandIllustration';
import { DumplingMascot } from '../components/DumplingMascot';
import { GoogleReviewPrompt } from '../components/GoogleReviewPrompt';
import { business } from '../data/business';
import { useDocumentTitle } from '../lib/client';
import { pageMetadata } from '../data/pages';

export function MenuPage({
  includeConcepts = false,
  initialQuery = '',
}: {
  includeConcepts?: boolean;
  initialQuery?: string;
}) {
  const { t } = useLocale();
  useDocumentTitle(pageMetadata.menu.title);
  const [query, setQuery] = useState(initialQuery);
  const [active, setActive] = useState<CategoryId>('noodles');
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const pendingCategory = useRef<CategoryId | null>(null);
  const allItems = includeConcepts ? [...menuItems, ...noodleConcepts] : menuItems;
  const filtered = filterMenu(allItems, query, (value) => translate(value, 'zh-CN'));
  useEffect(() => {
    // Incoming catering links can arrive before React has mounted the menu sections.
    const section = window.location.hash.slice(1);
    if (categories.some((category) => category.id === section)) {
      document.getElementById(section)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }, []);
  useEffect(() => {
    if (pendingCategory.current) {
      document
        .getElementById(pendingCategory.current)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      pendingCategory.current = null;
    }
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id as CategoryId);
      },
      { rootMargin: '-180px 0px -50% 0px', threshold: 0 },
    );
    document.querySelectorAll('.menu-section').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [query, includeConcepts]);
  function goToCategory(id: CategoryId) {
    setActive(id);
    if (query) {
      pendingCategory.current = id;
      setQuery('');
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <CategoryNav active={active} onSelect={goToCategory} />
        <MenuHero />
        <div className="menu-layout">
          <aside className="quick-access">
            <div className="quick-access-inner">
              <p className="eyebrow">{t('QUICK ACCESS')}</p>
              <h2>{t('The menu')}</h2>
              <nav aria-label={t('Jump to a menu section')}>
                {categories.map((category) => (
                  <a
                    key={category.id}
                    href={`#${category.id}`}
                    className={active === category.id ? 'is-active' : ''}
                    onClick={(event) => {
                      event.preventDefault();
                      goToCategory(category.id);
                    }}
                  >
                    <span>{t(category.name)}</span>
                    <span>
                      {t(filtered.filter((item) => item.category === category.id).length)}
                    </span>
                  </a>
                ))}
              </nav>
              <DumplingMascot alt={t('Our mascot hugging a dumpling')} className="sidebar-mascot" />
              <p className="sidebar-tagline">
                {t('Little things.')}
                <br />
                <em>{t('Big happy.')}</em>
              </p>
            </div>
          </aside>
          <div className="menu-content">
            <div className="mobile-quick-access">
              <label htmlFor="quick-category">
                <span className="eyebrow">{t('QUICK ACCESS')}</span>
                <select
                  id="quick-category"
                  value={active}
                  onChange={(event) => goToCategory(event.target.value as CategoryId)}
                >
                  {categories.map((category) => (
                    <option value={category.id} key={category.id}>
                      {t(category.name)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="menu-intro">
              <p>
                {t(
                  'Explore the Rollin’ Asia menu, from zha jiang mian and dumplings to lu rou fan with egg and chicken katsu. Find us at 486 Main Street in Woburn.',
                )}
              </p>
              {business.directionsUrl && (
                <a
                  className="text-link"
                  href={business.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('Get directions')}
                  <span aria-hidden="true">
                    <BrandIcon name="arrow-up-right" className="ui-icon" />
                  </span>
                  <span className="sr-only">{t(' (opens in a new tab)')}</span>
                </a>
              )}
            </div>
            <div className="menu-tools">
              <div>
                <p className="eyebrow">{t('FIND YOUR NEXT FAVORITE')}</p>
                <p>
                  {t('Made for sharing.')}
                  <br />
                  <em>{t('Or a very good lunch for one.')}</em>
                </p>
              </div>
              <label className="menu-search">
                <BrandIcon name="search" />
                <span className="sr-only">{t('Search the menu')}</span>
                <input
                  type="search"
                  placeholder={t('Find a dish…')}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                {query && (
                  <button
                    className="icon-button"
                    onClick={() => setQuery('')}
                    aria-label={t('Clear search')}
                  >
                    <BrandIcon name="close" />
                  </button>
                )}
              </label>
            </div>
            <div className="menu-notice">
              <p>{t('Browse here. Order with our delivery partners.')}</p>
              <p>
                {t(
                  'See delivery apps for current prices and availability. Food images are illustrative mockups.',
                )}
              </p>
              <p>
                {t('Heat ideas are design suggestions. Joy will confirm each dish’s spice level.')}
              </p>
            </div>
            {includeConcepts && (
              <div className="concept-notice">
                {t(
                  'Design exploration: includes five proposed noodle dishes. These are not confirmed menu additions.',
                )}
              </div>
            )}
            <DietaryGuide />
            <div className="search-status sr-only" role="status">
              {t(query ? '{count} dishes found for {query}' : '{count} dishes on the menu', {
                count: filtered.length,
                query,
              })}
            </div>
            {filtered.length ? (
              categories.map((category) => {
                const items = filtered.filter((item) => item.category === category.id);
                if (!items.length) return null;
                return (
                  <Fragment key={category.id}>
                    <MenuSection category={category} items={items} onView={setSelected} />
                    {category.id === 'noodles' && !query && (
                      <figure className="menu-photo-break">
                        <FoodImage
                          image="campaign-10"
                          alt={t(
                            'Chopsticks lifting a pan-fried dumpling from a Rollin’ Asia takeout box, with dipping sauce',
                          )}
                        />
                        <figcaption>{t('A little bite. A lot of happy.')}</figcaption>
                      </figure>
                    )}
                  </Fragment>
                );
              })
            ) : (
              <div className="empty-state">
                <BrandIcon name="noodles" />
                <h2>{t('No noodles by that name.')}</h2>
                <p>{t('Try “dumplings,” “chicken,” or something else you’re craving.')}</p>
                <button className="button" onClick={() => setQuery('')}>
                  {t('See the whole menu')}
                </button>
              </div>
            )}
            <div className="menu-closing">
              <BrandIllustration
                name="mascot-thank-you"
                alt={t('Our smiling mascot saying thank you')}
              />
              <div>
                <p className="eyebrow">{t('FROM JOY, WITH LOVE')}</p>
                <h2>
                  {t('More than a meal.')}
                  <br />
                  <em>{t('A little feeling of home.')}</em>
                </h2>
                <div className="menu-closing-links">
                  <a className="text-link" href="/our-story">
                    {t('Meet our family')}
                    <BrandIcon name="arrow" />
                  </a>
                  <a className="text-link" href="/catering">
                    {t('Explore catering')}
                    <BrandIcon name="arrow" />
                  </a>
                </div>
              </div>
            </div>
            <GoogleReviewPrompt placement="menu" />
          </div>
        </div>
        <TakeoutBand />
      </main>
      <SiteFooter />
      <PhotoDialog item={selected} onClose={() => setSelected(null)} />
    </>
  );
}
