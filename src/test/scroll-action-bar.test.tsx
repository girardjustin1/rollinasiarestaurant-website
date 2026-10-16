import { afterEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { SiteHeader } from '../components/SiteHeader';
import { instagramUrl } from '../data/navigation';

function scrollTo(y: number) {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: y });
  fireEvent.scroll(window);
}
afterEach(() => scrollTo(0));

describe('The scroll-up quick links', () => {
  it('appears on upward scroll, ignores small direction changes, and hides downwards or at the top', () => {
    render(<SiteHeader page="story" />);
    const bar = screen.getByLabelText('Quick links');
    expect(bar).toHaveAttribute('inert');
    expect(screen.queryByRole('navigation', { name: 'Quick links' })).not.toBeInTheDocument();

    scrollTo(700);
    expect(bar).toHaveAttribute('aria-hidden', 'true');
    scrollTo(695);
    expect(bar).toHaveAttribute('aria-hidden', 'true');
    scrollTo(680);
    expect(bar).toHaveAttribute('data-visible', 'true');
    expect(bar).not.toHaveAttribute('inert');
    scrollTo(685);
    expect(bar).toHaveAttribute('data-visible', 'true');
    scrollTo(710);
    expect(bar).toHaveAttribute('data-visible', 'false');
    scrollTo(650);
    expect(bar).toHaveAttribute('data-visible', 'true');
    scrollTo(200);
    expect(bar).toHaveAttribute('inert');
  });

  it.each(['story', 'catering'] as const)(
    'provides the confirmed destinations on the %s page',
    (page) => {
      render(<SiteHeader page={page} />);
      scrollTo(800);
      scrollTo(770);
      const bar = screen.getByRole('navigation', { name: 'Quick links' });
      expect(within(bar).getAllByRole('link')).toHaveLength(4);
      expect(within(bar).getByRole('link', { name: 'The menu' })).toHaveAttribute('href', '/');
      expect(within(bar).getByRole('link', { name: '(857) 233-7099' })).toHaveAttribute(
        'href',
        'tel:+18572337099',
      );
      const directions = within(bar).getByRole('link', { name: /Get directions/ });
      const url = new URL(directions.getAttribute('href')!);
      expect(url.origin).toBe('https://www.google.com');
      expect(url.pathname).toBe('/maps/dir/');
      expect(url.searchParams.get('destination')).toBe('486 Main St, Woburn, MA 01801');
      expect(directions).toHaveAttribute('target', '_blank');
      expect(within(bar).getByRole('link', { name: /Follow us/ })).toHaveAttribute(
        'href',
        instagramUrl,
      );
    },
  );

  it('keeps a focused link available while the visitor uses the keyboard', () => {
    render(<SiteHeader page="story" />);
    scrollTo(700);
    scrollTo(670);
    const bar = screen.getByRole('navigation', { name: 'Quick links' });
    within(bar).getByRole('link', { name: 'The menu' }).focus();
    scrollTo(750);
    expect(bar).toHaveAttribute('data-visible', 'true');
    expect(bar).not.toHaveAttribute('inert');
  });

  it('does not add a bar to the menu page', () => {
    render(<SiteHeader page="menu" />);
    scrollTo(700);
    scrollTo(650);
    expect(screen.queryByLabelText('Quick links')).not.toBeInTheDocument();
  });
});
