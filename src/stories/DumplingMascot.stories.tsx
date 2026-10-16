import type { Meta, StoryObj } from '@storybook/react-vite';
import { DumplingMascot } from '../components/DumplingMascot';

const meta = {
  title: 'Brand/Dumpling mascot motion',
  component: DumplingMascot,
  parameters: { layout: 'fullscreen' },
  args: { motion: 'auto' },
  argTypes: { motion: { control: 'radio', options: ['auto', 'off'] } },
  tags: ['autodocs'],
} satisfies Meta<typeof DumplingMascot>;
export default meta;
type Story = StoryObj<typeof meta>;

export const HappyHug: Story = {
  render: (args) => (
    <main className="mascot-motion-preview">
      <div>
        <p className="eyebrow">ROLLIN’ ASIA · DUMPLING LOVE</p>
        <h1>
          It’s a serious
          <br />
          <em>dumpling relationship.</em>
        </h1>
        <p>
          Hover, focus, or tap for a happy hug. A little bounce, a fluttering heart, and a very
          protective dumpling fan.
        </p>
        <DumplingMascot {...args} />
      </div>
    </main>
  ),
};
export const ReducedMotion: Story = { ...HappyHug, args: { motion: 'off' } };
export const Mobile: Story = {
  ...HappyHug,
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const SmallMobile: Story = {
  ...HappyHug,
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
