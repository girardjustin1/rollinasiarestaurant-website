import type { Meta, StoryObj } from '@storybook/react-vite';
import { DeliveryMascot } from '../components/DeliveryMascot';

const meta = {
  title: 'Brand/Delivery mascot motion',
  component: DeliveryMascot,
  args: { motion: 'auto' },
  argTypes: { motion: { control: 'radio', options: ['auto', 'off'] } },
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <main className="mascot-motion-preview">
      <div>
        <p className="eyebrow">ROLLIN’ ASIA · ON A ROLL</p>
        <h1>
          Good mood.
          <br />
          <em>On the way.</em>
        </h1>
        <p>
          Hover, focus, or tap for a little scooter ride. Same original artwork, a little more Joy.
        </p>
        <DeliveryMascot {...args} />
        <a className="text-link" href="/illustrations/mascot-delivery.svg" download>
          Download animated SVG ↓
        </a>
      </div>
    </main>
  ),
} satisfies Meta<typeof DeliveryMascot>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ScooterRide: Story = {};
export const ReducedMotion: Story = { args: { motion: 'off' } };
export const Mobile: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const SmallMobile: Story = {
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
