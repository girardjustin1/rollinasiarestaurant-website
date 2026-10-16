import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { RotatingAnnouncement, announcementMessages } from '../components/RotatingAnnouncement';
import { business } from '../data/business';
import { setLanguage } from '../i18n';

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-10-16T12:00:00-04:00'));
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  vi.spyOn(Math, 'random').mockReturnValue(0);
});
afterEach(() => {
  act(() => setLanguage('en'));
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('The announcement rotation', () => {
  it('fades to a different message, allows pausing, and translates the current message', () => {
    const { container } = render(<RotatingAnnouncement />);
    const message = container.querySelector('.announcement-message')!;
    expect(message).toHaveTextContent('GOOD FOOD. GOOD MOOD.');
    act(() => vi.advanceTimersByTime(6500));
    expect(message).toHaveAttribute('data-fading', 'true');
    act(() => vi.advanceTimersByTime(240));
    expect(message).toHaveTextContent('Good noodles. Great neighbors.');
    expect(message).toHaveAttribute('data-fading', 'false');
    fireEvent.click(screen.getByRole('button', { name: 'Pause announcements' }));
    act(() => vi.advanceTimersByTime(20000));
    expect(message).toHaveTextContent('Good noodles. Great neighbors.');
    act(() => setLanguage('zh-CN'));
    expect(message).toHaveTextContent('好面条，好邻居。');
    fireEvent.click(screen.getByRole('button', { name: '继续公告轮播' }));
    act(() => vi.advanceTimersByTime(6740));
    expect(message).toHaveTextContent('好美食，好心情。');
    expect(container.querySelector('.rotating-announcement')).toHaveAttribute('aria-live', 'off');
  });

  it('uses the opening date and clearly pending hours, then offers confirmed Eastern weekday hours', () => {
    const pending = announcementMessages(new Date(), business);
    expect(pending).toContainEqual({ key: 'Full opening · November 3.' });
    expect(pending).toContainEqual({ key: 'Hours coming soon.' });
    const confirmed = announcementMessages(new Date('2026-11-06T14:00:00-05:00'), {
      ...business,
      hours: [null, null, null, null, null, { pickup: '11 am–9 pm', delivery: 'Noon–8 pm' }, null],
    });
    expect(confirmed).toContainEqual({ key: 'We’re fully open.' });
    expect(confirmed).toContainEqual({
      key: 'Today’s takeout · {hours}',
      values: { hours: '11 am–9 pm' },
    });
    expect(confirmed).toContainEqual({
      key: 'Today’s delivery · {hours}',
      values: { hours: 'Noon–8 pm' },
    });
    expect(confirmed).not.toContainEqual({ key: 'Hours coming soon.' });
  });

  it('stays still for reduced motion and responds to preference changes', () => {
    let listener: (() => void) | undefined;
    const preference = {
      matches: true,
      addEventListener: vi.fn((_event: string, callback: () => void) => {
        listener = callback;
      }),
      removeEventListener: vi.fn(),
    };
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => preference),
    );
    render(<RotatingAnnouncement />);
    act(() => vi.advanceTimersByTime(15000));
    expect(screen.getByText('GOOD FOOD. GOOD MOOD.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Pause announcements' })).not.toBeInTheDocument();
    act(() => {
      preference.matches = false;
      listener?.();
    });
    act(() => vi.advanceTimersByTime(6740));
    expect(screen.getByText('Good noodles. Great neighbors.')).toBeInTheDocument();
  });

  it('supports motion off and cleans up a pending fade when unmounted', () => {
    const { rerender, unmount } = render(<RotatingAnnouncement motion="off" />);
    act(() => vi.advanceTimersByTime(15000));
    expect(screen.getByText('GOOD FOOD. GOOD MOOD.')).toBeInTheDocument();
    expect(vi.getTimerCount()).toBe(0);
    rerender(<RotatingAnnouncement />);
    act(() => vi.advanceTimersByTime(6500));
    expect(vi.getTimerCount()).toBe(2);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
