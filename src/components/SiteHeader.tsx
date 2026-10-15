import { useEffect, useRef } from 'react';
import { BrandIcon } from './BrandIcon';
import { OrderPartners } from './OrderPartners';
import { BrandIllustration } from './BrandIllustration';

const links = [
  { label: 'Home', href: '/home' },
  { label: 'The menu', href: '/menu' },
  { label: 'Our story', href: '/our-story' },
];
export function SiteHeader({ page = 'menu' }: { page?: 'menu' | 'home' | 'story' }) {
  const dialog = useRef<HTMLDialogElement>(null);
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
      <header className="site-header">
        <div className="announcement">
          <span>
            <BrandIcon name="noodles" /> GOOD FOOD. GOOD MOOD.
          </span>
          <span className="announcement-right">Chinese comfort food. Made with Joy.</span>
        </div>
        <div className="header-main">
          <nav aria-label="Main navigation" className="desktop-nav">
            {links.slice(0, 2).map((link) => (
              <a
                key={link.href}
                aria-current={
                  page === (link.href === '/menu' ? 'menu' : 'home') ? 'page' : undefined
                }
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a className="brand-logo" href="/home" aria-label="Rollin’ Asia home">
            <img src="/brand/logo-english.svg" alt="Rollin’ Asia" width="200" height="65" />
          </a>
          <nav aria-label="More navigation" className="desktop-nav desktop-nav--right">
            <a href="/our-story" aria-current={page === 'story' ? 'page' : undefined}>
              Our story
            </a>
            <a href="#delivery">
              Take it home <span aria-hidden="true">↗</span>
            </a>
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
      <dialog ref={dialog} className="navigation-dialog" aria-label="Navigation">
        <div className="navigation-dialog-top">
          <img src="/brand/logo-english.svg" alt="Rollin’ Asia" />
          <button
            className="icon-button"
            aria-label="Close navigation"
            onClick={() => dialog.current?.close()}
          >
            <BrandIcon name="close" />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => dialog.current?.close()}>
              {link.label}
            </a>
          ))}
        </nav>
        <p className="eyebrow">A LITTLE JOY IN EVERY BOWL</p>
        <BrandIllustration
          className="nav-mascot"
          name="mascot-noodles"
          alt="Our noodle-loving mascot"
        />
        <div className="navigation-dialog-bottom">
          <p>Bring a little Joy home.</p>
          <OrderPartners />
        </div>
      </dialog>
    </>
  );
}
