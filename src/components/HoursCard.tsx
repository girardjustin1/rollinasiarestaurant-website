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
  const [day, setDay] = useState(() => easternDay(now));
  const hours = details.hours[day];
  return (
    <section className="hours-card" aria-label="Restaurant hours">
      <div className="hours-ornament">
        <span />
        <BrandIcon name="clock" />
        <span />
      </div>
      <p className="eyebrow">{sample ? 'SAMPLE HOURS · DESIGN PREVIEW' : 'HOURS'} · EASTERN TIME</p>
      <div className="hours-day">
        <button
          className="icon-button"
          aria-label="Previous day"
          onClick={() => setDay((current) => (current + 6) % 7)}
        >
          ‹
        </button>
        <h3 aria-live="polite">{dayNames[day]}</h3>
        <button
          className="icon-button"
          aria-label="Next day"
          onClick={() => setDay((current) => (current + 1) % 7)}
        >
          ›
        </button>
      </div>
      <dl>
        <div>
          <dt>Takeout</dt>
          <dd>{hours?.pickup ?? 'To be confirmed'}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>{hours?.delivery ?? 'To be confirmed'}</dd>
        </div>
      </dl>
      <p className="hours-note">
        All times in Eastern Time (ET).
        <br />
        Holiday hours may vary.
      </p>
    </section>
  );
}
