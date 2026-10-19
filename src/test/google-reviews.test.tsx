import { afterEach, describe, expect, it } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { ReviewPromptProvider, reviewPlacements } from '../components/GoogleReviewPrompt';
import { MenuPage } from '../pages/MenuPage';
import { business } from '../data/business';
import { setLanguage } from '../i18n';

const reviewLinks = () =>
  screen.queryAllByRole('link', { name: /Review us on Google|Leave a Google review/ });

describe('Google review concepts', () => {
  afterEach(() => act(() => setLanguage('en')));

  it('stays off the live pages until a placement is chosen', () => {
    render(<MenuPage />);
    expect(reviewLinks()).toHaveLength(0);
  });

  it('shows all three placements, each opening the real review form in a new tab', () => {
    render(
      <ReviewPromptProvider placements={reviewPlacements}>
        <MenuPage />
      </ReviewPromptProvider>,
    );
    const links = reviewLinks();
    expect(links).toHaveLength(3);
    for (const link of links) {
      expect(link).toHaveAttribute('href', business.googleReviewUrl);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAccessibleName(/\(opens in a new tab\)$/);
    }
    expect(screen.getByRole('heading', { name: /Loved your noodles\?/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Share it on Google\./ })).toBeInTheDocument();
    expect(screen.getByText('Already ordered?')).toBeInTheDocument();
  });

  it('shows only the chosen placements', () => {
    render(
      <ReviewPromptProvider placements={['footer']}>
        <MenuPage />
      </ReviewPromptProvider>,
    );
    expect(reviewLinks()).toHaveLength(1);
    expect(screen.queryByText('Already ordered?')).not.toBeInTheDocument();
  });

  it('translates the invitations', () => {
    render(
      <ReviewPromptProvider placements={reviewPlacements}>
        <MenuPage />
      </ReviewPromptProvider>,
    );
    act(() => setLanguage('zh-CN'));
    expect(screen.getAllByRole('link', { name: /在 Google 上评价我们/ })).toHaveLength(2);
    expect(screen.getByRole('link', { name: /留下 Google 评价/ })).toBeInTheDocument();
  });
});
