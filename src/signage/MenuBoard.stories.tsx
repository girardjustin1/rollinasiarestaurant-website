import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenuBoard, MenuBoardWall } from './MenuBoard';

const meta = {
  title: 'Menus & signage/TV menu boards',
  component: MenuBoardWall,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'The in-store menu for two or three landscape TVs. Every screen is drawn at 1920 × 1080 from the same dish list as the website (src/data/menu.ts), in English with Simplified Chinese names. Prices are not confirmed, so none are shown; turn on “priceSlots” to see where they will sit. The single-screen stories fill the browser: set the viewport to “TV · 1920 × 1080” to see one at real size.',
      },
    },
  },
  args: { set: 'two', priceSlots: false },
  argTypes: {
    set: { control: 'radio', options: ['two', 'three'] },
    priceSlots: { control: 'boolean' },
    prices: { control: 'object' },
  },
} satisfies Meta<typeof MenuBoardWall>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TwoScreens: Story = { name: 'Two screens · the wall' };
export const ThreeScreens: Story = { name: 'Three screens · the wall', args: { set: 'three' } };
export const TwoScreensPriceSlots: Story = {
  name: 'Two screens · where prices go',
  args: { priceSlots: true },
};
export const ThreeScreensPriceSlots: Story = {
  name: 'Three screens · where prices go',
  args: { set: 'three', priceSlots: true },
};

const single = (set: 'two' | 'three', screen: number, name: string): Story => ({
  name,
  render: (args) => <MenuBoard set={set} screen={screen} priceSlots={args.priceSlots} />,
  globals: { viewport: { value: 'tv', isRotated: false } },
});

export const TwoScreen1 = single('two', 1, 'Two screens · 1 · Noodles & rice bowls');
export const TwoScreen2 = single('two', 2, 'Two screens · 2 · Dumplings, crispy & frozen');
export const ThreeScreen1 = single('three', 1, 'Three screens · 1 · Noodles');
export const ThreeScreen2 = single('three', 2, 'Three screens · 2 · Dumplings & rice bowls');
export const ThreeScreen3 = single('three', 3, 'Three screens · 3 · Crispy & frozen');
