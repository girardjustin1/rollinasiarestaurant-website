import { business, type Business } from '../data/business';
import { BrandIcon } from './BrandIcon';

export function OrderPartners({
  details = business,
  compact = false,
}: {
  details?: Business;
  compact?: boolean;
}) {
  return (
    <div className={`order-partners ${compact ? 'order-partners--compact' : ''}`}>
      <div className="partner-buttons">
        {[
          ['DoorDash', details.doorDashUrl],
          ['Uber Eats', details.uberEatsUrl],
        ].map(([name, url]) =>
          url ? (
            <a
              className="button button--outline"
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {name}
              <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <button className="button button--outline" key={name} disabled>
              {name}
              <BrandIcon name="arrow" />
            </button>
          ),
        )}
      </div>
      {!details.doorDashUrl && !details.uberEatsUrl && (
        <p className="partner-note">Delivery links coming soon.</p>
      )}
    </div>
  );
}
