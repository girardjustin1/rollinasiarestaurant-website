import type { Meta, StoryObj } from '@storybook/react-vite';
import { HeatIndicator } from '../components/HeatIndicator';
import { heatLabels, type HeatLevel } from '../data/heat';
import { menuItems } from '../data/menu';

const meta = {
  title: 'Components/Chili animations',
  component: HeatIndicator,
  parameters: { layout: 'fullscreen' },
  args: { level: 1, suggested: false, motion: 'auto' },
  argTypes: {
    level: { control: 'select', options: [1, 2, 3, 'extra-hot'] },
    motion: { control: 'radio', options: ['auto', 'off'] },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof HeatIndicator>;
export default meta;
type Story = StoryObj<typeof meta>;

const directions: Record<HeatLevel, string> = {
  1: 'The friendly little wiggle',
  2: 'The pepper tango',
  3: 'The three-chili conga',
  'extra-hot': 'The tiny volcano',
};

function HeatGallery({ motion = 'auto' }: { motion?: 'auto' | 'off' }) {
  return (
    <main className="heat-gallery">
      <p className="eyebrow">ROLLIN’ ASIA · A LITTLE HEAT, A LOT OF PERSONALITY</p>
      <h1>
        Small peppers.
        <br />
        <em>Big personalities.</em>
      </h1>
      <p className="heat-gallery-intro">
        Hover, tab, or tap to meet the pepper crew. Each gesture plays once. Tap again for an
        encore.
      </p>
      <div className="heat-gallery-grid">
        {([1, 2, 3, 'extra-hot'] as HeatLevel[]).map((level) => (
          <section className="heat-gallery-card" key={level}>
            <p className="eyebrow">{heatLabels[level]}</p>
            <h2>{directions[level]}</h2>
            <HeatIndicator level={level} motion={motion} />
          </section>
        ))}
      </div>
      <p className="heat-gallery-note">
        Original transparent SVG artwork in #C63B16. System reduced motion keeps the icons still;
        the reactions remain readable. Escape dismisses a reaction bubble.
      </p>
    </main>
  );
}

export const AllLevels: Story = { render: (args) => <HeatGallery motion={args.motion} /> };
export const Playground: Story = {
  render: (args) => (
    <div className="heat-gallery">
      <HeatIndicator {...args} />
    </div>
  ),
};
export const ExtraHot: Story = { ...Playground, args: { level: 'extra-hot' } };
export const ReducedMotion: Story = { ...AllLevels, args: { motion: 'off' } };
export const Mobile: Story = {
  ...AllLevels,
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const MenuReactions: Story = {
  render: () => (
    <main className="heat-gallery">
      <p className="eyebrow">MENU HEAT EXPLORATION</p>
      <h1>
        A little kick.
        <br />
        <em>A little character.</em>
      </h1>
      <p className="heat-gallery-intro">
        Three possible heat levels with a different reaction for each dish. Joy will confirm the
        recipes before any heat level becomes final.
      </p>
      <div className="heat-gallery-grid">
        {menuItems
          .filter((item) => item.heatIdea)
          .map((item) => (
            <section className="heat-gallery-card" key={item.id}>
              <h2>{item.name}</h2>
              <HeatIndicator
                level={item.heatIdea!.level}
                reaction={item.heatIdea!.reaction}
                dish={item.name}
                suggested
              />
            </section>
          ))}
      </div>
    </main>
  ),
};
