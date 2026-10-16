import type { Meta, StoryObj } from '@storybook/react-vite';
import { CateringMenu } from '../components/CateringMenu';

const meta = {
  title: 'Components/Catering menu',
  component: CateringMenu,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className="catering-page">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CateringMenu>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Desktop: Story = {};
export const Tablet: Story = { globals: { viewport: { value: 'tablet', isRotated: false } } };
export const Mobile: Story = { globals: { viewport: { value: 'mobile', isRotated: false } } };
export const SmallMobile: Story = {
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
export const ReducedMotion: Story = { args: { motion: 'off' } };
