import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OpeningAnnouncement } from '../components/OpeningAnnouncement';
import { openingNotice, secondsUntilOpening } from '../data/opening';

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-10-16T12:00:00-04:00'));
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  const values = new Map<string, string>();
  vi.stubGlobal('sessionStorage', {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    clear: () => values.clear(),
  });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function preview() {
  const result = render(<OpeningAnnouncement preview />);
  act(() => vi.advanceTimersByTime(0));
  return result;
}

describe('The opening newsletter popup', () => {
  it('targets November 3 in Eastern Time, including the autumn daylight-saving change', () => {
    expect(secondsUntilOpening(Date.parse('2026-10-31T00:00:00-04:00'))).toBe(73 * 3600);
    expect(secondsUntilOpening(Date.parse('2026-11-03T04:59:59Z'))).toBe(1);
    expect(secondsUntilOpening(Date.parse('2026-11-04T00:00:00Z'))).toBe(0);
  });

  it('replaces the top strip with a popup after 12 seconds, once per session, and restores focus', () => {
    const view = render(
      <>
        <button>Keep browsing</button>
        <OpeningAnnouncement />
      </>,
    );
    const previous = screen.getByRole('button', { name: 'Keep browsing' });
    previous.focus();
    expect(
      screen.queryByRole('region', { name: 'Full opening announcement' }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Get notified' })).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(openingNotice.delayMs - 1));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole('dialog', { name: 'Good things are rollin’.' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close signup' })).toHaveFocus();
    expect(window.sessionStorage.getItem(openingNotice.sessionKey)).toBe('seen');
    fireEvent.click(screen.getByRole('button', { name: 'Close signup' }));
    expect(previous).toHaveFocus();
    view.unmount();
    const nextPage = render(<OpeningAnnouncement />);
    act(() => vi.advanceTimersByTime(30000));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    nextPage.unmount();
    window.sessionStorage.clear();
    render(<OpeningAnnouncement />);
    act(() => vi.advanceTimersByTime(openingNotice.delayMs));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('pauses the wait while the page is in the background', () => {
    render(<OpeningAnnouncement />);
    act(() => vi.advanceTimersByTime(5000));
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
    fireEvent(document, new Event('visibilitychange'));
    act(() => vi.advanceTimersByTime(30000));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
    fireEvent(document, new Event('visibilitychange'));
    act(() => vi.advanceTimersByTime(6999));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('waits for typing and another open dialog to finish', () => {
    const view = render(
      <>
        <input aria-label="A draft" />
        <dialog aria-label="Other task">Another task</dialog>
        <OpeningAnnouncement />
      </>,
    );
    const input = screen.getByRole('textbox', { name: 'A draft' });
    input.focus();
    act(() => vi.advanceTimersByTime(openingNotice.delayMs));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    const other = view.container.querySelector('dialog')!;
    act(() => other.showModal());
    input.blur();
    act(() => vi.advanceTimersByTime(1000));
    expect(
      screen.queryByRole('dialog', { name: 'Good things are rollin’.' }),
    ).not.toBeInTheDocument();
    act(() => other.close());
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByRole('dialog', { name: 'Good things are rollin’.' })).toBeInTheDocument();
  });

  it('waits for an analytics choice before showing the newsletter popup', () => {
    const view = render(
      <>
        <section data-analytics-consent-open="true" />
        <OpeningAnnouncement key="notice" />
      </>,
    );
    act(() => vi.advanceTimersByTime(openingNotice.delayMs));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    view.rerender(
      <>
        <OpeningAnnouncement key="notice" />
      </>,
    );
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('updates the modal countdown and changes to a welcome at midnight Eastern', () => {
    vi.setSystemTime(new Date('2026-11-03T04:59:58Z'));
    preview();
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
    expect(
      screen.getByText('Kitchen stories, fresh news, and good things worth sharing.'),
    ).toBeInTheDocument();
  });

  it('catches up with the clock when an open modal is revisited', () => {
    vi.setSystemTime(new Date('2026-11-02T05:00:00Z'));
    preview();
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

  it('validates the email and clearly keeps signup as a preview', async () => {
    vi.useRealTimers();
    const user = userEvent.setup();
    render(<OpeningAnnouncement preview />);
    const dialog = await screen.findByRole('dialog');
    const input = within(dialog).getByRole('textbox', { name: 'Email address' });
    await user.click(within(dialog).getByRole('button', { name: 'Sign up' }));
    expect(within(dialog).getByRole('alert')).toHaveTextContent(
      'Please enter a valid email address.',
    );
    expect(input).toHaveFocus();
    await user.type(input, 'opening@example.com');
    await user.click(within(dialog).getByRole('button', { name: 'Sign up' }));
    expect(within(dialog).getByRole('status')).toHaveTextContent(
      'Your email hasn’t been sent or saved.',
    );
    await user.click(within(dialog).getByRole('button', { name: 'Maybe later' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('allows backdrop dismissal and cancels pending work on unmount', () => {
    const clockStarts = vi.spyOn(window, 'setInterval');
    const clockStops = vi.spyOn(window, 'clearInterval');
    const shown = preview();
    fireEvent.click(screen.getByRole('dialog'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(clockStops).toHaveBeenCalledWith(clockStarts.mock.results[0].value);
    // Flush jsdom's deferred focus event as well as our cancelled countdown.
    act(() => vi.advanceTimersByTime(1));
    expect(vi.getTimerCount()).toBe(0);
    shown.unmount();
    const pending = render(<OpeningAnnouncement />);
    expect(vi.getTimerCount()).toBe(1);
    pending.unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
