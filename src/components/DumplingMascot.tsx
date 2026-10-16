import { useLocale } from '../i18n';
import { useId, useState } from 'react';

const artwork = '/illustrations/mascot-dumplings.svg';

function DumplingArtwork() {
  return (
    <svg viewBox="0 0 2048 2048" aria-hidden="true" focusable="false">
      <g className="dumpling-mascot-body">
        <use href={`${artwork}#dumpling-body`} />
      </g>
      <g className="dumpling-mascot-heart">
        <use href={`${artwork}#dumpling-heart`} />
      </g>
      <g className="dumpling-mascot-steam dumpling-mascot-steam--one">
        <use href={`${artwork}#dumpling-steam-one`} />
      </g>
      <g className="dumpling-mascot-steam dumpling-mascot-steam--two">
        <use href={`${artwork}#dumpling-steam-two`} />
      </g>
      <g className="dumpling-mascot-love dumpling-mascot-love--left">
        <g transform="translate(-510 500) scale(.55)">
          <use href={`${artwork}#dumpling-heart`} />
        </g>
      </g>
      <g className="dumpling-mascot-love dumpling-mascot-love--right">
        <g transform="translate(710 -50) scale(.6)">
          <use href={`${artwork}#dumpling-heart`} />
        </g>
      </g>
    </svg>
  );
}

export function DumplingMascot({
  className = '',
  alt = 'Our mascot hugging a dumpling',
  motion = 'auto',
}: {
  className?: string;
  alt?: string;
  motion?: 'auto' | 'off';
}) {
  const { t } = useLocale();
  const captionId = useId();
  const [play, setPlay] = useState(0);
  const [tapped, setTapped] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  return (
    <button
      type="button"
      className={`dumpling-mascot ${className}`}
      data-motion={motion}
      data-tapped={tapped}
      data-dismissed={dismissed}
      aria-label={t('{alt}. Play a happy dumpling hug', { alt: t(alt) })}
      aria-describedby={captionId}
      onPointerEnter={() => setDismissed(false)}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setTapped(false);
      }}
      onFocus={() => setDismissed(false)}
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
      <DumplingArtwork key={play} />
      <span className="dumpling-mascot-caption" id={captionId} role="tooltip">
        {t('Sorry, these dumplings are taken.')}
      </span>
    </button>
  );
}
