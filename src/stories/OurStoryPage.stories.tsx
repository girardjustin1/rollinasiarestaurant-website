import type { Meta, StoryObj } from '@storybook/react-vite';
import { OurStoryPage } from '../pages/OurStoryPage';
const meta = {
  title: 'Pages/Our story',
  component: OurStoryPage,
  args: { motion: 'auto' },
  argTypes: { motion: { control: 'radio', options: ['auto', 'off'] } },
  parameters: {
    docs: {
      description: {
        component:
          'An oversized headline over a centered 9:16 portrait kitchen-video loop, followed by brand purpose, Joy’s roots and career change, the confirmed family story, and links to the menu and catering. The video frame scales with the viewport, respects reduced motion, and includes a pause control; the original family photo remains unchanged.',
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
