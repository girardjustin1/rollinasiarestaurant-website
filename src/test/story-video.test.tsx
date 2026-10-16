import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StoryVideoHero } from '../components/StoryVideoHero';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function mediaEnvironment(reduced: boolean) {
  let listener: (() => void) | undefined;
  const preference = {
    matches: reduced,
    addEventListener: vi.fn((_event: string, callback: () => void) => {
      listener = callback;
    }),
    removeEventListener: vi.fn(),
  };
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => preference),
  );
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function (
    this: HTMLMediaElement,
  ) {
    fireEvent.play(this);
    return Promise.resolve();
  });
  const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (
    this: HTMLMediaElement,
  ) {
    fireEvent.pause(this);
  });
  return { preference, play, pause, notify: () => listener?.() };
}

describe('The story background video', () => {
  it('plays muted and inline, and lets the visitor pause and resume it', async () => {
    const media = mediaEnvironment(false);
    const user = userEvent.setup();
    const { container } = render(<StoryVideoHero />);
    const video = container.querySelector('video')!;
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(video.playsInline).toBe(true);
    expect(video).toHaveAttribute('src', '/videos/about-kitchen-loop.mp4');
    await user.click(screen.getByRole('button', { name: 'Pause background video' }));
    expect(media.pause).toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Play background video' }));
    expect(media.play).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('button', { name: 'Pause background video' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    act(() => {
      media.preference.matches = true;
      media.notify();
    });
    expect(screen.getByRole('button', { name: 'Play background video' })).toBeInTheDocument();
  });

  it('leaves the video unloaded for reduced motion until the visitor chooses to play', async () => {
    const media = mediaEnvironment(true);
    const user = userEvent.setup();
    const { container, unmount } = render(<StoryVideoHero />);
    const video = container.querySelector('video')!;
    expect(video).toHaveAttribute('poster', '/images/about-kitchen-poster.webp');
    expect(video).not.toHaveAttribute('src');
    expect(media.play).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Play background video' }));
    expect(media.play).toHaveBeenCalledTimes(1);
    unmount();
    expect(media.preference.removeEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    );
  });

  it('keeps the page usable if autoplay is rejected or the movie cannot load', async () => {
    const media = mediaEnvironment(false);
    media.play.mockRejectedValue(new Error('Autoplay denied'));
    const { container } = render(<StoryVideoHero />);
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Play background video' })).toBeInTheDocument(),
    );
    fireEvent.error(container.querySelector('video')!);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Bringing people together/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Meet Joy, Marcus & Leo/ })).toHaveAttribute(
      'href',
      '#our-family',
    );
  });
});
