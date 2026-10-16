import { BrandIcon, type IconName } from '../components/BrandIcon';
import { BrandIllustration } from '../components/BrandIllustration';
import { FoodImage } from '../components/FoodImage';
import { InstagramLink } from '../components/InstagramLink';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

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
    answer:
      'Say hello on Instagram with your date, guest count, and location. Tell us what you’re celebrating and the dishes you have in mind, and we’ll talk through the possibilities.',
  },
  {
    title: 'What about pickup and delivery?',
    answer:
      'Let us know where and when you’re gathering. Pickup or delivery arrangements, quantities, pricing, and timing are confirmed together as part of your catering inquiry.',
  },
  {
    title: 'Can we talk about dietary needs?',
    answer:
      'Of course. Share any allergies or dietary requirements when you get in touch so we can discuss the available options before you make plans.',
  },
];

export type CateringConcept = 'editorial' | 'celebration';

export function CateringPage({ concept = 'editorial' }: { concept?: CateringConcept }) {
  const celebration = concept === 'celebration';
  return (
    <>
      <title>Catering — Rollin’ Asia · Good food. Great company.</title>
      <SiteHeader page="catering" />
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
              <a className="text-link" href="#lets-gather">
                Let’s plan a gathering <BrandIcon name="arrow" />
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
              image={celebration ? 'campaign-01' : 'campaign-20'}
              alt={
                celebration
                  ? 'Hands holding a Rollin’ Asia noodle bowl, with noodles lifted by chopsticks'
                  : 'Noodles, dumplings, rice, and crispy chicken shared around a table in Rollin’ Asia takeout packaging'
              }
              eager
              sizes={celebration ? '(max-width: 650px) 100vw, 66vw' : '100vw'}
            />
            {celebration && (
              <FoodImage
                image="campaign-10"
                alt="A dumpling lifted from a tray of dumplings with dipping sauce"
                eager
                sizes="(max-width: 650px) 40vw, 34vw"
              />
            )}
            <span className="catering-photo-label">PASS THE NOODLES. STAY A WHILE.</span>
          </div>
        </section>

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
                <BrandIcon name={occasion.icon} />
                <h3>{occasion.title}</h3>
                <p>{occasion.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="catering-features" aria-label="Food for your gathering">
          <article className="catering-feature">
            <FoodImage
              image="campaign-15"
              alt="Opening a branded Rollin’ Asia takeout box of golden chicken katsu and rice"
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
              image="campaign-10"
              alt="Hands sharing dumplings in a Rollin’ Asia takeout tray"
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
              <a href={favorite.href} key={favorite.href}>
                <BrandIcon name={favorite.icon} />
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
            <BrandIllustration name="mascot-dumplings" alt="Our mascot hugging a dumpling" />
          </div>
          <div className="catering-inquiry-copy">
            <p>
              We’d love to hear what you have in mind. Start a conversation with us on Instagram and
              bring a few details along:
            </p>
            <ul>
              <li>Your date and time</li>
              <li>How many people are joining</li>
              <li>Where you’re gathering</li>
              <li>Your favorite dishes and any dietary needs</li>
            </ul>
            <InstagramLink className="button">Let’s talk catering</InstagramLink>
            <p className="catering-contact-handle">@rolling_asia_woburn</p>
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
      <SiteFooter />
    </>
  );
}
