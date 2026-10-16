import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { TakeoutBand } from '../components/TakeoutBand';
import { FoodImage } from '../components/FoodImage';
import { BrandIllustration } from '../components/BrandIllustration';
export function OurStoryPage() {
  return (
    <>
      <title>Our story — Joy, Marcus &amp; Leo · Rollin’ Asia</title>
      <SiteHeader page="story" />
      <main id="main-content">
        <section className="story-hero">
          <div>
            <p className="eyebrow">OUR STORY · JOY, MARCUS &amp; LEO</p>
            <h1>
              From our family.
              <br />
              <em>To your table.</em>
            </h1>
            <p>
              Meet Joy, her husband Marcus, and their son Leo. Rollin’ Asia grows from a love of
              Chinese home cooking and the simple happiness of sharing a meal.
            </p>
          </div>
          <figure className="story-family-portrait">
            <FoodImage
              image="joy-marcus-leo"
              alt="Joy, her husband Marcus, and their son Leo sharing a meal at home"
              eager
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <figcaption>JOY, MARCUS &amp; LEO · THE HEART OF OUR STORY</figcaption>
          </figure>
        </section>
        <section className="story-mission">
          <p className="eyebrow">WHY WE COOK</p>
          <h2>
            A love of cooking, passed down.
            <br />
            <em>A little feeling of home, shared with you.</em>
          </h2>
          <span aria-hidden="true">✳</span>
        </section>
        <section className="story-chapter">
          <div className="chapter-number">01 / FAMILY</div>
          <div>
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
          </div>
          <BrandIllustration name="mascot-wok" alt="Our mascot cooking at a wok" />
        </section>
        <section className="story-chapter story-chapter--second">
          <div className="chapter-number">02 / A NEW CHAPTER</div>
          <div>
            <h2>
              A new chapter.
              <br />
              <em>The same love of cooking.</em>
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
          </div>
          <FoodImage
            image="campaign-20"
            alt="Noodles, dumplings, and rice shared around a table in Rollin’ Asia takeout packaging"
          />
        </section>
        <section className="story-chapter">
          <div className="chapter-number">03 / OUR FAMILY, YOUR TABLE</div>
          <div>
            <h2>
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
          </div>
          <BrandIllustration name="mascot-feast" alt="Our mascot sharing a joyful spread of food" />
        </section>
        <TakeoutBand />
      </main>
      <SiteFooter />
    </>
  );
}
