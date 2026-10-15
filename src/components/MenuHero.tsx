import { FoodImage } from './FoodImage';

export function NoodleRibbon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`noodle-ribbon ${className}`}
      viewBox="0 0 400 600"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M210-80C-30 60 480 100 210 265S80 445 350 635"
        stroke="currentColor"
        strokeWidth="49"
      />
      <path
        d="M289-65C49 69 550 110 282 277S149 466 421 640"
        stroke="currentColor"
        strokeWidth="15"
      />
      <path
        d="M148-65C-92 69 418 110 150 277S16 466 289 640"
        stroke="currentColor"
        strokeWidth="9"
      />
    </svg>
  );
}
export function MenuHero() {
  return (
    <section className="menu-hero" aria-labelledby="menu-title">
      <div className="menu-hero-copy">
        <p className="eyebrow">THE ROLLIN’ ASIA MENU</p>
        <h1 id="menu-title">
          Good noodles.
          <br />
          <em>Good mood.</em>
        </h1>
        <p className="hero-description">
          Chinese comfort food, from our kitchen to wherever your day takes you.
        </p>
        <div className="hero-bottom">
          <span className="tiny-star" aria-hidden="true">
            ✳
          </span>
          <p>
            Noodles at the heart.
            <br />A little Joy in every bowl.
          </p>
        </div>
        <NoodleRibbon />
      </div>
      <div className="menu-hero-image">
        <FoodImage
          image="campaign-20"
          alt="A shared spread of Rollin’ Asia noodles, dumplings, rice, and crispy favorites in branded takeout containers"
          eager
          sizes="(max-width: 700px) 100vw, 56vw"
        />
        <span className="photo-caption">GOOD FOOD. BETTER TOGETHER.</span>
      </div>
    </section>
  );
}
