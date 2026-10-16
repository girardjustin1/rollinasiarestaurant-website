import type { Meta, StoryObj } from '@storybook/react-vite';
import { AnalyticsConsentProvider } from '../components/AnalyticsConsent';
import { MenuPage } from '../pages/MenuPage';

const meta = {
  title: 'Components/Analytics consent',
  parameters: { layout: 'fullscreen' },
  // No measurement ID in Storybook: choices are interactive without loading GA4.
  render: () => (
    <AnalyticsConsentProvider>
      <MenuPage />
    </AnalyticsConsentProvider>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Desktop: Story = {};
export const Tablet: Story = {
  globals: { viewport: { value: 'tablet', isRotated: false } },
};
export const Mobile: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
