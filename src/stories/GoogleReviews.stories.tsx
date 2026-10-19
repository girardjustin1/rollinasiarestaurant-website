import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, type ReactNode } from 'react';
import {
  GoogleReviewPrompt,
  ReviewPromptProvider,
  reviewPlacements,
  type ReviewPlacement,
} from '../components/GoogleReviewPrompt';
import { TakeoutBand } from '../components/TakeoutBand';
import { MenuPage } from '../pages/MenuPage';
import { CateringPage } from '../pages/CateringPage';
import { OurStoryPage } from '../pages/OurStoryPage';

// Opens a full page at the concept, so it does not have to be found by scrolling.
function ScrollTo({ selector, children }: { selector?: string; children: ReactNode }) {
  useEffect(() => {
    if (selector) document.querySelector(selector)?.scrollIntoView({ block: 'center' });
  }, [selector]);
  return <>{children}</>;
}

function Preview({
  placements = reviewPlacements,
  page = 'menu',
  scrollTo,
}: {
  placements?: ReviewPlacement[];
  page?: 'menu' | 'catering' | 'story' | 'menu-card' | 'takeout-band' | 'footer-strip';
  scrollTo?: string;
}) {
  const content = {
    menu: <MenuPage />,
    catering: <CateringPage />,
    story: <OurStoryPage />,
    'menu-card': (
      <div style={{ padding: '60px 0 1px' }}>
        <GoogleReviewPrompt placement="menu" />
      </div>
    ),
    'takeout-band': <TakeoutBand />,
    'footer-strip': <GoogleReviewPrompt placement="footer" />,
  }[page];
  return (
    <ReviewPromptProvider placements={placements}>
      <ScrollTo selector={scrollTo}>{content}</ScrollTo>
    </ReviewPromptProvider>
  );
}

const meta = {
  title: 'Concepts/Google reviews',
  component: Preview,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Three places to invite Google reviews: (01) a sign-off card at the end of the menu, (02) a short link under the DoorDash and Uber Eats buttons for guests who have already ordered, and (03) a red strip above the newsletter on every page. Each button opens the real “Rollin Asia Restaurant” Google review form in a new tab (signed-out visitors sign in first). The stars are decoration, not a rating; no score or review count is shown until the restaurant has real reviews. Following Google’s review policy, every guest is invited the same way: no discounts or rewards, and no asking only happy customers. None of these appear on the live site until a concept is chosen.',
      },
    },
  },
  args: { placements: reviewPlacements, page: 'menu' },
  argTypes: {
    placements: { control: 'check', options: reviewPlacements },
    page: {
      control: 'radio',
      options: ['menu', 'catering', 'story', 'menu-card', 'takeout-band', 'footer-strip'],
    },
    scrollTo: { control: false },
  },
} satisfies Meta<typeof Preview>;
export default meta;
type Story = StoryObj<typeof meta>;

export const MenuSignOff: Story = {
  name: '01 · Menu sign-off',
  args: { page: 'menu-card' },
};
export const AfterOrdering: Story = {
  name: '02 · After ordering',
  args: { page: 'takeout-band' },
};
export const FooterStrip: Story = {
  name: '03 · Strip on every page',
  args: { page: 'footer-strip' },
};
export const MenuSignOffMobile: Story = {
  name: '01 · Menu sign-off · Mobile',
  args: { page: 'menu-card' },
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const AfterOrderingMobile: Story = {
  name: '02 · After ordering · Mobile',
  args: { page: 'takeout-band' },
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const FooterStripMobile: Story = {
  name: '03 · Strip on every page · Mobile',
  args: { page: 'footer-strip' },
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const AllOnMenuPage: Story = {
  name: 'In context · Menu page, all three',
  args: { page: 'menu', scrollTo: '.review-card' },
};
export const AllOnMenuPageMobile: Story = {
  name: 'In context · Menu page, all three · Mobile',
  args: { page: 'menu', scrollTo: '.review-card' },
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const StripOnCatering: Story = {
  name: 'In context · Catering page strip',
  args: { page: 'catering', placements: ['footer'], scrollTo: '.review-strip' },
};
export const StripOnOurStory: Story = {
  name: 'In context · Our story page strip',
  args: { page: 'story', placements: ['footer'], scrollTo: '.review-strip' },
};
