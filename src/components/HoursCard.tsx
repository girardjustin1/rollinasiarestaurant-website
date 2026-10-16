import { useLocale } from '../i18n';
import { useState } from 'react';
import { business, dayNames, easternDay, type Business } from '../data/business';
import { BrandIcon } from './BrandIcon';
export function HoursCard({
  details = business,
  now = new Date(),
  sample = false,
}: {
  details?: Business;
  now?: Date;
  sample?: boolean;
}) {
  const { t } = useLocale();
  const [day, setDay] = useState(() => easternDay(now));
  const hours = details.hours[day];
  return (
    <section className="hours-card" aria-label={t('Restaurant hours')}>
      <div className="hours-ornament">
        <span />
        <BrandIcon name="clock" />
        <span />
      </div>
      <p className="eyebrow">
        {t(sample ? 'SAMPLE HOURS · DESIGN PREVIEW' : 'HOURS')} {t(' · EASTERN TIME')}
      </p>
      <div className="hours-day">
        <button
          className="icon-button"
          aria-label={t('Previous day')}
          onClick={() => setDay((current) => (current + 6) % 7)}
        >
          <BrandIcon name="chevron-left" className="ui-icon" />
        </button>
        <h3 aria-live="polite">{t(dayNames[day])}</h3>
        <button
          className="icon-button"
          aria-label={t('Next day')}
          onClick={() => setDay((current) => (current + 1) % 7)}
        >
          <BrandIcon name="chevron-right" className="ui-icon" />
        </button>
      </div>
      <dl>
        <div>
          <dt>{t('Takeout')}</dt>
          <dd>{t(hours?.pickup ?? 'To be confirmed')}</dd>
        </div>
        <div>
          <dt>{t('Delivery')}</dt>
          <dd>{t(hours?.delivery ?? 'To be confirmed')}</dd>
        </div>
      </dl>
      <p className="hours-note">
        {t('All times in Eastern Time (ET).')}
        <br />
        {t('Holiday hours may vary.')}
      </p>
    </section>
  );
}
