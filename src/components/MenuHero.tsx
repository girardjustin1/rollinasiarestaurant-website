import { useLocale } from '../i18n';
import { FoodImage } from './FoodImage';
import { BrandIcon } from './BrandIcon';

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

function HeroTransition({ stacked = false }: { stacked?: boolean }) {
  // Flowing noodle curves join the copy and photography in both orientations.
  return stacked ? (
    <svg
      className="hero-transition hero-transition--stacked"
      viewBox="0 0 600 160"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="hero-transition-surface"
        d="M0 0H600V46C534 28 496 116 390 118C280 120 208 54 120 91C61 116 26 141 0 125Z"
      />
      <path
        className="hero-transition-noodle"
        d="M-25 38C42 105 93 29 185 48C277 67 340 111 428 80C514 50 543 1 625 25L625 49C542 23 519 76 432 102C341 131 269 88 181 70C92 51 44 130-25 64Z"
      />
      <path
        className="hero-transition-line"
        d="M-25 12C47 78 94 5 188 25C283 45 344 88 425 57C506 27 546-21 625 2"
      />
    </svg>
  ) : (
    <svg
      className="hero-transition hero-transition--desktop"
      viewBox="0 0 240 600"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="hero-transition-surface"
        d="M0 0H55C58 65 144 95 154 170C164 238 218 271 220 330C225 397 126 425 112 488C97 552 130 578 127 600H0Z"
      />
      <path
        className="hero-transition-noodle"
        d="M10-25C7 67 100 107 106 183C112 250 180 283 179 342C180 397 83 441 70 492C54 548 88 586 82 625H111C118 580 92 544 111 494C132 435 208 394 203 337C198 273 138 235 135 180C130 106 43 57 42-25Z"
      />
      <path
        className="hero-transition-line"
        d="M-13-25C-16 82 76 117 81 190C87 261 154 293 151 348C148 399 57 444 45 497C32 553 63 593 53 625"
      />
    </svg>
  );
}

export function MenuHero() {
  const { t } = useLocale();
  return (
    <section className="menu-hero" aria-labelledby="menu-title">
      <div className="menu-hero-copy">
        <p className="eyebrow">{t('THE ROLLIN’ ASIA MENU')}</p>
        <h1 id="menu-title">
          {t('Good noodles.')}
          <br />
          <em>{t('Good mood.')}</em>
        </h1>
        <p className="hero-description">
          {t('Chinese comfort food, from our kitchen to wherever your day takes you.')}
        </p>
        <div className="hero-bottom">
          <span className="tiny-star" aria-hidden="true">
            <BrandIcon name="asterisk" className="ui-icon" />
          </span>
          <p>
            {t('Noodles at the heart.')}
            <br />
            {t('A little Joy in every bowl.')}
          </p>
        </div>
      </div>
      <div className="menu-hero-image">
        <FoodImage
          image="campaign-20"
          alt={t(
            'A shared spread of Rollin’ Asia noodles, dumplings, rice, and crispy favorites in branded takeout containers',
          )}
          eager
          sizes="(max-width: 1050px) 100vw, 56vw"
        />
        <HeroTransition stacked />
        <span className="photo-caption">{t('GOOD FOOD. BETTER TOGETHER.')}</span>
      </div>
      <HeroTransition />
    </section>
  );
}
