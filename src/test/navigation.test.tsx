import { afterEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { CateringPage } from '../pages/CateringPage';
import { MenuPage } from '../pages/MenuPage';
import { instagramUrl } from '../data/navigation';
import { cateringEmailHref } from '../data/catering';

afterEach(() => window.history.replaceState({}, '', '/'));

describe('The menu-first website', () => {
  it.each(['/', '/menu', '/home'])('opens the menu at %s', (path) => {
    window.history.replaceState({}, '', path);
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Good noodles\.\s*Good mood\./, level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Rollin’ Asia home' })).toHaveAttribute('href', '/');
  });

  it('opens catering from its own URL and marks its navigation link current', () => {
    window.history.replaceState({}, '', '/catering');
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Good food\.\s*Great company\./, level: 1 }),
    ).toBeInTheDocument();
    const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
    expect(within(navigation).getByRole('link', { name: 'Catering' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(navigation).getByRole('link', { name: 'The menu' })).toHaveAttribute('href', '/');
  });

  it('tells Joy’s journey with Marcus and Leo and uses their supplied family photograph', () => {
    window.history.replaceState({}, '', '/our-story');
    render(<App />);
    expect(
      screen.getByRole('heading', {
        name: /From our family\.\s*To your table\./,
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'Joy, her husband Marcus, and their son Leo sharing a meal at home',
      }),
    ).toHaveAttribute('src', '/images/joy-marcus-leo.webp');
    expect(screen.getByText(/her mother and grandmother/)).toBeInTheDocument();
    expect(screen.getByText(/After a career in tech/)).toBeInTheDocument();
  });

  it('replaces the old navigation and uses the supplied Instagram link on every surface', async () => {
    const user = userEvent.setup();
    render(<MenuPage />);
    const desktop = screen.getByRole('navigation', { name: 'More navigation' });
    const footer = screen.getByRole('navigation', { name: 'Footer navigation' });
    for (const navigation of [desktop, footer]) {
      const follow = within(navigation).getByRole('link', { name: /Follow us/ });
      expect(follow).toHaveAttribute('href', instagramUrl);
      expect(follow).toHaveAttribute('target', '_blank');
      expect(follow).toHaveAttribute('rel', 'noopener noreferrer');
    }
    await user.click(screen.getByRole('button', { name: 'Open navigation' }));
    const mobile = screen.getByRole('navigation', { name: 'Mobile navigation' });
    expect(within(mobile).getByRole('link', { name: 'Catering' })).toHaveAttribute(
      'href',
      '/catering',
    );
    expect(within(mobile).getByRole('link', { name: /Follow us/ })).toHaveAttribute(
      'href',
      instagramUrl,
    );
    expect(screen.queryByRole('link', { name: 'Home' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Take it home/ })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close navigation' }));
  });
});

describe('Catering concepts', () => {
  it.each([
    ['editorial', /Good food\.\s*Great company\./],
    ['celebration', /Bring your people\.\s*We’ll bring the noodles\./],
  ] as const)('shows the %s direction with an email inquiry and menu links', (concept, title) => {
    render(<CateringPage concept={concept} />);
    expect(screen.getByRole('heading', { name: title, level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Let’s talk catering/ })).toHaveAttribute(
      'href',
      cateringEmailHref,
    );
    expect(
      within(screen.getByRole('navigation', { name: 'Catering menu categories' })).getByRole(
        'link',
        { name: 'Noodles' },
      ),
    ).toHaveAttribute('href', '#catering-noodles');
    expect(screen.getByText('What about pickup and delivery?')).toBeInTheDocument();
  });
});
