import { useLocale } from '../i18n';
import { useId } from 'react';
import { BrandIcon, type IconName } from './BrandIcon';
import { BrandIllustration } from './BrandIllustration';
import { AnimatedBrandIcon } from './AnimatedBrandIcon';
import { DeliveryMascot } from './DeliveryMascot';
import type { StoryMotion } from './StoryVideoHero';

const values: { id: string; title: string; copy: string; icon: IconName }[] = [
  {
    id: 'roots',
    title: 'Rooted in home.',
    copy: 'Chinese home cooking is our starting point. Lessons passed through generations, carried into every new chapter.',
    icon: 'dumplings',
  },
  {
    id: 'care',
    title: 'Made with care.',
    copy: 'A comforting bowl of noodles. Dumplings to pass around. The care that goes into a meal is what makes it feel like home.',
    icon: 'noodles',
  },
  {
    id: 'together',
    title: 'Better together.',
    copy: 'Lunch with coworkers, dinner with family, friends around the table. Good food gives us a reason to spend a little time together.',
    icon: 'rice-bowls',
  },
  {
    id: 'joy',
    title: 'A little Joy.',
    copy: 'From a career in tech to a life in the kitchen, Joy followed what she loves. Sharing that feeling with her community is at the heart of it all.',
    icon: 'takeout',
  },
];

export function StoryValues({ motion = 'auto' }: { motion?: StoryMotion }) {
  const { t } = useLocale();
  const titleId = useId();
  return (
    <section className="story-values" aria-labelledby={titleId}>
      <div className="story-values-grid">
        <header className="story-values-heading">
          <p className="eyebrow">{t('WHAT WE BRING TO THE TABLE')}</p>
          <h2 id={titleId}>
            {t('A little home.')}
            <br />
            <em>{t('In everything we do.')}</em>
          </h2>
        </header>
        <div className="story-values-welcome" aria-hidden="true">
          <BrandIllustration name="mascot-wave" alt="" />
          <p>
            {t('Family roots.')}
            <br />
            {t('Neighborhood heart.')}
          </p>
        </div>
        {values.map((value, index) => (
          <article
            className={`story-value-card story-value-card--${value.id}`}
            key={value.id}
            data-icon-motion={motion}
          >
            <span className="story-value-number" aria-hidden="true">
              0{index + 1}
            </span>
            <h3>{t(value.title)}</h3>
            <p>{t(value.copy)}</p>
            {value.icon === 'takeout' ? (
              <AnimatedBrandIcon
                name="takeout"
                label={t('Animate the takeout box')}
                motion={motion}
              />
            ) : (
              <BrandIcon name={value.icon} className="category-icon story-value-icon" />
            )}
          </article>
        ))}
        <div className="story-values-seal">
          <span className="eyebrow" aria-hidden="true">
            {t('FROM OUR FAMILY')}
          </span>
          <p aria-hidden="true">
            {t('To your')}
            <br />
            <em>{t('table.')}</em>
          </p>
          <DeliveryMascot motion={motion} />
        </div>
      </div>
    </section>
  );
}
