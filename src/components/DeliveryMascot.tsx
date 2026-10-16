import { useLocale } from '../i18n';
import { useState } from 'react';
import type { StoryMotion } from './StoryVideoHero';

const artwork = '/illustrations/mascot-delivery.svg';

function DeliveryArtwork() {
  return (
    <svg viewBox="0 0 2048 2048" aria-hidden="true" focusable="false">
      <g className="delivery-mascot-rig">
        <use href={`${artwork}#delivery-body`} />
        <g className="delivery-mascot-hub">
          <use href={`${artwork}#delivery-rear-hub`} />
        </g>
        <g className="delivery-mascot-wheel delivery-mascot-wheel--rear">
          <use href={`${artwork}#delivery-rear-mark`} />
        </g>
        <g className="delivery-mascot-wheel delivery-mascot-wheel--front">
          <use href={`${artwork}#delivery-front-mark`} />
        </g>
      </g>
      <g className="delivery-mascot-speed delivery-mascot-speed--one">
        <use href={`${artwork}#delivery-speed-one`} />
      </g>
      <g className="delivery-mascot-speed delivery-mascot-speed--two">
        <use href={`${artwork}#delivery-speed-two`} />
      </g>
    </svg>
  );
}

export function DeliveryMascot({
  className = '',
  alt = 'Our mascot delivering noodles on a scooter',
  motion = 'auto',
}: {
  className?: string;
  alt?: string;
  motion?: StoryMotion;
}) {
  const { t } = useLocale();
  const [play, setPlay] = useState(0);
  const [tapped, setTapped] = useState(false);
  return (
    <button
      type="button"
      className={`delivery-mascot ${className}`}
      data-motion={motion}
      data-tapped={tapped}
      aria-label={t('{alt}. Play a delivery ride', { alt: t(alt) })}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setTapped(false);
      }}
      onBlur={() => setTapped(false)}
      onClick={() => {
        setTapped(true);
        setPlay((previous) => previous + 1);
      }}
    >
      <DeliveryArtwork key={play} />
    </button>
  );
}
