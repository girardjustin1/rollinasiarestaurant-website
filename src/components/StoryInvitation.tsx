import { BrandIcon } from './BrandIcon';
import { useLocale } from '../i18n';
import { useId } from 'react';
import { business } from '../data/business';

export function StoryInvitation() {
  const { t } = useLocale();
  const titleId = useId();
  const phoneDigits = business.phone?.replace(/\D/g, '');
  const phoneHref = phoneDigits
    ? `tel:+${phoneDigits.length === 10 ? '1' : ''}${phoneDigits}`
    : undefined;

  return (
    <section className="story-invitation" aria-labelledby={titleId}>
      <div className="story-invitation-main">
        <h2 id={titleId}>
          {t('What are you')}
          <br />
          {t('waiting for?')}
        </h2>
        <div className="story-invitation-actions">
          <a className="button" href="/">
            {t('Explore the menu ')}
            <span aria-hidden="true">
              <BrandIcon name="arrow-up-right" className="ui-icon" />
            </span>
          </a>
          {business.phone && phoneHref && (
            <a className="text-link" href={phoneHref}>
              {t(business.phone)}
            </a>
          )}
        </div>
      </div>
      <p className="story-invitation-copy">
        {t(
          'A bowl for yourself. A spread for your people. Wherever you’re eating, let’s make it a good meal.',
        )}
      </p>
    </section>
  );
}
