import { useLocale } from '../i18n';
import { useState } from 'react';
import { business, dayNames, easternDay, type Business } from '../data/business';
import { BrandIcon } from './BrandIcon';
import { useClientValue } from '../lib/client';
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
  // Pre-rendered HTML cannot know the visitor's day, so it says "Today" until hydration.
  const today = useClientValue(() => easternDay(now), null);
  const [picked, setPicked] = useState<number | null>(null);
  const day = picked ?? today;
  const hours = day === null ? null : details.hours[day];
  const step = (offset: number) => setPicked((current) => ((current ?? today ?? 0) + offset) % 7);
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
        <button className="icon-button" aria-label={t('Previous day')} onClick={() => step(6)}>
          <BrandIcon name="chevron-left" className="ui-icon" />
        </button>
        <h3 aria-live="polite">{t(day === null ? 'Today' : dayNames[day])}</h3>
        <button className="icon-button" aria-label={t('Next day')} onClick={() => step(1)}>
          <BrandIcon name="chevron-right" className="ui-icon" />
        </button>
      </div>
      <dl>
        <div>
          <dt>{t('Takeout')}</dt>
          <dd>{day === null ? '' : t(hours?.pickup ?? 'To be confirmed')}</dd>
        </div>
        <div>
          <dt>{t('Delivery')}</dt>
          <dd>{day === null ? '' : t(hours?.delivery ?? 'To be confirmed')}</dd>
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
