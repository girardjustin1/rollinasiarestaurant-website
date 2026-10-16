import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoryValues } from '../components/StoryValues';
import { StoryExplore } from '../components/StoryExplore';
import { SiteFooter } from '../components/SiteFooter';
import { StoryInvitation } from '../components/StoryInvitation';

const meta = {
  title: 'Components/Story sections',
  component: StoryExplore,
  args: { motion: 'auto' },
  argTypes: { motion: { control: 'radio', options: ['auto', 'off'] } },
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <>
      <StoryValues {...args} />
      <StoryExplore {...args} />
    </>
  ),
} satisfies Meta<typeof StoryExplore>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};
export const Tablet: Story = {
  globals: { viewport: { value: 'tablet', isRotated: false } },
};
export const Mobile: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const SmallMobile: Story = {
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
export const ReducedMotion: Story = { args: { motion: 'off' } };
export const Values: Story = { render: (args) => <StoryValues {...args} /> };
export const MenuAndCatering: Story = { render: (args) => <StoryExplore {...args} /> };
export const Invitation: Story = { render: () => <StoryInvitation /> };
export const WithNewsletterAndFooter: Story = {
  render: (args) => (
    <>
      <main id="main-content">
        <StoryExplore {...args} />
        <StoryInvitation />
      </main>
      <SiteFooter motion={args.motion} />
    </>
  ),
};
