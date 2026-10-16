import { useEffect, useRef } from 'react';
import { BrandIcon } from './BrandIcon';
import { BrandIllustration } from './BrandIllustration';
import { InstagramLink } from './InstagramLink';
import { siteLinks, type SitePage } from '../data/navigation';
import { ScrollActionBar } from './ScrollActionBar';
import { OpeningAnnouncement } from './OpeningAnnouncement';

export function SiteHeader({
  page = 'menu',
  motion = 'auto',
}: {
  page?: SitePage;
  motion?: 'auto' | 'off';
}) {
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
        Skip to content
      </a>
      <OpeningAnnouncement />
      <header className={`site-header${storyTheme ? ' site-header--story' : ''}`}>
        <div className="announcement">
          <span>
            <BrandIcon name="noodles" /> GOOD FOOD. GOOD MOOD.
          </span>
          <span className="announcement-right">Chinese comfort food. Made with Joy.</span>
        </div>
        <div className="header-main">
          <nav aria-label="Main navigation" className="desktop-nav">
            {siteLinks.slice(0, 2).map((link) => (
              <a
                key={link.href}
                aria-current={page === link.page ? 'page' : undefined}
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a className="brand-logo" href="/" aria-label="Rollin’ Asia home">
            <img src={logoSrc} alt="Rollin’ Asia" width="200" height="65" />
          </a>
          <nav aria-label="More navigation" className="desktop-nav desktop-nav--right">
            <a href="/our-story" aria-current={page === 'story' ? 'page' : undefined}>
              Our story
            </a>
            <InstagramLink />
          </nav>
          <button
            className="mobile-menu-toggle icon-button"
            aria-label="Open navigation"
            onClick={() => dialog.current?.showModal()}
          >
            <BrandIcon name="menu" />
          </button>
        </div>
      </header>
      <dialog
        ref={dialog}
        className={`navigation-dialog${storyTheme ? ' navigation-dialog--story' : ''}`}
        aria-label="Navigation"
      >
        <div className="navigation-dialog-top">
          <img src={logoSrc} alt="Rollin’ Asia" />
          <button
            className="icon-button"
            aria-label="Close navigation"
            onClick={() => dialog.current?.close()}
          >
            <BrandIcon name="close" />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {siteLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={page === link.page ? 'page' : undefined}
              onClick={() => dialog.current?.close()}
            >
              {link.label}
            </a>
          ))}
          <InstagramLink onClick={() => dialog.current?.close()} />
        </nav>
        <p className="eyebrow">A LITTLE JOY IN EVERY BOWL</p>
        <BrandIllustration
          className="nav-mascot"
          name="mascot-noodles"
          alt="Our noodle-loving mascot"
        />
        <div className="navigation-dialog-bottom">
          <p>Good food. Good company.</p>
          <p className="navigation-instagram-handle">@rolling_asia_woburn</p>
        </div>
      </dialog>
      {page !== 'menu' ? <ScrollActionBar motion={motion} /> : null}
    </>
  );
}
