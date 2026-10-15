import { BrandIcon, type IconName } from './BrandIcon';
const dietaryIcons: { icon: IconName; label: string }[] = [
  { icon: 'leaf', label: 'Vegetarian' },
  { icon: 'vegan', label: 'Vegan' },
  { icon: 'chili', label: 'Spice levels' },
];
const allergenIcons: { icon: IconName; label: string }[] = [
  { icon: 'wheat', label: 'Wheat' },
  { icon: 'soy', label: 'Soy' },
  { icon: 'sesame', label: 'Sesame' },
  { icon: 'peanut', label: 'Peanuts' },
  { icon: 'milk', label: 'Milk' },
  { icon: 'egg', label: 'Eggs' },
  { icon: 'fish', label: 'Fish' },
  { icon: 'shellfish', label: 'Shellfish' },
];
export function DietaryGuide({ defaultOpen = false }: { defaultOpen?: boolean }) {
  return (
    <details className="dietary-guide" open={defaultOpen}>
      <summary>
        <span>
          Good food starts with
          <br className="desktop-only" /> knowing what’s in your bowl.
        </span>
        <span className="details-plus" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="dietary-guide-body">
        <p>
          Have an allergy or dietary question? Please check with our team and your delivery provider
          before ordering.
        </p>
        <p className="eyebrow">OUR ICON LANGUAGE</p>
        <div className="dietary-chips">
          {[...dietaryIcons, ...allergenIcons].map(({ icon, label }) => (
            <span className="dietary-chip" key={icon}>
              <BrandIcon name={icon} />
              {label}
            </span>
          ))}
        </div>
        <p className="dietary-disclaimer">
          This is our icon guide. Dish-specific dietary and allergen information is still being
          confirmed; these symbols are not yet assigned to menu items.
        </p>
        <div className="spice-key">
          <span>Spice key</span>
          {['Mild', 'Medium', 'Hot'].map((label, i) => (
            <span key={label}>
              {Array.from({ length: i + 1 }, (_, j) => (
                <BrandIcon name="chili" key={j} />
              ))}
              {label}
            </span>
          ))}
        </div>
      </div>
    </details>
  );
}
