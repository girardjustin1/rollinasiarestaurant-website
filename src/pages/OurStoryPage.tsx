import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { TakeoutBand } from '../components/TakeoutBand';
import { FoodImage } from '../components/FoodImage';
import { BrandIllustration } from '../components/BrandIllustration';
export function OurStoryPage() {
  return (
    <>
      <title>Our story — Rollin’ Asia</title>
      <SiteHeader page="story" />
      <main id="main-content">
        <section className="story-hero">
          <div>
            <p className="eyebrow">OUR STORY</p>
            <h1>
              Love, passed down.
              <br />
              <em>
                Noodles,
                <br />
                passed around.
              </em>
            </h1>
            <p>
              Chinese home cooking.
              <br />
              The people we love.
              <br />A little Joy at every table.
            </p>
          </div>
          <img
            src="/images/joy-and-son.webp"
            alt="Joy and her son sharing a happy moment outdoors"
          />
        </section>
        <section className="story-mission">
          <p className="eyebrow">WHY WE COOK</p>
          <h2>
            To bring the warmth of home cooking
            <br />
            <em>to more tables, one bowl at a time.</em>
          </h2>
          <span aria-hidden="true">✳</span>
        </section>
        <section className="story-chapter">
          <div className="chapter-number">01 / FAMILY</div>
          <div>
            <h2>Learned at home.</h2>
            <p>
              Joy learned Chinese cooking from her mother and grandmother. Along with the recipes
              came something she still loves about being in the kitchen: making food for people,
              then bringing them together to enjoy it.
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
              After a career in tech, Joy chose to make cooking her next chapter. Cooking for her
              son keeps those family roots close, connecting the people who taught her to cook with
              the person she cooks for today.
            </p>
            <p>
              That feeling is at the heart of Rollin’ Asia. Noodles lead the menu, with an
              invitation to make room for a good meal with family, friends, and community.
            </p>
          </div>
          <FoodImage
            image="campaign-16"
            alt="A comforting Rollin’ Asia rice bowl, ready for a bite"
          />
        </section>
        <TakeoutBand />
      </main>
      <SiteFooter />
    </>
  );
}
