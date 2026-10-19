import { useLocale } from '../i18n';
import { useEffect, useId, useRef, useState } from 'react';
import { fullOpening, openingNotice, secondsUntilOpening } from '../data/opening';
import { BrandIcon } from './BrandIcon';
import { BrandIllustration } from './BrandIllustration';
import { NewsletterSignup, type NewsletterSubscribe } from './NewsletterBand';

let seenWithoutStorage = false;
function hasSeenNotice() {
  if (seenWithoutStorage) return true;
  try {
    return window.sessionStorage.getItem(openingNotice.sessionKey) === 'seen';
  } catch {
    return seenWithoutStorage;
  }
}
function rememberNotice() {
  try {
    window.sessionStorage.setItem(openingNotice.sessionKey, 'seen');
  } catch {
    seenWithoutStorage = true;
  }
}

export function OpeningAnnouncement({
  onSubscribe,
  delayMs = openingNotice.delayMs,
  preview = false,
}: {
  onSubscribe?: NewsletterSubscribe;
  delayMs?: number;
  /** Opens immediately for the isolated Storybook preview without marking a visit. */
  preview?: boolean;
}) {
  const { t, language } = useLocale();
  // Unknown until the dialog opens, so the pre-rendered HTML does not carry a stale countdown.
  const [remaining, setRemaining] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const id = useId();

  useEffect(() => {
    const element = dialog.current;
    if (!element || (!preview && hasSeenNotice())) return;
    let timer: number | undefined;
    let startedAt = 0;
    let wait = preview ? 0 : Math.max(0, delayMs);
    let shown = false;

    const schedule = () => {
      if (shown || document.hidden || timer !== undefined) return;
      startedAt = Date.now();
      timer = window.setTimeout(attempt, wait);
    };
    const attempt = () => {
      timer = undefined;
      wait = 0;
      if (document.hidden || (!preview && hasSeenNotice())) return;
      const typing = document.activeElement?.matches(
        'input, textarea, select, [contenteditable]:not([contenteditable="false"])',
      );
      if (
        document.querySelector('dialog[open]') ||
        (!preview && (typing || document.querySelector('[data-analytics-consent-open="true"]')))
      ) {
        wait = 1000;
        schedule();
        return;
      }
      previousFocus.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setRemaining(secondsUntilOpening(Date.now()));
      element.showModal();
      // Let visitors choose to type, rather than summoning a phone keyboard on arrival.
      closeButton.current?.focus({ preventScroll: true });
      shown = true;
      if (!preview) rememberNotice();
      setOpen(true);
    };
    const visibility = () => {
      if (document.hidden && timer !== undefined) {
        window.clearTimeout(timer);
        timer = undefined;
        wait = Math.max(0, wait - (Date.now() - startedAt));
      } else {
        schedule();
      }
    };
    schedule();
    document.addEventListener('visibilitychange', visibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [delayMs, preview]);

  useEffect(() => {
    if (!open) return;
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
  }, [open]);

  const seconds = remaining ?? 0;
  const units = [
    { label: 'Days', value: Math.floor(seconds / 86400), spoken: 'day' },
    { label: 'Hours', value: Math.floor((seconds % 86400) / 3600), spoken: 'hour' },
    { label: 'Mins', value: Math.floor((seconds % 3600) / 60), spoken: 'minute' },
    { label: 'Secs', value: seconds % 60, spoken: 'second' },
  ];
  const spokenCountdown = units
    .map(
      ({ value, spoken }) =>
        `${value}${language === 'en' ? ' ' : ''}${t(`${spoken}${value === 1 ? '' : 's'}`)}`,
    )
    .join(language === 'en' ? ', ' : '');

  return (
    <dialog
      ref={dialog}
      id={`${id}-dialog`}
      className="opening-dialog"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      onClose={() => {
        setOpen(false);
        if (previousFocus.current?.isConnected)
          previousFocus.current.focus({ preventScroll: true });
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      <div className="opening-dialog-content">
        <button
          ref={closeButton}
          type="button"
          className="icon-button opening-dialog-close"
          aria-label={t('Close signup')}
          onClick={() => dialog.current?.close()}
        >
          <BrandIcon name="close" />
        </button>
        <BrandIllustration
          className="opening-dialog-mascot"
          name="mascot-takeout"
          alt=""
          loading="eager"
          // Ready when the dialog opens, without competing with the page's first images.
          fetchPriority="low"
        />
        <p className="eyebrow">
          {remaining === null ? null : remaining > 0 ? (
            <>
              {t('FULL OPENING · ')}
              <time dateTime={fullOpening.dateTime}>{t(fullOpening.shortLabel)}</time>
            </>
          ) : (
            t('We’re fully open.')
          )}
        </p>
        <h2 id={`${id}-title`}>{t('Good things are rollin’.')}</h2>
        <p className="opening-dialog-description" id={`${id}-description`}>
          {remaining !== null &&
            t(
              remaining > 0
                ? 'A little Joy is on the way. Join our newsletter for opening news, kitchen stories, and good things worth sharing.'
                : 'Kitchen stories, fresh news, and good things worth sharing.',
            )}
        </p>
        {remaining !== null && remaining > 0 && (
          <div
            className="opening-countdown"
            role="timer"
            aria-live="off"
            aria-label={t('Full opening in {duration}. {date}, Eastern Time.', {
              duration: spokenCountdown,
              date: t(fullOpening.label),
            })}
          >
            {units.map(({ label, value }) => (
              <span className="opening-countdown-unit" key={label} aria-hidden="true">
                <strong>{String(value).padStart(2, '0')}</strong>
                <span>{t(label)}</span>
              </span>
            ))}
          </div>
        )}
        <NewsletterSignup onSubscribe={onSubscribe} source="opening-popup" />
        <button type="button" className="opening-later" onClick={() => dialog.current?.close()}>
          {t('Maybe later')}
        </button>
      </div>
    </dialog>
  );
}
