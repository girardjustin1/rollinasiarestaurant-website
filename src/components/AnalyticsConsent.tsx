import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { analyticsConsentStorageKey } from '../data/analytics';
import { useLocale } from '../i18n';
import {
  applyAnalyticsConsent,
  parseAnalyticsChoice,
  type AnalyticsChoice,
} from '../lib/analytics';
import { BrandIcon } from './BrandIcon';

const AnalyticsPreferences = createContext<(() => void) | null>(null);

function readChoice(): AnalyticsChoice {
  try {
    return parseAnalyticsChoice(window.localStorage.getItem(analyticsConsentStorageKey));
  } catch {
    return null;
  }
}

export function AnalyticsConsentProvider({
  children,
  measurementId,
}: {
  children: ReactNode;
  measurementId?: string;
}) {
  const { t } = useLocale();
  const [choice, setChoice] = useState(readChoice);
  const [open, setOpen] = useState(choice === null);
  const [saved, setSaved] = useState(false);
  const previousFocus = useRef<HTMLElement | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const id = useId();

  useEffect(() => {
    applyAnalyticsConsent(measurementId, choice);
  }, [measurementId, choice]);

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key !== analyticsConsentStorageKey && event.key !== null) return;
      const next = event.key === null ? null : parseAnalyticsChoice(event.newValue);
      applyAnalyticsConsent(measurementId, next);
      setChoice(next);
      setOpen(next === null);
      setSaved(false);
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [measurementId]);

  useEffect(() => {
    if (open && previousFocus.current) heading.current?.focus({ preventScroll: true });
  }, [open]);

  function choose(next: Exclude<AnalyticsChoice, null>) {
    // Apply immediately, including when a visitor withdraws an earlier approval.
    applyAnalyticsConsent(measurementId, next);
    try {
      window.localStorage.setItem(analyticsConsentStorageKey, next);
    } catch {
      // The choice still works for this page when browser storage is blocked.
    }
    setChoice(next);
    setOpen(false);
    setSaved(true);
    previousFocus.current?.focus({ preventScroll: true });
    previousFocus.current = null;
  }

  return (
    <AnalyticsPreferences.Provider
      value={() => {
        previousFocus.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setSaved(false);
        setOpen(true);
      }}
    >
      {children}
      {open && (
        <section
          className="analytics-consent"
          aria-labelledby={`${id}-title`}
          aria-describedby={`${id}-description`}
          data-analytics-consent-open="true"
        >
          <BrandIcon name="noodles" className="analytics-consent-icon" />
          <div className="analytics-consent-copy">
            <p className="eyebrow">{t('ANALYTICS COOKIES')}</p>
            <h2 ref={heading} tabIndex={-1} id={`${id}-title`}>
              {t('Your privacy. Your choice.')}
            </h2>
            <p id={`${id}-description`}>
              {t(
                'We’d like to use Google Analytics to understand how visitors use our site. Analytics stays off unless you accept. You can change your choice anytime in the footer.',
              )}
            </p>
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('How Google uses data')}
              <span className="sr-only">{t(' (opens in a new tab)')}</span>
              <BrandIcon name="arrow-up-right" className="ui-icon" />
            </a>
            {choice !== null && (
              <p className="analytics-consent-current">
                {t(choice === 'accepted' ? 'Current choice: Accepted' : 'Current choice: Denied')}
              </p>
            )}
          </div>
          <div className="analytics-consent-actions">
            <button type="button" className="button" onClick={() => choose('denied')}>
              {t('Deny')}
            </button>
            <button type="button" className="button" onClick={() => choose('accepted')}>
              {t('Accept')}
            </button>
          </div>
        </section>
      )}
      <p className="sr-only" role="status">
        {saved ? t('Analytics preference saved.') : ''}
      </p>
    </AnalyticsPreferences.Provider>
  );
}

export function AnalyticsPreferencesButton() {
  const openPreferences = useContext(AnalyticsPreferences);
  const { t } = useLocale();
  if (!openPreferences) return null;
  return (
    <button type="button" className="analytics-preferences-link" onClick={openPreferences}>
      {t('Analytics preferences')}
    </button>
  );
}
