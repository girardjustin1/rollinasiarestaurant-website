import { useId } from 'react';
import { business } from '../data/business';

export function StoryInvitation() {
  const titleId = useId();
  const phoneDigits = business.phone?.replace(/\D/g, '');
  const phoneHref = phoneDigits
    ? `tel:+${phoneDigits.length === 10 ? '1' : ''}${phoneDigits}`
    : undefined;

  return (
    <section className="story-invitation" aria-labelledby={titleId}>
      <div className="story-invitation-main">
        <h2 id={titleId}>
          What are you
          <br />
          waiting for?
        </h2>
        <div className="story-invitation-actions">
          <a className="button" href="/">
            Explore the menu <span aria-hidden="true">↗</span>
          </a>
          {business.phone && phoneHref && (
            <a className="text-link" href={phoneHref}>
              {business.phone}
            </a>
          )}
        </div>
      </div>
      <p className="story-invitation-copy">
        A bowl for yourself. A spread for your people. Wherever you’re eating, let’s make it a good
        meal.
      </p>
    </section>
  );
}
