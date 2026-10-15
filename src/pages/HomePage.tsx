import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { TakeoutBand } from '../components/TakeoutBand';
import { FoodImage } from '../components/FoodImage';
import { BrandIcon } from '../components/BrandIcon';
import { categories } from '../data/menu';
import { BrandIllustration } from '../components/BrandIllustration';
export function HomePage() {
  return (
    <>
      <title>Rollin’ Asia — Good food. Good mood.</title>
      <SiteHeader page="home" />
      <main id="main-content">
        <section className="home-hero">
          <div>
            <p className="eyebrow">CHINESE COMFORT FOOD · MADE WITH JOY</p>
            <h1>
              Good food.
              <br />
              <em>Good mood.</em>
            </h1>
            <p>
              A bowl of noodles. A table of friends.
              <br />A little comfort, wherever you are.
            </p>
            <a className="button" href="/menu">
              Meet the menu <BrandIcon name="arrow" />
            </a>
          </div>
          <FoodImage
            image="campaign-20"
            alt="Friends sharing a Rollin’ Asia takeout spread"
            eager
          />
          <BrandIllustration
            className="home-mascot"
            name="mascot-noodles"
            loading="eager"
            alt="Rollin’ Asia’s noodle-loving mascot"
          />
        </section>
        <div className="brand-marquee" aria-hidden="true">
          NOODLES FIRST ✳ ALWAYS ROOM FOR DUMPLINGS ✳ GOOD FOOD. GOOD MOOD.
        </div>
        <section className="home-categories">
          <p className="eyebrow">FIND YOUR KIND OF COMFORT</p>
          <h2>
            What are you
            <br />
            <em>in the mood for?</em>
          </h2>
          <div>
            {categories.map((category) => (
              <a key={category.id} href={`/menu#${category.id}`}>
                <BrandIcon name={category.id} />
                <h3>{category.name}</h3>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>
        <section className="family-intro">
          <img
            src="/images/joy-and-son.webp"
            alt="Joy smiling with her son outdoors"
            loading="lazy"
          />
          <div>
            <p className="eyebrow">THE HEART OF OUR KITCHEN</p>
            <h2>
              Love, passed down.
              <br />
              <em>Noodles, passed around.</em>
            </h2>
            <p>
              Joy learned Chinese cooking from her mother and grandmother. After a career in tech,
              she chose to follow that passion into a new chapter: making food that brings people
              together.
            </p>
            <a className="text-link" href="/our-story">
              Get to know Joy <BrandIcon name="arrow" />
            </a>
          </div>
        </section>
        <TakeoutBand />
      </main>
      <SiteFooter />
    </>
  );
}
