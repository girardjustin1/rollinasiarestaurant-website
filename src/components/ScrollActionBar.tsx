import { useLocale } from '../i18n';
import { useEffect, useRef, useState } from 'react';
import { business } from '../data/business';
import { InstagramLink } from './InstagramLink';

export function ScrollActionBar({ motion = 'auto' }: { motion?: 'auto' | 'off' }) {
  const { t } = useLocale();
  const [visible, setVisible] = useState(false);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    let previousY = Math.max(0, window.scrollY);
    let turningPoint = previousY;
    let previousDirection = 0;
    let shown = false;

    const updateVisibility = (next: boolean) => {
      if (next === shown) return;
      shown = next;
      setVisible(next);
    };
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const direction = Math.sign(y - previousY);
      if (direction === 0) return;
      if (direction !== previousDirection) {
        turningPoint = previousY;
        previousDirection = direction;
      }
      previousY = y;

      if (y <= 240) {
        updateVisibility(false);
      } else if (Math.abs(y - turningPoint) >= 12) {
        // Keep a focused link available while someone uses the bar by keyboard.
        if (direction < 0) updateVisibility(true);
        else if (!navigation.current?.contains(document.activeElement)) updateVisibility(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const phoneNumber = business.phone?.replace(/\D/g, '');
  const phoneHref = phoneNumber
    ? `tel:+${phoneNumber.length === 10 ? '1' : ''}${phoneNumber}`
    : '#contact';
  const directionsHref =
    business.directionsUrl ??
    (business.address
      ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.address)}`
      : '#contact');

  return (
    <nav
      ref={navigation}
      className="scroll-action-bar"
      aria-label={t('Quick links')}
      aria-hidden={!visible}
      inert={!visible}
      data-visible={visible}
      data-motion={motion}
    >
      <a href="/">{t('The menu')}</a>
      <a href={phoneHref}>{t(business.phone ?? 'Call us')}</a>
      <a href={directionsHref} target="_blank" rel="noopener noreferrer">
        {t('Get directions')}
        <span className="sr-only"> {t(' (opens in a new tab)')}</span>
      </a>
      <InstagramLink />
    </nav>
  );
}
