import { useLocale } from '../i18n';
import { useId, useRef, useState, type FormEvent } from 'react';

export type NewsletterSubscribe = (email: string) => Promise<void>;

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

export function NewsletterSignup({ onSubscribe }: { onSubscribe?: NewsletterSubscribe }) {
  const { t } = useLocale();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'preview' | 'success' | 'error'>(
    'idle',
  );
  const preview = !onSubscribe;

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
    if (!onSubscribe) {
      setStatus('preview');
      return;
    }
    setStatus('submitting');
    try {
      await onSubscribe(email.trim());
      setEmail('');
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
          {status !== 'submitting' && <span aria-hidden="true">↗</span>}
        </button>
      </div>
      <p className="newsletter-hint" id={`${id}-hint`}>
        {t(
          preview
            ? 'Design preview · Newsletter signup opens soon.'
            : 'A little news from our kitchen.',
        )}
      </p>
      <p
        className="newsletter-status"
        id={`${id}-status`}
        role={invalid || status === 'error' ? 'alert' : 'status'}
      >
        {t(invalid && 'Please enter a valid email address.')}
        {t(
          !invalid && status === 'preview' && 'Preview only. Your email hasn’t been sent or saved.',
        )}
        {t(status === 'success' && 'Thanks for signing up! Keep an eye on your inbox.')}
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
