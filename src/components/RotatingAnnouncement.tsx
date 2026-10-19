import { useEffect, useState } from 'react';
import { business, easternDay, type Business } from '../data/business';
import { secondsUntilOpening } from '../data/opening';
import { useLocale } from '../i18n';
import { BrandIcon } from './BrandIcon';

type Message = { key: string; values?: Record<string, string> };
const brandMessages: Message[] = [
  { key: 'GOOD FOOD. GOOD MOOD.' },
  { key: 'Good noodles. Great neighbors.' },
  { key: 'Your couch called. It wants dumplings.' },
  { key: 'Made with Joy. Best shared with you.' },
  { key: 'A little comfort, packed to go.' },
];

export function announcementMessages(now: Date, details: Business): Message[] {
  const hours = details.hours[easternDay(now)];
  return [
    ...brandMessages,
    {
      key:
        secondsUntilOpening(now.getTime()) > 0 ? 'Full opening · November 3.' : 'We’re fully open.',
    },
    ...(hours
      ? [
          { key: 'Today’s takeout · {hours}', values: { hours: hours.pickup } },
          { key: 'Today’s delivery · {hours}', values: { hours: hours.delivery } },
        ]
      : [{ key: 'Hours coming soon.' }]),
  ];
}

export function RotatingAnnouncement({
  motion = 'auto',
  details = business,
}: {
  motion?: 'auto' | 'off';
  details?: Business;
}) {
  const { t } = useLocale();
  const [message, setMessage] = useState(brandMessages[0]);
  const [fading, setFading] = useState(false);
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false),
  );
  useEffect(() => {
    const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!preference) return;
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setFading(false);
    if (motion === 'off' || reduced) return;
    let fadeTimer: number | undefined;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setFading(true);
      fadeTimer = window.setTimeout(() => {
        const messages = announcementMessages(new Date(), details);
        const selection = Math.random();
        setMessage((current) => {
          const choices = messages.filter((candidate) => candidate.key !== current.key);
          return choices[Math.floor(selection * choices.length)];
        });
        setFading(false);
      }, 240);
    }, 6500);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(fadeTimer);
    };
  }, [motion, reduced, details]);

  return (
    <div className="rotating-announcement" aria-live="off">
      <BrandIcon name="noodles" />
      <p className="announcement-message" data-fading={fading}>
        {t(message.key, message.values)}
      </p>
    </div>
  );
}
