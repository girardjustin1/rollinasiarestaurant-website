import type { Meta, StoryObj } from '@storybook/react-vite';
import { OurStoryPage } from '../pages/OurStoryPage';
const meta = {
  title: 'Website/Our story',
  component: OurStoryPage,
  args: { motion: 'auto' },
  argTypes: { motion: { control: 'radio', options: ['auto', 'off'] } },
  parameters: {
    docs: {
      description: {
        component:
          'A centered 9:16 kitchen-video hero, Joy’s roots and career change, and the confirmed family story. Staggered values cards reuse our illustrated brand assets; two rolling, linked banners lead to the menu and catering. Video and marquees have pause controls and respect reduced motion. The original family photo remains unchanged.',
      },
    },
  },
} satisfies Meta<typeof OurStoryPage>;
export default meta;
export const Desktop: StoryObj<typeof meta> = {};
export const Mobile: StoryObj<typeof meta> = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const Tablet: StoryObj<typeof meta> = {
  globals: { viewport: { value: 'tablet', isRotated: false } },
};
export const SmallMobile: StoryObj<typeof meta> = {
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
export const ReducedMotion: StoryObj<typeof meta> = { args: { motion: 'off' } };
