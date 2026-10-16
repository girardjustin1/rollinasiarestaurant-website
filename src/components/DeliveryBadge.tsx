import { useLocale } from '../i18n';
import { useId } from 'react';
import { DeliveryMascot } from './DeliveryMascot';
import type { StoryMotion } from './StoryVideoHero';

export function DeliveryBadge({ motion = 'auto' }: { motion?: StoryMotion }) {
  const { t } = useLocale();
  const id = useId();
  return (
    <div className="delivery-badge">
      <svg
        className="delivery-badge-type"
        viewBox="0 0 160 160"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <path id={`${id}-top`} d="M24 80a56 56 0 0 1 112 0" />
          <path id={`${id}-bottom`} d="M12 80a68 68 0 0 0 136 0" />
        </defs>
        <text textAnchor="middle">
          <textPath href={`#${id}-top`} startOffset="50%">
            {t('GOOD FOOD.')}
          </textPath>
        </text>
        <text textAnchor="middle">
          <textPath href={`#${id}-bottom`} startOffset="50%">
            {t('GOOD MOOD.')}
          </textPath>
        </text>
      </svg>
      <DeliveryMascot
        motion={motion}
        alt={t('Good food. Good mood. Our mascot on a delivery scooter')}
      />
    </div>
  );
}
