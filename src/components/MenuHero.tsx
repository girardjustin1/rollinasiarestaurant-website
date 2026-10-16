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

function DragonRibbonArtwork() {
  return (
    <>
      <path
        className="hero-transition-surface"
        d="M0 0H900V35C820 50 785 124 715 150C630 184 570 222 472 220C350 216 298 120 190 132C102 143 51 191 0 183Z"
      />
      <g className="hero-dragon">
        <path
          className="hero-dragon-body"
          d="M-65 112C70 13 168 71 278 113C410 188 470 223 578 166C662 125 674 75 744 78"
        />
        <path
          className="hero-dragon-trail"
          d="M-40 170C88 75 177 113 285 157C412 218 492 254 595 200M-35 48C99-9 189 36 300 83"
        />
        <path
          className="hero-dragon-mane"
          d="m665 97 9-36 17 12 12-37 17 22 20-31 7 40 21-14-3 41-31 37-32-3-17 16-2-30-26 4Z"
        />
        <path
          className="hero-dragon-head"
          d="M700 106C690 81 704 57 728 52L740 34L743 57C764 42 786 49 794 61L817 64L829 81L857 90Q867 94 860 105L831 114Q818 127 792 126L780 144L758 143L746 129Q718 131 700 106Z"
        />
        <path
          className="hero-dragon-horns"
          d="M749 63C751 39 765 28 760 8M755 37l-16-11m20-4 14-8M716 63c-7-16-17-23-19-41m8 19-16-3"
        />
        <path
          className="hero-dragon-whiskers"
          d="M835 94C878 80 894 48 867 40C850 36 844 52 858 58M830 113C877 116 891 148 865 160C850 167 833 156 844 147"
        />
        <path
          className="hero-dragon-detail"
          d="m773 78 19 4-9 7m12 16q22 8 43-3m-81 12 10 13 10-10M33 83q7 18 22 13m25-18q6 20 22 15m27-12q5 20 22 16m31-5q1 20 19 20m32-5q-3 19 15 22m31 0q-5 19 12 24m32 4q-7 19 10 25m32 8q-8 18 8 26m34 3q-4 17 13 20m34-7q3 17 19 12m28-19q8 15 22 6m22-24q12 12 23 1m17-26q13 9 24-4"
        />
        <circle className="hero-dragon-eye" cx="785" cy="83" r="2.6" />
        <path className="hero-dragon-nostril" d="m848 96 3 1" />
      </g>
    </>
  );
}

function HeroTransition({ stacked = false }: { stacked?: boolean }) {
  return (
    <svg
      className={`hero-transition hero-transition--${stacked ? 'stacked' : 'desktop'}`}
      viewBox={stacked ? '0 0 900 260' : '0 0 260 900'}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* The same dragon winds across the photo on small screens and up its edge on desktop. */}
      <g transform={stacked ? undefined : 'translate(0 900) rotate(-90)'}>
        <DragonRibbonArtwork />
      </g>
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
      </div>
      <div className="menu-hero-image">
        <FoodImage
          image="campaign-20"
          alt="A shared spread of Rollin’ Asia noodles, dumplings, rice, and crispy favorites in branded takeout containers"
          eager
          sizes="(max-width: 1050px) 100vw, 56vw"
        />
        <HeroTransition stacked />
        <span className="photo-caption">GOOD FOOD. BETTER TOGETHER.</span>
      </div>
      <HeroTransition />
    </section>
  );
}
