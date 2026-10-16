import type { Meta, StoryObj } from '@storybook/react-vite';
import { NewsletterBand } from '../components/NewsletterBand';
import { TakeoutBand } from '../components/TakeoutBand';
import { SiteFooter } from '../components/SiteFooter';

const meta = {
  title: 'Components/Newsletter & marquee',
  component: NewsletterBand,
  parameters: { layout: 'fullscreen' },
  args: { motion: 'auto' },
  argTypes: {
    motion: { control: 'radio', options: ['auto', 'off'] },
    onSubscribe: { control: false },
  },
} satisfies Meta<typeof NewsletterBand>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};
export const Mobile: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const Tablet: Story = {
  globals: { viewport: { value: 'tablet', isRotated: false } },
};
export const SmallMobile: Story = {
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
export const ReducedMotion: Story = { args: { motion: 'off' } };
export const BetweenDeliveryAndFooter: Story = {
  render: (args) => (
    <>
      <main id="main-content">
        <TakeoutBand motion={args.motion} />
      </main>
      <SiteFooter motion={args.motion} />
    </>
  ),
};
export const ConnectedStateDemo: Story = {
  render: (args) => (
    <>
      <p className="newsletter-state-demo">State demo only. No email is sent or saved.</p>
      <NewsletterBand {...args} onSubscribe={async () => {}} />
    </>
  ),
};
export const ErrorStateDemo: Story = {
  render: (args) => (
    <>
      <p className="newsletter-state-demo">Error-state demo only. No email is sent or saved.</p>
      <NewsletterBand
        {...args}
        onSubscribe={async () => {
          throw new Error('Preview error');
        }}
      />
    </>
  ),
};
