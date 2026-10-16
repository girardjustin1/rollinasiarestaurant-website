import { useLocale } from '../i18n';
import { useEffect, useRef } from 'react';
import { BrandIcon } from './BrandIcon';
import { BrandIllustration } from './BrandIllustration';
import { InstagramLink } from './InstagramLink';
import { siteLinks, type SitePage } from '../data/navigation';
import { ScrollActionBar } from './ScrollActionBar';
import { OpeningAnnouncement } from './OpeningAnnouncement';
import { RotatingAnnouncement } from './RotatingAnnouncement';
import { LanguageSwitch } from './LanguageSwitch';

export function SiteHeader({
  page = 'menu',
  motion = 'auto',
}: {
  page?: SitePage;
  motion?: 'auto' | 'off';
}) {
  const { t } = useLocale();
  const dialog = useRef<HTMLDialogElement>(null);
  const storyTheme = page === 'story';
  const logoSrc = storyTheme ? '/brand/logo-english-cream.svg' : '/brand/logo-english.svg';
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const observer = new MutationObserver(() => {
      document.body.classList.toggle('dialog-open', element.open);
    });
    observer.observe(element, { attributes: true, attributeFilter: ['open'] });
    return () => {
      observer.disconnect();
      document.body.classList.remove('dialog-open');
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        {t('Skip to content')}
      </a>
      <OpeningAnnouncement />
      <header className={`site-header${storyTheme ? ' site-header--story' : ''}`}>
        <div className="announcement">
          <RotatingAnnouncement motion={motion} />
          <LanguageSwitch />
        </div>
        <div className="header-main">
          <nav aria-label={t('Main navigation')} className="desktop-nav">
            {siteLinks.slice(0, 2).map((link) => (
              <a
                key={link.href}
                aria-current={page === link.page ? 'page' : undefined}
                href={link.href}
              >
                {t(link.label)}
              </a>
            ))}
          </nav>
          <a className="brand-logo" href="/" aria-label={t('Rollin’ Asia home')}>
            <img src={logoSrc} alt={t('Rollin’ Asia')} width="200" height="65" />
          </a>
          <nav aria-label={t('More navigation')} className="desktop-nav desktop-nav--right">
            <a href="/our-story" aria-current={page === 'story' ? 'page' : undefined}>
              {t('Our story')}
            </a>
            <InstagramLink />
          </nav>
          <button
            className="mobile-menu-toggle icon-button"
            aria-label={t('Open navigation')}
            onClick={() => dialog.current?.showModal()}
          >
            <BrandIcon name="menu" />
          </button>
        </div>
      </header>
      <dialog
        ref={dialog}
        className={`navigation-dialog${storyTheme ? ' navigation-dialog--story' : ''}`}
        aria-label={t('Navigation')}
      >
        <div className="navigation-dialog-top">
          <img src={logoSrc} alt={t('Rollin’ Asia')} />
          <button
            className="icon-button"
            aria-label={t('Close navigation')}
            onClick={() => dialog.current?.close()}
          >
            <BrandIcon name="close" />
          </button>
        </div>
        <nav aria-label={t('Mobile navigation')}>
          {siteLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={page === link.page ? 'page' : undefined}
              onClick={() => dialog.current?.close()}
            >
              {t(link.label)}
            </a>
          ))}
          <InstagramLink onClick={() => dialog.current?.close()} />
        </nav>
        <p className="eyebrow">{t('A LITTLE JOY IN EVERY BOWL')}</p>
        <BrandIllustration
          className="nav-mascot"
          name="mascot-noodles"
          alt={t('Our noodle-loving mascot')}
        />
        <div className="navigation-dialog-bottom">
          <p>{t('Good food. Good company.')}</p>
          <p className="navigation-instagram-handle">{t('@rolling_asia_woburn')}</p>
        </div>
      </dialog>
      {page !== 'menu' ? <ScrollActionBar motion={motion} /> : null}
    </>
  );
}
