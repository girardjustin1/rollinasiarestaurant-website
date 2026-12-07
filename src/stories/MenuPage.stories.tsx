import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenuPage } from '../pages/MenuPage';
const meta = {
  title: 'Website/Menu',
  component: MenuPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof MenuPage>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Desktop: Story = {};
export const Tablet: Story = { globals: { viewport: { value: 'tablet', isRotated: false } } };
export const Mobile: Story = { globals: { viewport: { value: 'mobile', isRotated: false } } };
export const SmallMobile: Story = {
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
export const WithNoodleConcepts: Story = { args: { includeConcepts: true } };
export const SearchResults: Story = { args: { initialQuery: 'dumplings' } };
export const EmptySearch: Story = { args: { initialQuery: 'pizza' } };
