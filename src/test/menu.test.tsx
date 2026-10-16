import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MenuPage } from '../pages/MenuPage';
import { HoursCard } from '../components/HoursCard';
import { OrderPartners } from '../components/OrderPartners';
import { business, easternDay } from '../data/business';
import { categories, menuItems } from '../data/menu';

describe('The display-only menu', () => {
  it('shows all 11 listed dishes in five categories and excludes proposed noodles', () => {
    render(<MenuPage />);
    for (const category of categories)
      expect(screen.getByRole('heading', { name: category.name, level: 2 })).toBeInTheDocument();
    for (const item of menuItems)
      expect(screen.getByRole('heading', { name: item.name, level: 3 })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Scallion-oil noodles' })).not.toBeInTheDocument();
    expect(screen.queryByText('Add to cart')).not.toBeInTheDocument();
  });
  it('searches dishes, reports an empty state, and resets the menu', async () => {
    const user = userEvent.setup();
    render(<MenuPage />);
    const search = screen.getByRole('searchbox', { name: 'Search the menu' });
    await user.type(search, 'chicken');
    expect(screen.getByRole('heading', { name: 'Chicken katsu' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Pork dumplings' })).not.toBeInTheDocument();
    await user.clear(search);
    await user.type(search, 'pizza');
    expect(screen.getByRole('heading', { name: 'No noodles by that name.' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'See the whole menu' }));
    expect(screen.getByRole('heading', { name: 'Pork dumplings' })).toBeInTheDocument();
  });
  it('opens the selected dish image and closes the dialog', async () => {
    const user = userEvent.setup();
    render(<MenuPage />);
    await user.click(screen.getByRole('button', { name: 'View Shaanxi mixed noodles image' }));
    const dialog = screen.getByRole('dialog', { name: 'Shaanxi mixed noodles' });
    expect(within(dialog).getByText(/Illustrative takeout imagery/)).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: 'Close food image' }));
    expect(screen.queryByRole('dialog', { name: 'Shaanxi mixed noodles' })).not.toBeInTheDocument();
  });
  it('labels proposed additions in the opt-in exploration', () => {
    render(<MenuPage includeConcepts />);
    expect(screen.getByRole('heading', { name: 'Scallion-oil noodles' })).toBeInTheDocument();
    expect(screen.getAllByText('EXPLORATION · CONCEPT DISH')).toHaveLength(5);
  });
  it('distinguishes proposed heat levels from confirmed recipes and describes each reaction', () => {
    render(<MenuPage />);
    expect(screen.getByText(/Heat ideas are design suggestions/)).toBeInTheDocument();
    const medium = screen.getByRole('button', { name: /Suggested heat: Medium for Shaanxi/ });
    expect(medium).toHaveAccessibleDescription(
      'A little noodle twirl. A little pepper tango. Suggested heat. Recipe level to be confirmed.',
    );
    expect(
      screen.getByRole('button', { name: /Suggested heat: Mild for Zha jiang/ }),
    ).toHaveAccessibleDescription(/More twirl than tingle/);
    expect(
      screen.getByRole('button', { name: /Suggested heat: Hot for Fried chicken/ }),
    ).toHaveAccessibleDescription(/conga line/);
    expect(
      screen.queryByRole('button', { name: /Suggested heat:.*for Frozen/ }),
    ).not.toBeInTheDocument();
  });
  it('can play a dish reaction with the keyboard without opening its image', async () => {
    const user = userEvent.setup();
    render(<MenuPage />);
    const photo = screen.getByRole('button', { name: 'View Shaanxi mixed noodles image' });
    photo.focus();
    await user.tab();
    expect(
      screen.getByRole('button', { name: /Suggested heat: Medium for Shaanxi/ }),
    ).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await user.keyboard('{Escape}');
    await user.tab();
    expect(
      screen.getByRole('button', { name: 'View Shaanxi mixed noodles image' }),
    ).not.toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('dialog', { name: 'Shaanxi mixed noodles' })).toBeInTheDocument();
  });
  it('keeps unconfirmed ordering URLs inactive, with no checkout', () => {
    const { rerender } = render(<OrderPartners />);
    expect(screen.getByRole('button', { name: 'DoorDash' })).toBeDisabled();
    rerender(
      <OrderPartners
        details={{ ...business, doorDashUrl: 'https://www.doordash.com/example-listing' }}
      />,
    );
    expect(screen.getByRole('link', { name: /DoorDash/ })).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('link', { name: /DoorDash/ })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
  });
  it('opens and closes mobile navigation', async () => {
    const user = userEvent.setup();
    render(<MenuPage />);
    await user.click(screen.getByRole('button', { name: 'Open navigation' }));
    expect(screen.getByRole('dialog', { name: 'Navigation' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close navigation' }));
    expect(screen.queryByRole('dialog', { name: 'Navigation' })).not.toBeInTheDocument();
  });
});
describe('Eastern hours', () => {
  it('uses Eastern weekday near UTC midnight, across winter and summer', () => {
    expect(easternDay(new Date('2026-10-16T02:00:00Z'))).toBe(4);
    expect(easternDay(new Date('2026-01-02T02:00:00Z'))).toBe(4);
  });
  it('cycles Sunday back to Saturday and leaves unknown hours unconfirmed', async () => {
    const user = userEvent.setup();
    render(<HoursCard now={new Date('2026-10-18T12:00:00-04:00')} />);
    expect(screen.getByRole('heading', { name: 'Sunday' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Previous day' }));
    expect(screen.getByRole('heading', { name: 'Saturday' })).toBeInTheDocument();
    expect(screen.getAllByText('To be confirmed')).toHaveLength(2);
  });
});
