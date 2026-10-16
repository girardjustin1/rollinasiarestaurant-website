import { useState } from 'react';
import { BrandIcon, type IconName } from './BrandIcon';

export function AnimatedBrandIcon({
  name,
  label,
  motion = 'auto',
}: {
  name: IconName;
  label: string;
  motion?: 'auto' | 'off';
}) {
  const [play, setPlay] = useState(0);
  const [tapped, setTapped] = useState(false);
  return (
    <button
      type="button"
      className="animated-brand-icon"
      aria-label={label}
      data-icon-motion={motion}
      data-icon-tapped={tapped}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setTapped(false);
      }}
      onBlur={() => setTapped(false)}
      onClick={() => {
        setTapped(true);
        setPlay((previous) => previous + 1);
      }}
    >
      <BrandIcon name={name} className="category-icon" key={play} />
    </button>
  );
}
