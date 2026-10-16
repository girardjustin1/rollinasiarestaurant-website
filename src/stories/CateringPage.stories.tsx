import type { Meta, StoryObj } from '@storybook/react-vite';
import { CateringPage } from '../pages/CateringPage';

const meta = {
  title: 'Pages/Catering',
  component: CateringPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Two catering directions with original draft copy inspired by the group-meal and offsite-gathering content of Momofuku’s events page. Catering menus, prices, quantities, and fulfillment details need confirmation. Instagram is the inquiry route; there is no order or booking form.',
      },
    },
  },
  args: { concept: 'editorial' },
  argTypes: { concept: { control: 'radio', options: ['editorial', 'celebration'] } },
} satisfies Meta<typeof CateringPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Editorial: Story = { name: '01 · Good food. Great company.' };
export const Celebration: Story = {
  name: '02 · Bring your people.',
  args: { concept: 'celebration' },
};
export const EditorialTablet: Story = {
  globals: { viewport: { value: 'tablet', isRotated: false } },
};
export const EditorialMobile: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const CelebrationTablet: Story = {
  args: { concept: 'celebration' },
  globals: { viewport: { value: 'tablet', isRotated: false } },
};
export const CelebrationMobile: Story = {
  args: { concept: 'celebration' },
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const SmallMobile: Story = {
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
export const CelebrationSmallMobile: Story = {
  args: { concept: 'celebration' },
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
