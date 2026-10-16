import { useState } from 'react';
import { BrandIllustration } from './BrandIllustration';
import { FoodImage } from './FoodImage';
import type { IllustrationName } from '../data/illustrations';
import type { StoryMotion } from './StoryVideoHero';

const destinations: {
  id: string;
  title: string;
  href: string;
  label: string;
  caption: string;
  seal: string;
  image: string;
  mascot: IllustrationName;
}[] = [
  {
    id: 'menu',
    title: 'The menu',
    href: '/',
    label: 'Explore the menu',
    caption: 'FIND YOUR NEW FAVORITE',
    seal: 'Good noodles.\nGood mood.',
    image: 'campaign-20',
    mascot: 'mascot-noodles',
  },
  {
    id: 'catering',
    title: 'Catering',
    href: '/catering',
    label: 'Explore catering',
    caption: 'BRING YOUR PEOPLE',
    seal: 'More people.\nMore Joy.',
    image: 'catering-spread',
    mascot: 'mascot-feast',
  },
];

export function StoryExplore({ motion = 'auto' }: { motion?: StoryMotion }) {
  const [paused, setPaused] = useState(false);
  return (
    <nav
      className="story-explore"
      aria-label="More from Rollin’ Asia"
      data-motion={motion}
      data-paused={paused}
    >
      <div className="story-explore-heading">
        <p className="eyebrow">THERE’S ALWAYS ROOM FOR ANOTHER BOWL</p>
        {motion === 'auto' && (
          <button
            className="story-explore-control"
            type="button"
            aria-label={
              paused ? 'Resume menu and catering marquees' : 'Pause menu and catering marquees'
            }
            aria-pressed={paused}
            onClick={() => setPaused((previous) => !previous)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              {paused ? <path d="m6 3 11 7-11 7z" /> : <path d="M5 4h3v12H5zm7 0h3v12h-3z" />}
            </svg>
            <span>{paused ? 'Resume motion' : 'Pause motion'}</span>
          </button>
        )}
      </div>
      {destinations.map((destination, index) => (
        <a
          key={destination.id}
          className={`story-explore-link story-explore-link--${destination.id}`}
          href={destination.href}
          aria-label={destination.label}
        >
          <div className="story-explore-label" aria-hidden="true">
            <span>
              0{index + 1} / {destination.title}
            </span>
            <span>
              {destination.caption} <span className="story-explore-arrow">↗</span>
            </span>
          </div>
          <div className="story-explore-track" aria-hidden="true">
            {[0, 1].map((group) => (
              <div className="story-explore-group" key={group}>
                <span className="story-explore-word">{destination.title}</span>
                <span className="story-explore-photo">
                  <FoodImage
                    image={destination.image}
                    alt=""
                    sizes="(max-width: 600px) 130px, 250px"
                  />
                </span>
                <span className="story-explore-word">{destination.title}</span>
                <span className="story-explore-plate">
                  <span>{destination.seal}</span>
                  <span className="story-explore-arrow">↗</span>
                </span>
                <span className="story-explore-mascot">
                  <BrandIllustration name={destination.mascot} alt="" />
                </span>
              </div>
            ))}
          </div>
        </a>
      ))}
    </nav>
  );
}
