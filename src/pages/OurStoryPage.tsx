import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { FoodImage } from '../components/FoodImage';
import { BrandIllustration } from '../components/BrandIllustration';
import { StoryVideoHero, type StoryMotion } from '../components/StoryVideoHero';

export function OurStoryPage({ motion = 'auto' }: { motion?: StoryMotion }) {
  return (
    <>
      <title>Our story — Joy, Marcus &amp; Leo · Rollin’ Asia</title>
      <SiteHeader page="story" />
      <main id="main-content" className="our-story-page">
        <StoryVideoHero motion={motion} />
        <section className="story-introduction" aria-labelledby="story-introduction-title">
          <p className="eyebrow">CHINESE COMFORT FOOD. MADE WITH JOY.</p>
          <h2 id="story-introduction-title">
            Noodles at the heart.
            <br />
            <em>People at the center.</em>
          </h2>
          <p>
            Rollin’ Asia grows from Joy’s love of Chinese home cooking and the simple happiness of
            sharing a meal. It’s the warmth of a family kitchen, carried into your day.
          </p>
        </section>
        <section className="story-origins" aria-label="How our story began">
          <article>
            <p className="eyebrow">01 / OUR ROOTS</p>
            <h2>
              Before Rollin’ Asia,
              <br />
              <em>there was home.</em>
            </h2>
            <p>
              Joy’s love of Chinese cooking began with her mother and grandmother. From them, she
              learned the pleasure of making something good for the people you love, and bringing
              everyone together to enjoy it.
            </p>
            <p>
              Those family roots still shape what she loves about food: the comfort of a familiar
              dish, the care that goes into it, and the company around the table.
            </p>
            <BrandIllustration name="mascot-wok" alt="Our mascot cooking at a wok" />
          </article>
          <article>
            <p className="eyebrow">02 / A NEW CHAPTER</p>
            <h2>
              A new chapter.
              <br />
              <em>A familiar love.</em>
            </h2>
            <p>
              After a career in tech, Joy chose to follow the passion that had always felt like
              home: cooking. Rollin’ Asia is that next chapter, a way to bring the food she loves
              beyond her own kitchen and into the everyday lives of her community.
            </p>
            <p>
              Noodles are at the heart of it. A comforting bowl for a busy day. Dumplings to pass
              between friends. A meal that gives people a reason to pause and spend a little time
              together.
            </p>
            <a className="text-link" href="/">
              Get to know our food <span aria-hidden="true">↗</span>
            </a>
          </article>
        </section>
        <section className="story-family" id="our-family" aria-labelledby="story-family-title">
          <figure className="story-family-portrait">
            <FoodImage
              image="joy-marcus-leo"
              alt="Joy, her husband Marcus, and their son Leo sharing a meal at home"
              sizes="(max-width: 800px) 100vw, 55vw"
            />
            <figcaption>JOY, MARCUS &amp; LEO · THE HEART OF OUR STORY</figcaption>
          </figure>
          <div className="story-family-copy">
            <p className="eyebrow">THE PEOPLE BEHIND THE BOWLS</p>
            <h2 id="story-family-title">
              Joy, Marcus &amp; Leo.
              <br />
              <em>The heart of it all.</em>
            </h2>
            <p>
              At home, Joy shares life with her husband, Marcus, and their son, Leo. Cooking for her
              family keeps those early lessons close, connecting the generations who taught her with
              the next one growing up around the table.
            </p>
            <p>
              That’s the feeling behind Rollin’ Asia: good food, good company, and a warm welcome.
              Whether you’re picking up lunch, feeding your family, or gathering with friends, Joy
              hopes there’s a little of that feeling in every bowl you bring home.
            </p>
            <p className="story-family-signoff">From our family. To your table.</p>
          </div>
        </section>
        <section className="story-food-moment" aria-label="Food that brings us together">
          <FoodImage
            image="campaign-20"
            alt="Noodles, dumplings, and rice shared around a table in Rollin’ Asia takeout packaging"
            sizes="100vw"
          />
          <p>
            Good food.
            <br />
            <em>Better together.</em>
          </p>
        </section>
        <section className="story-next" aria-labelledby="story-next-title">
          <BrandIllustration name="mascot-feast" alt="Our mascot sharing a joyful spread of food" />
          <div>
            <p className="eyebrow">THERE’S ALWAYS ROOM FOR ANOTHER BOWL</p>
            <h2 id="story-next-title">
              Make yourself
              <br />
              <em>at home.</em>
            </h2>
            <p>
              A quick lunch. Dinner with your people. A table full of friends. Let’s make it a good
              meal.
            </p>
            <div className="story-next-links">
              <a className="button" href="/">
                Explore the menu <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="/catering">
                Bring everyone together <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter motion={motion} />
    </>
  );
}
