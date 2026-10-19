import { BrandIcon } from '../components/BrandIcon';
import { useLocale } from '../i18n';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { FoodImage } from '../components/FoodImage';
import { BrandIllustration } from '../components/BrandIllustration';
import { StoryVideoHero, type StoryMotion } from '../components/StoryVideoHero';
import { StoryValues } from '../components/StoryValues';
import { StoryExplore } from '../components/StoryExplore';
import { StoryInvitation } from '../components/StoryInvitation';
import { useDocumentTitle } from '../lib/client';
import { pageMetadata } from '../data/pages';

export function OurStoryPage({ motion = 'auto' }: { motion?: StoryMotion }) {
  const { t } = useLocale();
  useDocumentTitle(pageMetadata.story.title);
  return (
    <>
      <SiteHeader page="story" motion={motion} />
      <main id="main-content" className="our-story-page">
        <StoryVideoHero motion={motion} />
        <section className="story-introduction" aria-labelledby="story-introduction-title">
          <p className="eyebrow">{t('CHINESE COMFORT FOOD. MADE WITH JOY.')}</p>
          <h2 id="story-introduction-title">
            {t('Noodles at the heart.')}
            <br />
            <em>{t('People at the center.')}</em>
          </h2>
          <p>
            {t(
              'Rollin’ Asia grows from Joy’s love of Chinese home cooking and the simple happiness of sharing a meal. It’s the warmth of a family kitchen, carried into your day.',
            )}
          </p>
        </section>
        <section className="story-origins" aria-label={t('How our story began')}>
          <article>
            <p className="eyebrow">{t('01 / OUR ROOTS')}</p>
            <h2>
              {t('Before Rollin’ Asia,')}
              <br />
              <em>{t('there was home.')}</em>
            </h2>
            <p>
              {t(
                'Joy’s love of Chinese cooking began with her mother and grandmother. From them, she learned the pleasure of making something good for the people you love, and bringing everyone together to enjoy it.',
              )}
            </p>
            <p>
              {t(
                'Those family roots still shape what she loves about food: the comfort of a familiar dish, the care that goes into it, and the company around the table.',
              )}
            </p>
            <BrandIllustration name="mascot-wok" alt={t('Our mascot cooking at a wok')} />
          </article>
          <article>
            <p className="eyebrow">{t('02 / A NEW CHAPTER')}</p>
            <h2>
              {t('A new chapter.')}
              <br />
              <em>{t('A familiar love.')}</em>
            </h2>
            <p>
              {t(
                'After a career in tech, Joy chose to follow the passion that had always felt like home: cooking. Rollin’ Asia is that next chapter, a way to bring the food she loves beyond her own kitchen and into the everyday lives of her community.',
              )}
            </p>
            <p>
              {t(
                'Noodles are at the heart of it. A comforting bowl for a busy day. Dumplings to pass between friends. A meal that gives people a reason to pause and spend a little time together.',
              )}
            </p>
            <a className="text-link" href="/">
              {t('Get to know our food ')}
              <span aria-hidden="true">
                <BrandIcon name="arrow-up-right" className="ui-icon" />
              </span>
            </a>
          </article>
        </section>
        <section className="story-family" id="our-family" aria-labelledby="story-family-title">
          <figure className="story-family-portrait">
            <FoodImage
              image="joy-marcus-leo"
              alt={t('Joy, her husband Marcus, and their son Leo sharing a meal at home')}
              sizes="(max-width: 800px) 100vw, 55vw"
            />
            <figcaption>{t('JOY, MARCUS & LEO · THE HEART OF OUR STORY')}</figcaption>
          </figure>
          <div className="story-family-copy">
            <p className="eyebrow">{t('THE PEOPLE BEHIND THE BOWLS')}</p>
            <h2 id="story-family-title">
              {t('Joy, Marcus & Leo.')}
              <br />
              <em>{t('The heart of it all.')}</em>
            </h2>
            <p>
              {t(
                'At home, Joy shares life with her husband, Marcus, and their son, Leo. Cooking for her family keeps those early lessons close, connecting the generations who taught her with the next one growing up around the table.',
              )}
            </p>
            <p>
              {t(
                'That’s the feeling behind Rollin’ Asia: good food, good company, and a warm welcome. Whether you’re picking up lunch, feeding your family, or gathering with friends, Joy hopes there’s a little of that feeling in every bowl you bring home.',
              )}
            </p>
            <p className="story-family-signoff">{t('From our family. To your table.')}</p>
          </div>
        </section>
        <StoryValues motion={motion} />
        <StoryExplore motion={motion} />
        <StoryInvitation />
      </main>
      <SiteFooter motion={motion} />
    </>
  );
}
