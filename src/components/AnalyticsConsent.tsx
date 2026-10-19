import {
  createContext,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { analyticsChoiceSavedAttribute, analyticsConsentStorageKey } from '../data/analytics';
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
  // The pre-rendered page includes the banner so first-time visitors see it in the first frame;
  // index.html hides it before paint when a choice is saved. undefined means not read yet.
  const [choice, setChoice] = useState<AnalyticsChoice | undefined>(undefined);
  const [open, setOpen] = useState(true);
  const [saved, setSaved] = useState(false);
  const previousFocus = useRef<HTMLElement | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const id = useId();

  // Before paint, so returning visitors never see the banner flash after hydration.
  useLayoutEffect(() => {
    const stored = readChoice();
    setChoice(stored);
    setOpen(stored === null);
    document.documentElement.removeAttribute(analyticsChoiceSavedAttribute);
  }, []);

  useEffect(() => {
    if (choice !== undefined) applyAnalyticsConsent(measurementId, choice);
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
          <div className="analytics-consent-copy">
            <h2 ref={heading} tabIndex={-1} id={`${id}-title`}>
              {t('Your privacy. Your choice.')}
            </h2>
            <p id={`${id}-description`}>
              {t(
                'Google Analytics cookies help us understand visits. Off until you accept. Change your choice in the footer.',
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
            {choice != null && (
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
