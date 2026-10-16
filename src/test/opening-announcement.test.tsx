import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OpeningAnnouncement } from '../components/OpeningAnnouncement';
import { secondsUntilOpening } from '../data/opening';

afterEach(() => vi.useRealTimers());

describe('The full-opening countdown', () => {
  it('targets November 3 in Eastern Time, including the autumn daylight-saving change', () => {
    expect(secondsUntilOpening(Date.parse('2026-10-31T00:00:00-04:00'))).toBe(73 * 3600);
    expect(secondsUntilOpening(Date.parse('2026-11-03T04:59:59Z'))).toBe(1);
    expect(secondsUntilOpening(Date.parse('2026-11-04T00:00:00Z'))).toBe(0);
  });

  it('updates from the current clock and switches to fully open at midnight Eastern', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-03T04:59:58Z'));
    render(<OpeningAnnouncement />);
    expect(screen.getByRole('timer')).toHaveAttribute(
      'aria-label',
      expect.stringContaining('2 seconds'),
    );
    expect(screen.getByRole('timer')).toHaveAttribute('aria-live', 'off');
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByRole('timer')).toHaveAttribute(
      'aria-label',
      expect.stringContaining('1 second'),
    );
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.queryByRole('timer')).not.toBeInTheDocument();
    expect(screen.getByText('We’re fully open.')).toBeInTheDocument();
  });

  it('catches up with the real clock when a background tab is revisited', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-02T05:00:00Z'));
    render(<OpeningAnnouncement />);
    expect(screen.getByRole('timer')).toHaveAttribute(
      'aria-label',
      expect.stringContaining('1 day'),
    );
    vi.setSystemTime(new Date('2026-11-03T04:59:50Z'));
    fireEvent(document, new Event('visibilitychange'));
    expect(screen.getByRole('timer')).toHaveAttribute(
      'aria-label',
      expect.stringContaining('10 seconds'),
    );
  });

  it('opens the existing newsletter preview in a modal and restores focus when closed', async () => {
    const user = userEvent.setup();
    render(<OpeningAnnouncement />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    const trigger = screen.getByRole('button', { name: 'Get notified' });
    await user.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'Get notified.' });
    const input = within(dialog).getByRole('textbox', { name: 'Email address' });
    expect(input).toHaveFocus();
    await user.click(within(dialog).getByRole('button', { name: 'Sign up' }));
    expect(within(dialog).getByRole('alert')).toHaveTextContent(
      'Please enter a valid email address.',
    );
    await user.type(input, 'opening@example.com');
    await user.click(within(dialog).getByRole('button', { name: 'Sign up' }));
    expect(within(dialog).getByRole('status')).toHaveTextContent(
      'Your email hasn’t been sent or saved.',
    );
    await user.click(within(dialog).getByRole('button', { name: 'Close signup' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
