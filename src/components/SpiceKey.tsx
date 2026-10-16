import { HeatIndicator } from './HeatIndicator';
import type { HeatLevel } from '../data/heat';

export function SpiceKey({ motion = 'auto' }: { motion?: 'auto' | 'off' }) {
  return (
    <div className="spice-key">
      <p className="spice-key-heading">Find your fire.</p>
      <p className="spice-key-hint">
        Hover, focus, or tap a chili. A little heat, a little personality.
      </p>
      <div className="spice-key-options">
        {([1, 2, 3, 'extra-hot'] as HeatLevel[]).map((level) => (
          <HeatIndicator level={level} key={level} motion={motion} />
        ))}
      </div>
    </div>
  );
}
