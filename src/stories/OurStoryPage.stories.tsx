import type { Meta, StoryObj } from '@storybook/react-vite';
import { OurStoryPage } from '../pages/OurStoryPage';
const meta = { title: 'Pages/Our story', component: OurStoryPage } satisfies Meta<
  typeof OurStoryPage
>;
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
