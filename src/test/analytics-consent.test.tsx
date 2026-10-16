import { StrictMode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  AnalyticsConsentProvider,
  AnalyticsPreferencesButton,
} from '../components/AnalyticsConsent';
import { analyticsConsentStorageKey, googleAnalyticsMeasurementId } from '../data/analytics';
import { analyticsScriptId, applyAnalyticsConsent } from '../lib/analytics';
import { setLanguage } from '../i18n';

const measurementId = googleAnalyticsMeasurementId;
const disableKey = `ga-disable-${measurementId}` as const;

beforeEach(() => {
  const values = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  });
});
afterEach(() => {
  cleanup();
  document.getElementById(analyticsScriptId)?.remove();
  for (const cookie of document.cookie.split(';')) {
    document.cookie = `${cookie.trim().split('=')[0]}=; Max-Age=0; Path=/`;
  }
  delete window.gtag;
  delete window.dataLayer;
  delete window[disableKey];
  vi.restoreAllMocks();
  act(() => setLanguage('en'));
  vi.unstubAllGlobals();
});

function preview() {
  return render(
    <StrictMode>
      <AnalyticsConsentProvider measurementId={measurementId}>
        <main>A little Joy.</main>
        <AnalyticsPreferencesButton />
      </AnalyticsConsentProvider>
    </StrictMode>,
  );
}
function commands() {
  return (window.dataLayer ?? []).map((entry) => Array.from(entry as IArguments));
}

describe('Google Analytics consent', () => {
  it('makes no Google tag or queue before a choice, or after Deny and a return visit', async () => {
    const user = userEvent.setup();
    const shown = preview();
    expect(screen.getByRole('region', { name: 'Your privacy. Your choice.' })).toBeInTheDocument();
    expect(window[disableKey]).toBe(true);
    expect(document.getElementById(analyticsScriptId)).toBeNull();
    expect(window.dataLayer).toBeUndefined();
    await user.click(screen.getByRole('button', { name: 'Deny' }));
    expect(window.localStorage.getItem(analyticsConsentStorageKey)).toBe('denied');
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    expect(document.getElementById(analyticsScriptId)).toBeNull();
    expect(window.dataLayer).toBeUndefined();
    shown.unmount();
    preview();
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    expect(document.getElementById(analyticsScriptId)).toBeNull();
  });

  it('loads the supplied GA4 ID once after Accept, with advertising consent denied', async () => {
    const user = userEvent.setup();
    preview();
    await user.click(screen.getByRole('button', { name: 'Accept' }));
    expect(window.localStorage.getItem(analyticsConsentStorageKey)).toBe('accepted');
    expect(window[disableKey]).toBe(false);
    expect(document.getElementById(analyticsScriptId)).toHaveAttribute(
      'src',
      `https://www.googletagmanager.com/gtag/js?id=${measurementId}`,
    );
    expect(commands()[0]).toEqual([
      'consent',
      'default',
      {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      },
    ]);
    expect(commands()[1]).toEqual([
      'consent',
      'update',
      {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      },
    ]);
    expect(commands().filter(([command]) => command === 'config')).toEqual([
      [
        'config',
        measurementId,
        expect.objectContaining({
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
          page_location: `${window.location.origin}${window.location.pathname}`,
        }),
      ],
    ]);
    await user.click(screen.getByRole('button', { name: 'Analytics preferences' }));
    await user.click(screen.getByRole('button', { name: 'Accept' }));
    expect(document.querySelectorAll(`#${analyticsScriptId}`)).toHaveLength(1);
    expect(commands().filter(([command]) => command === 'config')).toHaveLength(1);
  });

  it('honors returning consent and lets the footer withdraw it without touching other settings', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(analyticsConsentStorageKey, 'accepted');
    preview();
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    expect(document.getElementById(analyticsScriptId)).not.toBeNull();
    document.cookie = '_ga=test; Path=/';
    document.cookie = '_ga_WRPE10PWXQ=session; Path=/';
    document.cookie = 'rollinasia-language=zh-CN; Path=/';
    const preferences = screen.getByRole('button', { name: 'Analytics preferences' });
    await user.click(preferences);
    expect(screen.getByRole('heading', { name: 'Your privacy. Your choice.' })).toHaveFocus();
    expect(screen.getByText('Current choice: Accepted')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Deny' }));
    expect(window[disableKey]).toBe(true);
    expect(window.localStorage.getItem(analyticsConsentStorageKey)).toBe('denied');
    expect(document.cookie).not.toMatch(/_ga/);
    expect(document.cookie).toContain('rollinasia-language=zh-CN');
    expect(preferences).toHaveFocus();
    expect(screen.getByRole('status')).toHaveTextContent('Analytics preference saved.');
  });

  it('syncs consent changes and cleared storage from another tab', () => {
    window.localStorage.setItem(analyticsConsentStorageKey, 'accepted');
    preview();
    expect(window[disableKey]).toBe(false);
    fireEvent(
      window,
      new StorageEvent('storage', { key: analyticsConsentStorageKey, newValue: 'denied' }),
    );
    expect(window[disableKey]).toBe(true);
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    fireEvent(window, new StorageEvent('storage', { key: null }));
    expect(screen.getByRole('region')).toBeInTheDocument();
    expect(window[disableKey]).toBe(true);
  });

  it('fails closed on invalid consent and still accepts choices when browser storage is blocked', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(analyticsConsentStorageKey, 'true');
    const view = preview();
    expect(document.getElementById(analyticsScriptId)).toBeNull();
    expect(screen.getByRole('region')).toBeInTheDocument();
    view.unmount();
    vi.spyOn(window.localStorage, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    preview();
    await user.click(screen.getByRole('button', { name: 'Accept' }));
    expect(document.getElementById(analyticsScriptId)).not.toBeNull();
    await user.click(screen.getByRole('button', { name: 'Analytics preferences' }));
    await user.click(screen.getByRole('button', { name: 'Deny' }));
    expect(window[disableKey]).toBe(true);
  });

  it('does not load tags for a missing or invalid measurement ID', () => {
    applyAnalyticsConsent(undefined, 'accepted');
    applyAnalyticsConsent('not-a-measurement-id', 'accepted');
    expect(document.getElementById(analyticsScriptId)).toBeNull();
    expect(window.dataLayer).toBeUndefined();
  });

  it('translates the choices and settings into Simplified Chinese', async () => {
    act(() => setLanguage('zh-CN'));
    const user = userEvent.setup();
    preview();
    expect(screen.getByRole('region', { name: '你的隐私，由你决定。' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '同意' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '拒绝' }));
    await user.click(screen.getByRole('button', { name: '分析偏好设置' }));
    expect(screen.getByText('当前选择：已拒绝')).toBeInTheDocument();
  });
});
