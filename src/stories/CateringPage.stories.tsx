import type { Meta, StoryObj } from '@storybook/react-vite';
import { CateringPage } from '../pages/CateringPage';

const meta = {
  title: 'Website/Catering',
  component: CateringPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Two responsive catering directions with the restaurant-supplied menu: 11 dishes, exact portion sizes and USD prices, spice markers, email/phone inquiries, and a three-day advance notice. Noodle catering portions and prices are by inquiry; no guest yields are invented. Generated tray photography is illustrative. There is no checkout or booking form.',
      },
    },
  },
  args: { concept: 'editorial', motion: 'auto' },
  argTypes: {
    concept: { control: 'radio', options: ['editorial', 'celebration'] },
    motion: { control: 'radio', options: ['auto', 'off'] },
  },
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
export const ReducedMotion: Story = { args: { motion: 'off' } };
