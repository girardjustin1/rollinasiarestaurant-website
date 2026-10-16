import { BrandIcon, type IconName } from '../components/BrandIcon';
import { BrandIllustration } from '../components/BrandIllustration';
import { DumplingMascot } from '../components/DumplingMascot';
import { AnimatedBrandIcon } from '../components/AnimatedBrandIcon';
import { FoodImage } from '../components/FoodImage';
import { InstagramLink } from '../components/InstagramLink';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { CateringMenu } from '../components/CateringMenu';
import { cateringContact, cateringEmailHref } from '../data/catering';

const occasions: { title: string; copy: string; icon: IconName }[] = [
  {
    title: 'The work lunch.',
    copy: 'Team lunches, a project well done, or a very good reason to step away from your desk.',
    icon: 'noodles',
  },
  {
    title: 'The get-together.',
    copy: 'Friends around the table. Family dropping by. The kind of meal that makes everyone stay a little longer.',
    icon: 'dumplings',
  },
  {
    title: 'The just-because.',
    copy: 'Birthdays, milestones, and neighborhood gatherings. Good company is reason enough.',
    icon: 'rice-bowls',
  },
];

const favorites: { label: string; href: string; icon: IconName }[] = [
  { label: 'Noodles', href: '/#noodles', icon: 'noodles' },
  { label: 'Dumplings', href: '/#dumplings', icon: 'dumplings' },
  { label: 'Rice bowls', href: '/#rice-bowls', icon: 'rice-bowls' },
  { label: 'Crispy favorites', href: '/#crispy-favorites', icon: 'crispy-favorites' },
];

const questions = [
  {
    title: 'How do we start planning?',
    answer: `Email ${cateringContact.email} or call ${cateringContact.phone} with your date, guest count, and location. Please submit catering orders at least 3 days in advance.`,
  },
  {
    title: 'What about pickup and delivery?',
    answer:
      'Let us know where and when you’re gathering. We’ll confirm pickup or delivery arrangements and timing together as part of your catering inquiry.',
  },
  {
    title: 'How many people does a tray serve?',
    answer:
      'It depends on the dishes and the rest of your spread. Share your guest count and we’ll help you choose quantities. Our menu lists tray sizes, weights, or piece counts for each dish.',
  },
  {
    title: 'Can we talk about dietary needs?',
    answer:
      'Of course. Share any allergies or dietary requirements when you get in touch so we can discuss the available options before you make plans.',
  },
];

export type CateringConcept = 'editorial' | 'celebration';

