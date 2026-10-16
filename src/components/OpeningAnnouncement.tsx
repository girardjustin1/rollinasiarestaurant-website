import { useEffect, useId, useRef, useState } from 'react';
import { fullOpening, secondsUntilOpening } from '../data/opening';
import { BrandIcon } from './BrandIcon';
import { BrandIllustration } from './BrandIllustration';
import { NewsletterSignup, type NewsletterSubscribe } from './NewsletterBand';

export function OpeningAnnouncement({ onSubscribe }: { onSubscribe?: NewsletterSubscribe }) {
  const [remaining, setRemaining] = useState(() => secondsUntilOpening(Date.now()));
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    let timer: number | undefined;
    const sync = () => {
      const next = secondsUntilOpening(Date.now());
      setRemaining(next);
      if (next === 0 && timer !== undefined) window.clearInterval(timer);
    };
    sync();
    if (secondsUntilOpening(Date.now()) > 0) timer = window.setInterval(sync, 1000);
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;
  const units = [
    { label: 'Days', value: days, spoken: 'day' },
    { label: 'Hours', value: hours, spoken: 'hour' },
    { label: 'Mins', value: minutes, spoken: 'minute' },
    { label: 'Secs', value: seconds, spoken: 'second' },
  ];
  const spokenCountdown = units
    .map(({ value, spoken }) => `${value} ${spoken}${value === 1 ? '' : 's'}`)
    .join(', ');

  return (
    <>
      <div
        className="opening-announcement"
        role="region"
        aria-label="Full opening announcement"
        data-open={remaining === 0}
      >
        <p className="opening-message">
          {remaining > 0 ? (
            <>
              Full opening <span aria-hidden="true">·</span>{' '}
              <time dateTime={fullOpening.dateTime}>{fullOpening.shortLabel}</time>
            </>
          ) : (
            'We’re fully open.'
          )}
        </p>
        {remaining > 0 && (
          <div
            className="opening-countdown"
            role="timer"
            aria-live="off"
            aria-label={`Full opening in ${spokenCountdown}. ${fullOpening.label}, Eastern Time.`}
          >
            {units.map(({ label, value }) => (
              <span className="opening-countdown-unit" key={label} aria-hidden="true">
                <strong>{String(value).padStart(2, '0')}</strong>
                <span>{label}</span>
              </span>
            ))}
          </div>
        )}
        <button
          ref={trigger}
          className="opening-notify"
          type="button"
          aria-haspopup="dialog"
          aria-controls={`${id}-dialog`}
          onClick={() => {
            dialog.current?.showModal();
            dialog.current?.querySelector<HTMLInputElement>('input[type="email"]')?.focus();
          }}
        >
          Get notified <span aria-hidden="true">↗</span>
        </button>
      </div>
      <dialog
        ref={dialog}
        id={`${id}-dialog`}
        className="opening-dialog"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        onClose={() => trigger.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="opening-dialog-content">
          <button
            type="button"
            className="icon-button opening-dialog-close"
            aria-label="Close signup"
            onClick={() => dialog.current?.close()}
          >
            <BrandIcon name="close" />
          </button>
          <BrandIllustration className="opening-dialog-mascot" name="mascot-wave" alt="" />
          <p className="eyebrow">FULLY OPEN · {fullOpening.shortLabel.toUpperCase()}</p>
          <h2 id={`${id}-title`}>Get notified.</h2>
          <p className="opening-dialog-description" id={`${id}-description`}>
            A little Joy is on the way. Join our newsletter for opening news, kitchen stories, and
            good things worth sharing.
          </p>
          <NewsletterSignup onSubscribe={onSubscribe} />
        </div>
      </dialog>
    </>
  );
}
