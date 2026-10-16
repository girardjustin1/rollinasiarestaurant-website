import { BrandIcon } from './BrandIcon';
import { FoodImage } from './FoodImage';
import {
  cateringContact,
  cateringEmailHref,
  cateringGroups,
  cateringPrice,
} from '../data/catering';

export function CateringMenu() {
  return (
    <section className="catering-menu" id="catering-menu" aria-labelledby="catering-menu-title">
      <div className="catering-menu-heading">
        <div>
          <p className="eyebrow">GOOD FOOD. BY THE TRAY.</p>
          <h2 id="catering-menu-title">
            A bigger helping
            <br />
            <em>of happiness.</em>
          </h2>
          <p>
            Build your spread with shareable favorites, fresh salads, and something good for
            everyone.
          </p>
        </div>
        <aside className="catering-notice" aria-label="Catering advance notice">
          <img src="/icons/rounded/service-catering.svg" alt="" width="56" height="56" />
          <strong>A little planning. A lot of Joy.</strong>
          <p>
            Please submit catering orders at least{' '}
            <b>{cateringContact.advanceDays} days in advance.</b>
          </p>
          <a className="text-link" href={cateringEmailHref}>
            Let’s plan your spread <BrandIcon name="arrow" />
          </a>
        </aside>
      </div>

      <nav className="catering-menu-nav" aria-label="Catering menu categories">
        <a href="#catering-noodles">
          <BrandIcon name="noodles" />
          Noodles
        </a>
        <a href="#catering-appetizers">
          <BrandIcon name="dumplings" />
          Appetizers
        </a>
        <a href="#catering-entrees">
          <BrandIcon name="crispy-favorites" />
          Entrées
        </a>
        <a href="#catering-sides">
          <BrandIcon name="rice-bowls" />
          For the table
        </a>
      </nav>

      <section
        className="catering-noodle-feature"
        id="catering-noodles"
        aria-labelledby="catering-noodles-title"
      >
        <FoodImage
          image="catering-noodles"
          alt="Illustrative catering pans of Shaanxi mixed noodles and Zha jiang mian, with a generous noodle lift"
          sizes="(max-width: 760px) 100vw, 55vw"
        />
        <div>
          <p className="eyebrow">NOODLES AT THE CENTER. ALWAYS.</p>
          <h3 id="catering-noodles-title">
            More noodles.
            <br />
            <em>More good moods.</em>
          </h3>
          <p>Let’s build your gathering around the heart of our kitchen.</p>
          <ul>
            <li>Shaanxi mixed noodles</li>
            <li>Zha jiang mian</li>
          </ul>
          <p className="catering-noodle-note">
            Ask us about catering portions. Tray sizes and pricing are confirmed with your inquiry.
          </p>
          <a className="text-link" href={cateringEmailHref}>
            Talk noodle trays <BrandIcon name="arrow" />
          </a>
        </div>
      </section>

      {cateringGroups.map((group) => (
        <section
          className="catering-menu-group"
          id={`catering-${group.id}`}
          key={group.id}
          aria-labelledby={`catering-${group.id}-title`}
        >
          <header>
            <div>
              <p className="eyebrow">MADE FOR SHARING</p>
              <h3 id={`catering-${group.id}-title`}>{group.name}</h3>
              <p>{group.intro}</p>
            </div>
            <span
              className="catering-dish-count"
              aria-label={`${group.dishes.length} ${group.dishes.length === 1 ? 'dish' : 'dishes'}`}
            >
              {String(group.dishes.length).padStart(2, '0')}
            </span>
          </header>
          {group.image && (
            <FoodImage
              image={group.image}
              alt={group.imageAlt ?? ''}
              className="catering-group-photo"
              sizes="90vw"
            />
          )}
          <div className="catering-dish-list">
            {group.dishes.map((dish) => (
              <article
                className="catering-dish"
                key={dish.id}
                aria-labelledby={`catering-dish-${dish.id}`}
              >
                <div className="catering-dish-copy">
                  <h4 id={`catering-dish-${dish.id}`}>{dish.name}</h4>
                  {dish.chiliCount && (
                    <span
                      className="catering-spice"
                      role="img"
                      aria-label={`${dish.chiliCount} chili spice marker${dish.chiliCount === 1 ? '' : 's'}`}
                    >
                      {Array.from({ length: dish.chiliCount }, (_, index) => (
                        <img
                          key={index}
                          src="/icons/rounded/accent-chili.svg"
                          alt=""
                          width="22"
                          height="22"
                        />
                      ))}
                    </span>
                  )}
                  {dish.description && <p>{dish.description}</p>}
                </div>
                <dl className="catering-portions" aria-label={`${dish.name} portions and prices`}>
                  {dish.portions.map((portion) => (
                    <div key={portion.label}>
                      <dt>{portion.label}</dt>
                      <dd>{cateringPrice(portion.price)}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>
      ))}
      <div className="catering-menu-footnote">
        <p>
          Tell us your guest count and we’ll help you choose quantities. Please share allergies and
          dietary needs when you inquire.
        </p>
        <p>All prices in USD. Food and packaging imagery is illustrative.</p>
      </div>
    </section>
  );
}
