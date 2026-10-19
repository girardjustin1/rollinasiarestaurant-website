import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { AnalyticsConsentProvider } from '../components/AnalyticsConsent';
import { analyticsChoiceSavedAttribute, analyticsConsentStorageKey } from '../data/analytics';

const banner = 'Your privacy. Your choice.';

describe('analytics banner on first paint', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute(analyticsChoiceSavedAttribute);
  });

  it('is part of the pre-rendered HTML, so first-time visitors see it immediately', () => {
    const html = renderToString(<AnalyticsConsentProvider>page</AnalyticsConsentProvider>);
    expect(html).toContain(banner);
  });

  it('is hidden before paint by index.html, using the same storage key and attribute', () => {
    const page = readFileSync(resolve('index.html'), 'utf8');
    expect(page).toContain(`'${analyticsConsentStorageKey}'`);
    expect(page).toContain(`'${analyticsChoiceSavedAttribute}'`);
  });

  it('closes for a returning visitor and hands control back to React', () => {
    vi.stubGlobal('localStorage', { getItem: () => 'denied', setItem: () => {} });
    document.documentElement.setAttribute(analyticsChoiceSavedAttribute, '');
    render(<AnalyticsConsentProvider>page</AnalyticsConsentProvider>);
    expect(screen.queryByText(banner)).not.toBeInTheDocument();
    expect(document.documentElement).not.toHaveAttribute(analyticsChoiceSavedAttribute);
  });
});
