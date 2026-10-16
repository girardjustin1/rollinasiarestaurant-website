import { business, type Business } from '../data/business';
import { HoursCard } from './HoursCard';
import { NoodleRibbon } from './MenuHero';
import { InstagramLink } from './InstagramLink';
import { siteLinks } from '../data/navigation';
import { NewsletterBand, type NewsletterSubscribe } from './NewsletterBand';
export function SiteFooter({
  details = business,
  motion = 'auto',
  onNewsletterSubscribe,
}: {
  details?: Business;
  motion?: 'auto' | 'off';
  onNewsletterSubscribe?: NewsletterSubscribe;
}) {
  return (
    <>
      <NewsletterBand motion={motion} onSubscribe={onNewsletterSubscribe} />
      <footer className="site-footer" id="contact">
        <HoursCard details={details} />
        <div className="footer-main">
          <div className="footer-contacts">
            <div>
              <p className="eyebrow">FIND US</p>
              <p>{details.address ?? 'Location details coming soon'}</p>
            </div>
            <div>
              <p className="eyebrow">SAY HELLO</p>
              <p>
                {details.phone ? (
                  <a href={`tel:${details.phone.replace(/[^+\d]/g, '')}`}>{details.phone}</a>
                ) : (
                  'Phone details coming soon'
                )}
              </p>
            </div>
            <div>
              <p className="eyebrow">GET IN TOUCH</p>
              <p>
                {details.email ? (
                  <a href={`mailto:${details.email}`}>{details.email}</a>
                ) : (
                  'Contact details coming soon'
                )}
              </p>
            </div>
          </div>
          <div className="footer-links">
            <nav aria-label="Footer navigation">
              {siteLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
              <InstagramLink />
            </nav>
            <p>
              Good food.
              <br />
              Good mood.
              <br />
              <em>That’s how we roll.</em>
            </p>
          </div>
          <div className="footer-baseline">
            <span>© {new Date().getFullYear()} Rollin’ Asia</span>
            <a href="#main-content">Back to top ↑</a>
          </div>
          <div className="footer-seal" aria-hidden="true">
            <img src="/brand/logo-chinese.svg" alt="" />
          </div>
          <NoodleRibbon className="footer-ribbon" />
        </div>
      </footer>
    </>
  );
}
