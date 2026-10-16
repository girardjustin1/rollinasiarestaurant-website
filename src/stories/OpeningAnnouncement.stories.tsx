import type { Meta, StoryObj } from '@storybook/react-vite';
import { OpeningAnnouncement } from '../components/OpeningAnnouncement';

const meta = {
  title: 'Components/Opening countdown',
  component: OpeningAnnouncement,
  parameters: { layout: 'fullscreen' },
  argTypes: { onSubscribe: { control: false } },
} satisfies Meta<typeof OpeningAnnouncement>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};
export const Mobile: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const SmallMobile: Story = {
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
