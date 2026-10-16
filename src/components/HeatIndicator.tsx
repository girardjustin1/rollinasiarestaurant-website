import { useLocale } from '../i18n';
import { useId, useState } from 'react';
import { heatLabels, heatReactions, type HeatLevel } from '../data/heat';
import { BrandIcon } from './BrandIcon';

function HeatArtwork({ level }: { level: HeatLevel }) {
  if (level === 'extra-hot') {
    return (
      <span className="heat-art heat-art--extra-hot" aria-hidden="true">
        <svg viewBox="0 0 128 128" focusable="false">
          <g className="heat-flame">
            <use href="/icons/rounded/heat-extra-hot.svg#heat-flame" />
          </g>
          {[1, 2, 3].map((pepper) => (
            <g className={`heat-pepper heat-pepper--${pepper}`} key={pepper}>
              <use href={`/icons/rounded/heat-extra-hot.svg#heat-pepper-${pepper}`} />
            </g>
          ))}
        </svg>
      </span>
    );
  }
  return (
    <span className="heat-art" aria-hidden="true">
      {Array.from({ length: level }, (_, index) => (
        <img
          className={`heat-pepper heat-pepper--${index + 1}`}
          src="/icons/rounded/heat-mild.svg"
          alt=""
          width="32"
          height="32"
          key={index}
          draggable="false"
        />
      ))}
      <span className="heat-pop heat-pop--one">
        <BrandIcon name="sparkle" className="ui-icon" />
      </span>
      <span className="heat-pop heat-pop--two">
        <BrandIcon name="sparkle" className="ui-icon" />
      </span>
    </span>
  );
}

export function HeatIndicator({
  level,
  dish,
  reaction,
  suggested = false,
  motion = 'auto',
}: {
  level: HeatLevel;
  dish?: string;
  reaction?: string;
  suggested?: boolean;
  motion?: 'auto' | 'off';
}) {
  const { t } = useLocale();
  const descriptionId = useId();
  const [tapped, setTapped] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [play, setPlay] = useState(0);
  const label = heatLabels[level];

  return (
    <div
      className="heat-indicator"
      data-level={level}
      data-motion={motion}
      data-tapped={tapped}
      data-dismissed={dismissed}
      onPointerEnter={() => setDismissed(false)}
    >
      <button
        type="button"
        className="heat-trigger"
        aria-label={t('{kind}: {heat}{dish}. Play chili animation', {
          kind: t(suggested ? 'Suggested heat' : 'Spice icon'),
          heat: t(label),
          dish: dish ? t(' for {dish}', { dish: t(dish) }) : '',
        })}
        aria-describedby={descriptionId}
        onFocus={() => setDismissed(false)}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') setTapped(false);
        }}
        onBlur={() => {
          setTapped(false);
          setDismissed(false);
        }}
        onClick={() => {
          setTapped(true);
          setDismissed(false);
          setPlay((previous) => previous + 1);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setTapped(false);
            setDismissed(true);
          }
        }}
      >
        <HeatArtwork level={level} key={play} />
        <span className="heat-label">
          {suggested && <small>{t('Heat idea')}</small>}
          <strong>{t(label)}</strong>
        </span>
      </button>
      <span className="heat-reaction" role="tooltip" id={descriptionId}>
        <span>{t(reaction ?? heatReactions[level])}</span>
        {t(' ')}
        {suggested && <small>{t('Suggested heat. Recipe level to be confirmed.')}</small>}
      </span>
    </div>
  );
}
