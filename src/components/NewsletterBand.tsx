import { BrandIcon } from './BrandIcon';
import { useLocale } from '../i18n';
import { createContext, useContext, useId, useRef, useState, type FormEvent } from 'react';
import type { NewsletterDetails } from '../lib/newsletter';

export type NewsletterSubscribe = (email: string, details?: NewsletterDetails) => Promise<void>;
export const NewsletterConnection = createContext<NewsletterSubscribe | undefined>(undefined);

function MarqueeSpark() {
  return (
    <svg className="marquee-spark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d="M20 3v34M3 20h34M8 8l24 24M8 32 32 8" />
    </svg>
  );
}

export function BrandMarquee({ motion = 'auto' }: { motion?: 'auto' | 'off' }) {
  const { t } = useLocale();
  const [paused, setPaused] = useState(false);
  return (
    <div className="brand-marquee" data-motion={motion} data-paused={paused}>
      <p className="sr-only">{t('Good Food. Good Mood.')}</p>
      <div className="brand-marquee-track" aria-hidden="true">
        {[0, 1].map((group) => (
          <div className="brand-marquee-group" key={group}>
            {[0, 1, 2, 3].map((item) => (
              <span className="brand-marquee-item" key={item}>
                <span>{t('Good Food. Good Mood.')}</span>
                <MarqueeSpark />
              </span>
            ))}
          </div>
        ))}
      </div>
      {motion === 'auto' && (
        <button
          type="button"
          className="brand-marquee-control"
          aria-label={t(paused ? 'Resume scrolling text' : 'Pause scrolling text')}
          aria-pressed={paused}
          onClick={() => setPaused((previous) => !previous)}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            {paused ? <path d="m6 3 11 7-11 7z" /> : <path d="M5 4h3v12H5zm7 0h3v12h-3z" />}
          </svg>
        </button>
      )}
    </div>
  );
}

export function NewsletterSignup({
  onSubscribe,
  source = 'footer',
}: {
  onSubscribe?: NewsletterSubscribe;
  source?: NewsletterDetails['source'];
}) {
  const { t, language } = useLocale();
  const connection = useContext(NewsletterConnection);
  const subscribe = onSubscribe ?? connection;
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const consentInput = useRef<HTMLInputElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'preview' | 'success' | 'error'>(
    'idle',
  );
  const preview = !subscribe;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') return;
    if (!input.current?.validity.valid) {
      setInvalid(true);
      setStatus('idle');
      input.current?.focus();
      return;
    }
    setInvalid(false);
    if (!subscribe) {
      setStatus('preview');
      return;
    }
    if (!consent) {
      setConsentError(true);
      consentInput.current?.focus();
      return;
    }
    setConsentError(false);
    setStatus('submitting');
    try {
      await subscribe(email.trim(), {
        language,
        source,
        consent: true,
        website: honeypot.current?.value ?? '',
      });
      setEmail('');
      setConsent(false);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form
      className="newsletter-form"
      aria-label={t('Newsletter signup')}
      aria-busy={status === 'submitting'}
      noValidate
      onSubmit={submit}
    >
      <label className="sr-only" htmlFor={`${id}-email`}>
        {t('Email address')}
      </label>
      <div className="newsletter-field" data-invalid={invalid}>
        <input
          id={`${id}-email`}
          ref={input}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder={t('Email address')}
          required
          value={email}
          readOnly={status === 'submitting'}
          aria-invalid={invalid || undefined}
          aria-describedby={`${id}-hint ${id}-status`}
          onChange={(event) => {
            setEmail(event.target.value);
            setInvalid(false);
            setStatus('idle');
          }}
        />
        <button type="submit" disabled={status === 'submitting'}>
          {t(status === 'submitting' ? 'Signing up…' : 'Sign up')}
          {status !== 'submitting' && (
            <span aria-hidden="true">
              <BrandIcon name="arrow-up-right" className="ui-icon" />
            </span>
          )}
        </button>
      </div>
      {!preview && (
        <>
          <label className="newsletter-consent">
            <input
              ref={consentInput}
              type="checkbox"
              name="newsletter-consent"
              required
              checked={consent}
              disabled={status === 'submitting'}
              aria-invalid={consentError || undefined}
              aria-describedby={`${id}-status`}
              onChange={(event) => {
                setConsent(event.target.checked);
                setConsentError(false);
              }}
            />
            <span>
              {t('I’d like opening news, kitchen stories, and offers. I can unsubscribe anytime.')}
            </span>
          </label>
          <div className="newsletter-honeypot" aria-hidden="true">
            <label htmlFor={`${id}-website`}>Website</label>
            <input
              ref={honeypot}
              id={`${id}-website`}
              name="website"
              type="text"
              autoComplete="off"
              tabIndex={-1}
            />
          </div>
        </>
      )}
      <p className="newsletter-hint" id={`${id}-hint`}>
        {t(
          preview
            ? 'Design preview · Newsletter signup opens soon.'
            : 'We’ll send a confirmation link before adding you to the newsletter.',
        )}
      </p>
      <p
        className="newsletter-status"
        id={`${id}-status`}
        role={invalid || consentError || status === 'error' ? 'alert' : 'status'}
      >
        {t(invalid && 'Please enter a valid email address.')}
        {t(!invalid && consentError && 'Please agree to receive the newsletter.')}
        {t(
          !invalid && status === 'preview' && 'Preview only. Your email hasn’t been sent or saved.',
        )}
        {t(
          status === 'success' &&
            'Check your inbox to confirm your signup. If you’re already subscribed, you’re all set.',
        )}
        {t(status === 'error' && 'We couldn’t sign you up. Please try again.')}
      </p>
    </form>
  );
}

export function NewsletterBand({
  motion = 'auto',
  onSubscribe,
}: {
  motion?: 'auto' | 'off';
  onSubscribe?: NewsletterSubscribe;
}) {
  const { t } = useLocale();
  const titleId = useId();
  return (
    <section className="newsletter-band" aria-labelledby={titleId}>
      <div className="newsletter-main">
        <div className="newsletter-copy">
          <p className="eyebrow">{t('A LITTLE JOY IN YOUR INBOX')}</p>
          <h2 id={titleId}>{t('Good things are rollin’.')}</h2>
          <p>{t('Kitchen stories, fresh news, and good things worth sharing.')}</p>
        </div>
        <NewsletterSignup onSubscribe={onSubscribe} />
      </div>
      <BrandMarquee motion={motion} />
    </section>
  );
}
