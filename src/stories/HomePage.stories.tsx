import type { Meta, StoryObj } from '@storybook/react-vite';
import { HomePage } from '../pages/HomePage';
const meta = { title: 'Pages/Home', component: HomePage } satisfies Meta<typeof HomePage>;
export default meta;
export const Desktop: StoryObj<typeof meta> = {};
export const Mobile: StoryObj<typeof meta> = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
