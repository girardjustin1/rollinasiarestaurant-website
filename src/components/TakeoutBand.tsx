import { useLocale } from '../i18n';
import { FoodImage } from './FoodImage';
import { OrderPartners } from './OrderPartners';
import { DeliveryBadge } from './DeliveryBadge';
import { GoogleReviewPrompt } from './GoogleReviewPrompt';
import type { StoryMotion } from './StoryVideoHero';
export function TakeoutBand({ motion = 'auto' }: { motion?: StoryMotion }) {
  const { t } = useLocale();
  return (
    <section className="takeout-band" id="delivery" aria-labelledby="takeout-title">
      <div className="takeout-band-copy">
        <p className="eyebrow">{t('FROM OUR KITCHEN TO YOUR TABLE')}</p>
        <h2 id="takeout-title">
          {t('Bring a little')}
          <br />
          <em>{t('Joy home.')}</em>
        </h2>
        <p>
          {t(
            'Your favorite spot might be your couch, your desk, or a table full of friends. Our comfort food goes with you.',
          )}
        </p>
        <OrderPartners />
        <p className="takeout-note">
          {t('Ordering and payment are handled by our delivery partners.')}
        </p>
        <GoogleReviewPrompt placement="takeout" />
      </div>
      <div className="takeout-band-image">
        <FoodImage
          image="campaign-01"
          alt={t('Hands holding a Rollin’ Asia noodle bowl and lifting noodles with chopsticks')}
          sizes="(max-width: 700px) 100vw, 50vw"
        />
        <DeliveryBadge motion={motion} />
      </div>
    </section>
  );
}
