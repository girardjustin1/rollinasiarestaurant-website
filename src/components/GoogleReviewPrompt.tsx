import { createContext, useContext, useId, type ReactNode } from 'react';
import { business } from '../data/business';
import { useLocale } from '../i18n';
import { BrandIcon } from './BrandIcon';
import { BrandIllustration } from './BrandIllustration';

export type ReviewPlacement = 'menu' | 'takeout' | 'footer';
export const reviewPlacements: ReviewPlacement[] = ['menu', 'takeout', 'footer'];

// Concepts under review: no placement is live until one is chosen. Google's policy asks that
// every customer is invited the same way — no incentives, and no asking only happy guests.
const ReviewPrompts = createContext<{ placements: ReviewPlacement[]; href?: string }>({
  placements: [],
  href: business.googleReviewUrl,
});

export function ReviewPromptProvider({
  placements,
  href = business.googleReviewUrl,
  children,
}: {
  placements: ReviewPlacement[];
  href?: string;
  children: ReactNode;
}) {
  return <ReviewPrompts.Provider value={{ placements, href }}>{children}</ReviewPrompts.Provider>;
}

function ReviewLink({ className, children }: { className: string; children: ReactNode }) {
  const { href } = useContext(ReviewPrompts);
  const { t } = useLocale();
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true">
        <BrandIcon name="arrow-up-right" className="ui-icon" />
      </span>
      <span className="sr-only">{t(' (opens in a new tab)')}</span>
    </a>
  );
}

function Stars() {
  // Decoration only: an invitation to rate, never a displayed score.
  return (
    <span className="review-stars" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <BrandIcon name="star" key={index} />
      ))}
    </span>
  );
}

export function GoogleReviewPrompt({ placement }: { placement: ReviewPlacement }) {
  const { placements, href } = useContext(ReviewPrompts);
  const { t } = useLocale();
  const titleId = useId();
  if (!href || !placements.includes(placement)) return null;

  if (placement === 'takeout') {
    return (
      <p className="review-nudge">
        <BrandIcon name="star" className="ui-icon" />
        <span>{t('Already ordered?')}</span>
        <ReviewLink className="text-link">{t('Leave a Google review')}</ReviewLink>
      </p>
    );
  }

  if (placement === 'footer') {
    return (
      <section className="review-strip" aria-labelledby={titleId}>
        <Stars />
        <h2 id={titleId}>
          {t('Good food? Good mood?')} <em>{t('Share it on Google.')}</em>
        </h2>
        <ReviewLink className="button">{t('Review us on Google')}</ReviewLink>
      </section>
    );
  }

  return (
    <section className="review-card" aria-labelledby={titleId}>
      <BrandIllustration name="mascot-noodles" alt="" className="review-card-mascot" />
      <div>
        <p className="eyebrow">{t('AFTER YOUR MEAL')}</p>
        <h2 id={titleId}>
          {t('Loved your noodles?')}
          <br />
          <em>{t('Tell your neighbors.')}</em>
        </h2>
        <p>
          {t(
            'A quick Google review helps people in Woburn find a good bowl. Honest thoughts are always welcome.',
          )}
        </p>
        <div className="review-card-action">
          <ReviewLink className="button">{t('Review us on Google')}</ReviewLink>
          <Stars />
        </div>
      </div>
    </section>
  );
}
