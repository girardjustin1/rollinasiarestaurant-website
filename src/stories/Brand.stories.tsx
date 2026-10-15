import type { Meta, StoryObj } from '@storybook/react-vite';
import { BrandIcon, iconNames } from '../components/BrandIcon';
import { FoodImage } from '../components/FoodImage';
import { menuItems, noodleConcepts } from '../data/menu';
function BrandLibrary({
  mode,
}: {
  mode: 'icons' | 'illustrations' | 'photography' | 'logos' | 'icon-directions';
}) {
  if (mode === 'logos')
    return (
      <div className="library-page">
        <p className="eyebrow">SUPPLIED BRAND ORIGINALS</p>
        <h1>Rollin’ Asia.</h1>
        <img
          style={{ width: 700, marginBottom: 60 }}
          src="/brand/logo-english.svg"
          alt="Rollin’ Asia English logo"
        />
        <img style={{ width: 700 }} src="/brand/logo-chinese.svg" alt="Rollin’ Asia Chinese logo" />
      </div>
    );
  if (mode === 'icons')
    return (
      <div className="library-page">
        <p className="eyebrow">SVG · CURRENTCOLOR · SCALABLE</p>
        <h1>A common language.</h1>
        <p>
          The functional icon family follows our rounded line style. Dietary icons are a visual
          legend until recipes and allergen information have been verified.
        </p>
        <div className="icon-library">
          {iconNames.map((name) => (
            <div key={name}>
              <BrandIcon name={name} />
              <p>{name}</p>
            </div>
          ))}
        </div>
      </div>
    );
  if (mode === 'icon-directions')
    return (
      <div className="library-page">
        <p className="eyebrow">EARLIER APPROVED EXPLORATIONS</p>
        <h1>Three ways to roll.</h1>
        <p>
          Original concept sheets preserved for review. The site uses clean SVGs rather than cutting
          icons out of these raster sheets.
        </p>
        <div className="image-library">
          {[11, 12, 13].map((id, index) => (
            <figure key={id}>
              <FoodImage image={`brand-${id}`} alt={`Icon direction ${index + 1}`} />
              <figcaption>
                {['Fine-line badges', 'Rounded originals', 'Retro takeout stamps'][index]}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    );
  if (mode === 'illustrations')
    return (
      <div className="library-page">
        <p className="eyebrow">OUR NOODLE-LOVING MASCOT</p>
        <h1>A little character.</h1>
        <div className="image-library">
          {[
            ['brand-01', 'A warm welcome'],
            ['brand-03', 'Wok star'],
            ['brand-04', 'Dumpling love'],
            ['brand-10', 'Thank you'],
          ].map(([id, title]) => (
            <figure key={id}>
              <FoodImage image={id} alt={title} />
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    );
  return (
    <div className="library-page">
      <p className="eyebrow">FOOD & TAKEOUT IMAGERY</p>
      <h1>
        Good food,
        <br />
        <em>in good company.</em>
      </h1>
      <p>
        Illustrative food and branded packaging mockups from the earlier creative exploration. The
        five noodle concepts are marked separately and do not appear in the default menu.
      </p>
      <div className="image-library">
        {[...menuItems, ...noodleConcepts].map((item) => (
          <figure key={item.id}>
            <FoodImage image={item.image} alt={item.name} />
            <figcaption>
              {item.name}
              {item.concept ? ' · CONCEPT' : ''}
            </figcaption>
          </figure>
        ))}
        {['01', '10', '15', '16', '19', '20'].map((id) => (
          <figure key={id}>
            <FoodImage image={`campaign-${id}`} alt={`Takeout campaign composition ${id}`} />
            <figcaption>Takeout campaign · {id}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
const meta = { title: 'Brand/Asset library', component: BrandLibrary } satisfies Meta<
  typeof BrandLibrary
>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Logos: Story = { args: { mode: 'logos' } };
export const Icons: Story = { args: { mode: 'icons' } };
export const OriginalIconDirections: Story = { args: { mode: 'icon-directions' } };
export const Mascot: Story = { args: { mode: 'illustrations' } };
export const Photography: Story = { args: { mode: 'photography' } };
