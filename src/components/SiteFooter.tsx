import { BrandIcon } from './BrandIcon';
import { useLocale } from '../i18n';
import { business, type Business } from '../data/business';
import { HoursCard } from './HoursCard';
import { NoodleRibbon } from './MenuHero';
import { InstagramLink } from './InstagramLink';
import { siteLinks } from '../data/navigation';
import { NewsletterBand, type NewsletterSubscribe } from './NewsletterBand';
import { AnalyticsPreferencesButton } from './AnalyticsConsent';
import { useClientValue } from '../lib/client';
import { GoogleReviewPrompt } from './GoogleReviewPrompt';
export function SiteFooter({
  details = business,
  motion = 'auto',
  onNewsletterSubscribe,
}: {
  details?: Business;
  motion?: 'auto' | 'off';
  onNewsletterSubscribe?: NewsletterSubscribe;
}) {
  const { t } = useLocale();
  const year = useClientValue(() => new Date().getFullYear(), null);
  return (
    <>
      <GoogleReviewPrompt placement="footer" />
      <NewsletterBand motion={motion} onSubscribe={onNewsletterSubscribe} />
      <footer className="site-footer" id="contact">
        <HoursCard details={details} />
        <div className="footer-main">
          <div className="footer-contacts">
            <div>
              <p className="eyebrow">{t('FIND US')}</p>
              <p>
                {details.address && details.directionsUrl ? (
                  <a href={details.directionsUrl} target="_blank" rel="noopener noreferrer">
                    {t(details.address)}
                    <span className="sr-only">{t(' (opens in a new tab)')}</span>
                  </a>
                ) : (
                  t(details.address ?? 'Location details coming soon')
                )}
              </p>
            </div>
            <div>
              <p className="eyebrow">{t('SAY HELLO')}</p>
              <p>
                {details.phone && details.phoneHref ? (
                  <a href={details.phoneHref}>{t(details.phone)}</a>
                ) : (
                  t('Phone details coming soon')
                )}
              </p>
            </div>
            <div>
              <p className="eyebrow">{t('GET IN TOUCH')}</p>
              <p>
                {details.email ? (
                  <a href={`mailto:${details.email}`}>{t(details.email)}</a>
                ) : (
                  t('Contact details coming soon')
                )}
              </p>
            </div>
          </div>
          <div className="footer-links">
            <nav aria-label={t('Footer navigation')}>
              {siteLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {t(link.label)}
                </a>
              ))}
              <InstagramLink />
            </nav>
            <p>
              {t('Good food.')}
              <br />
              {t('Good mood.')}
              <br />
              <em>{t('That’s how we roll.')}</em>
            </p>
          </div>
          <div className="footer-baseline">
            <span>
              © {year} {t(' Rollin’ Asia')}
            </span>
            <AnalyticsPreferencesButton />
            <a href="#main-content">
              {t('Back to top')} <BrandIcon name="arrow-up" className="ui-icon" />
            </a>
          </div>
          <div className="footer-seal" aria-hidden="true">
            <img
              src="/brand/logo-chinese.svg"
              alt=""
              width="2356"
              height="703"
              loading="lazy"
              decoding="async"
            />
          </div>
          <NoodleRibbon className="footer-ribbon" />
        </div>
      </footer>
    </>
  );
}
