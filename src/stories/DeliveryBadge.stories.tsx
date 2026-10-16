import type { Meta, StoryObj } from '@storybook/react-vite';
import { DeliveryBadge } from '../components/DeliveryBadge';
import { TakeoutBand } from '../components/TakeoutBand';

const meta = {
  title: 'Brand/Delivery badge',
  component: DeliveryBadge,
  args: { motion: 'auto' },
  argTypes: { motion: { control: 'radio', options: ['auto', 'off'] } },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof DeliveryBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ScooterSeal: Story = {};
export const ReducedMotion: Story = { args: { motion: 'off' } };
export const OnDeliveryPhoto: Story = {
  parameters: { layout: 'fullscreen' },
  render: (args) => <TakeoutBand {...args} />,
};
export const MobilePhoto: Story = {
  ...OnDeliveryPhoto,
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const SmallMobilePhoto: Story = {
  ...OnDeliveryPhoto,
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
