import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StoryExplore } from '../components/StoryExplore';

describe('The story’s menu and catering marquees', () => {
  it('exposes one link per destination while keeping visual repetitions decorative', () => {
    render(<StoryExplore />);
    const navigation = screen.getByRole('navigation', { name: 'More from Rollin’ Asia' });
    expect(within(navigation).getAllByRole('link')).toHaveLength(2);
    expect(within(navigation).getByRole('link', { name: 'Explore the menu' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(within(navigation).getByRole('link', { name: 'Explore catering' })).toHaveAttribute(
      'href',
      '/catering',
    );
    expect(within(navigation).queryByRole('img')).not.toBeInTheDocument();
  });

  it('lets the visitor pause both rows and resume them with the same control', async () => {
    const user = userEvent.setup();
    render(<StoryExplore />);
    const navigation = screen.getByRole('navigation', { name: 'More from Rollin’ Asia' });
    await user.click(screen.getByRole('button', { name: 'Pause menu and catering marquees' }));
    expect(navigation).toHaveAttribute('data-paused', 'true');
    expect(
      screen.getByRole('button', { name: 'Resume menu and catering marquees' }),
    ).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: 'Resume menu and catering marquees' }));
    expect(navigation).toHaveAttribute('data-paused', 'false');
  });

  it('keeps both destinations available in a still preview without a playback control', () => {
    render(<StoryExplore motion="off" />);
    const navigation = screen.getByRole('navigation', { name: 'More from Rollin’ Asia' });
    expect(navigation).toHaveAttribute('data-motion', 'off');
    expect(within(navigation).queryByRole('button')).not.toBeInTheDocument();
    expect(within(navigation).getAllByRole('link')).toHaveLength(2);
  });
});