export function CateringPage({
  concept = 'editorial',
  motion = 'auto',
}: {
  concept?: CateringConcept;
  motion?: 'auto' | 'off';
}) {
  const celebration = concept === 'celebration';
  return (
    <>
      <title>Catering — Rollin’ Asia · Good food. Great company.</title>
      <SiteHeader page="catering" motion={motion} />
      <main id="main-content" className={`catering-page catering-page--${concept}`}>
        <section className="catering-hero" aria-labelledby="catering-title">
          <div className="catering-intro">
            <div className="catering-intro-title">
              <p className="eyebrow">ROLLIN’ ASIA CATERING · MADE FOR COMING TOGETHER</p>
              <h1 id="catering-title">
                {celebration ? (
                  <>
                    Bring your people.
                    <br />
                    <em>We’ll bring the noodles.</em>
                  </>
                ) : (
                  <>
                    Good food.
                    <br />
                    <em>Great company.</em>
                  </>
                )}
              </h1>
            </div>
            <div className="catering-intro-aside">
              <p>
                Chinese comfort food for the people you bring together. Noodles at the center.
                Dumplings to pass around. A little Joy for everyone.
              </p>
              <a className="text-link" href="#catering-menu">
                Explore the catering menu <BrandIcon name="arrow" />
              </a>
            </div>
            {celebration && (
              <div className="catering-mascot-seal" aria-hidden="true">
                <span>GOOD FOOD. GOOD COMPANY.</span>
                <BrandIllustration name="mascot-feast" alt="" loading="eager" />
              </div>
            )}
          </div>
          <div className="catering-hero-photos">
            <FoodImage
              image={celebration ? 'catering-noodles' : 'catering-spread'}
              alt={
                celebration
                  ? 'Generous catering trays of Chinese noodles, with a noodle lift for sharing'
                  : 'A catering spread of noodle trays, dumplings, chicken wings, lemongrass chicken, and rice'
              }
              eager
              sizes={celebration ? '(max-width: 650px) 100vw, 66vw' : '100vw'}
            />
            {celebration && (
              <FoodImage
                image="catering-appetizers"
                alt="Catering trays of dumplings, wings, and fresh salads"
                eager
                sizes="(max-width: 650px) 40vw, 34vw"
              />
            )}
            <span className="catering-photo-label">PASS THE NOODLES. STAY A WHILE.</span>
          </div>
        </section>

        <CateringMenu motion={motion} />

        <section className="catering-occasions" aria-labelledby="occasions-title">
          <div className="catering-section-heading">
            <p className="eyebrow">A FEW OF OUR FAVORITE REASONS</p>
            <h2 id="occasions-title">
              There’s always room
              <br />
              <em>for a little more Joy.</em>
            </h2>
          </div>
          <div className="catering-occasion-grid">
            {occasions.map((occasion) => (
              <article key={occasion.title}>
                <AnimatedBrandIcon
                  name={occasion.icon}
                  label={`Animate ${occasion.title.toLowerCase().replace(/\.$/, '')} icon`}
                  motion={motion}
                />
                <h3>{occasion.title}</h3>
                <p>{occasion.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="catering-features" aria-label="Food for your gathering">
          <article className="catering-feature">
            <FoodImage
              image="catering-entrees"
              alt="Catering trays of grilled lemongrass chicken, curries, shaking beef, and rice"
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <div>
              <p className="eyebrow">01 / SOMETHING GOOD FOR THE TEAM</p>
              <h2>
                Lunch worth
                <br />
                <em>logging off for.</em>
              </h2>
              <p>
                Trade the usual lunch routine for Chinese comfort food. Think a table of noodles,
                dumplings, rice bowls, and crispy favorites—with everyone finding something to look
                forward to.
              </p>
              <p>Tell us about your team, your timing, and what sounds good.</p>
              <a className="text-link" href="/">
                Find your favorites <BrandIcon name="arrow" />
              </a>
            </div>
          </article>
          <article className="catering-feature">
            <FoodImage
              image="catering-appetizers"
              alt="An appetizer spread in catering trays, ready for passing around"
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <div>
              <p className="eyebrow">02 / YOUR PEOPLE, AROUND THE TABLE</p>
              <h2>
                Less hosting.
                <br />
                <em>More being together.</em>
              </h2>
              <p>
                A birthday. A family catch-up. Friends who don’t need an occasion. Bring the warmth
                of Joy’s kitchen to your gathering, with familiar favorites made for passing around.
              </p>
              <p>Because the best part of a good meal is who you share it with.</p>
              <a className="text-link" href="/our-story">
                Meet the heart of our kitchen <BrandIcon name="arrow" />
              </a>
            </div>
          </article>
        </section>

        <section className="catering-favorites" aria-labelledby="favorites-title">
          <p className="eyebrow">START WITH SOMETHING YOU LOVE</p>
          <h2 id="favorites-title">A good spread starts here.</h2>
          <div>
            {favorites.map((favorite) => (
              <a href={favorite.href} key={favorite.href} data-icon-motion={motion}>
                <BrandIcon name={favorite.icon} className="category-icon" />
                <span>{favorite.label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>

        <section className="catering-inquiry" id="lets-gather" aria-labelledby="inquiry-title">
          <div>
            <p className="eyebrow">LET’S MAKE SOMETHING GOOD HAPPEN</p>
            <h2 id="inquiry-title">
              Got a reason
              <br />
              <em>to gather?</em>
            </h2>
            <DumplingMascot motion={motion} />
          </div>
          <div className="catering-inquiry-copy">
            <p>
              We’d love to hear what you have in mind. Email or call us at least 3 days in advance,
              and bring a few details along:
            </p>
            <ul>
              <li>Your date and time</li>
              <li>How many people are joining</li>
              <li>Where you’re gathering</li>
              <li>Your favorite dishes and any dietary needs</li>
            </ul>
            <a className="button" href={cateringEmailHref}>
              Let’s talk catering <span aria-hidden="true">↗</span>
            </a>
            <div className="catering-direct-contact">
              <a href={`mailto:${cateringContact.email}`}>{cateringContact.email}</a>
              <a href={cateringContact.phoneHref}>{cateringContact.phone}</a>
            </div>
            <p className="catering-contact-handle">
              <InstagramLink>Follow along on Instagram</InstagramLink>
            </p>
          </div>
        </section>

        <section className="catering-questions" aria-labelledby="questions-title">
          <h2 id="questions-title">A little more to know.</h2>
          <div>
            {questions.map((question) => (
              <details key={question.title}>
                <summary>
                  {question.title}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{question.answer}</p>
              </details>
            ))}
          </div>
          <p className="catering-image-note">
            Food imagery is illustrative. Catering details are confirmed with your inquiry.
          </p>
        </section>
      </main>
      <SiteFooter motion={motion} />
    </>
  );
}
