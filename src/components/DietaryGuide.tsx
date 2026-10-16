import { useLocale } from '../i18n';
import { BrandIcon, type IconName } from './BrandIcon';
import { SpiceKey } from './SpiceKey';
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
  const { t } = useLocale();
  return (
    <details className="dietary-guide" open={defaultOpen}>
      <summary>
        <span>
          {t('Good food starts with')}
          <br className="desktop-only" /> {t(' knowing what’s in your bowl.')}
        </span>
        <span className="details-plus" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="dietary-guide-body">
        <p>
          {t(
            'Have an allergy or dietary question? Please check with our team and your delivery provider before ordering.',
          )}
        </p>
        <p className="eyebrow">{t('OUR ICON LANGUAGE')}</p>
        <div className="dietary-chips">
          {[...dietaryIcons, ...allergenIcons].map(({ icon, label }) => (
            <span className="dietary-chip" key={icon}>
              <BrandIcon name={icon} />
              {t(label)}
            </span>
          ))}
        </div>
        <p className="dietary-disclaimer">
          {t(
            'Dish-specific dietary and allergen information is still being confirmed; these dietary symbols are not yet assigned to menu items. Any “Heat idea” badges are suggestions for review, not confirmed recipe heat levels.',
          )}
        </p>
        <SpiceKey />
      </div>
    </details>
  );
}
