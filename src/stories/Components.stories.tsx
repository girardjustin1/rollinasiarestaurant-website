import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { BrandIcon } from '../components/BrandIcon';
import { SiteHeader } from '../components/SiteHeader';
import { CategoryNav } from '../components/CategoryNav';
import { MenuHero } from '../components/MenuHero';
import { MenuItemCard } from '../components/MenuSection';
import { PhotoDialog } from '../components/PhotoDialog';
import { DietaryGuide } from '../components/DietaryGuide';
import { HoursCard } from '../components/HoursCard';
import { OrderPartners } from '../components/OrderPartners';
import { SiteFooter } from '../components/SiteFooter';
import { TakeoutBand } from '../components/TakeoutBand';
import { menuItems, type MenuItem } from '../data/menu';
import { business } from '../data/business';
const meta = {
  title: 'Components/Menu system',
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;
function InteractiveMenuItem() {
  const [item, setItem] = useState<MenuItem | null>(null);
  return (
    <div style={{ maxWidth: 700, padding: 35 }}>
      <MenuItemCard item={menuItems[0]} featured onView={setItem} />
      <PhotoDialog item={item} onClose={() => setItem(null)} />
    </div>
  );
}
function InteractiveCategoryNav({ motion = 'auto' }: { motion?: 'auto' | 'off' }) {
  const [active, setActive] = useState<
    'noodles' | 'dumplings' | 'rice-bowls' | 'crispy-favorites' | 'frozen-packs'
  >('noodles');
  return <CategoryNav active={active} onSelect={setActive} motion={motion} />;
}
export const Header: Story = { render: () => <SiteHeader /> };
export const MobileHeader: Story = {
  render: () => <SiteHeader />,
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const Categories: Story = { render: () => <InteractiveCategoryNav /> };
export const CategoriesReducedMotion: Story = {
  render: () => <InteractiveCategoryNav motion="off" />,
};
export const CategoriesMobile: Story = {
  render: () => <InteractiveCategoryNav />,
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const Hero: Story = { render: () => <MenuHero /> };
export const HeroTablet: Story = {
  render: () => <MenuHero />,
  globals: { viewport: { value: 'tablet', isRotated: false } },
};
export const HeroTabletLandscape: Story = {
  render: () => <MenuHero />,
  globals: { viewport: { value: 'tablet', isRotated: true } },
};
export const HeroMobile: Story = {
  render: () => <MenuHero />,
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const HeroSmallMobile: Story = {
  render: () => <MenuHero />,
  globals: { viewport: { value: 'smallMobile', isRotated: false } },
};
export const FoodCard: Story = { render: () => <InteractiveMenuItem /> };
export const DietaryCollapsed: Story = { render: () => <DietaryGuide /> };
export const DietaryExpanded: Story = { render: () => <DietaryGuide defaultOpen /> };
export const HoursPending: Story = {
  render: () => (
    <div style={{ maxWidth: 420, padding: 20, background: 'var(--oxblood)' }}>
      <HoursCard />
    </div>
  ),
};
export const HoursSample: Story = {
  render: () => (
    <div style={{ maxWidth: 420, padding: 20, background: 'var(--oxblood)' }}>
      <HoursCard
        sample
        now={new Date('2026-10-15T12:00:00-04:00')}
        details={{
          ...business,
          hours: Array.from({ length: 7 }, () => ({
            pickup: '11:00 AM–9:00 PM',
            delivery: '11:30 AM–8:30 PM',
          })),
        }}
      />
    </div>
  ),
};
export const DeliveryPartnersPending: Story = {
  render: () => (
    <div style={{ maxWidth: 450, padding: 30 }}>
      <OrderPartners />
    </div>
  ),
};
export const DeliveryBand: Story = { render: () => <TakeoutBand /> };
export const Footer: Story = { render: () => <SiteFooter /> };
export const MobileFooter: Story = {
  render: () => <SiteFooter />,
  globals: { viewport: { value: 'mobile', isRotated: false } },
};
export const SpiceLevels: Story = {
  render: () => (
    <div className="library-page">
      <h2>Find your fire.</h2>
      <div className="spice-key">
        {['Mild', 'Medium', 'Hot'].map((label, i) => (
          <span key={label}>
            {Array.from({ length: i + 1 }, (_, j) => (
              <BrandIcon key={j} name="chili" />
            ))}
            {label}
          </span>
        ))}
      </div>
    </div>
  ),
};
