export type AnalyticsChoice = 'accepted' | 'denied' | null;

type GoogleTag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GoogleTag;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

export const analyticsScriptId = 'rollinasia-google-analytics';
const deniedConsent = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};

export function parseAnalyticsChoice(value: string | null): AnalyticsChoice {
  return value === 'accepted' || value === 'denied' ? value : null;
}

function clearAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.trim().split('=')[0])
    .filter((name) => /^_ga(?:_|$)/.test(name));
  const hostname = window.location.hostname;
  // New cookies are scoped to this host and /. Also clear older parent-domain
  // GA cookies without touching language, newsletter, or other site settings.
  const domains = new Set(['', hostname]);
  const parts = hostname.split('.');
  for (let i = 0; i < parts.length - 1; i++) domains.add(parts.slice(i).join('.'));
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ''}`;
    }
  }
}

export function applyAnalyticsConsent(measurementId: string | undefined, choice: AnalyticsChoice) {
  if (!measurementId || !/^G-[A-Z0-9]+$/.test(measurementId)) return;
  const disableKey = `ga-disable-${measurementId}` as const;
  const wasDisabled = window[disableKey];
  window[disableKey] = choice !== 'accepted';
  const existingScript = document.getElementById(analyticsScriptId);

  if (choice !== 'accepted') {
    // The opt-out flag also stops an already loaded tag and an in-flight load.
    if (existingScript && wasDisabled !== true) {
      window.gtag?.('consent', 'update', deniedConsent);
    }
    clearAnalyticsCookies();
    return;
  }

  if (existingScript) {
    if (wasDisabled !== false) {
      window.gtag?.('consent', 'update', { ...deniedConsent, analytics_storage: 'granted' });
    }
    return;
  }

  window.dataLayer ??= [];
  window.gtag ??= function () {
    window.dataLayer!.push(arguments);
  };
  // Basic consent mode: no Google script, request, or consent ping before Accept.
  window.gtag('consent', 'default', deniedConsent);
  window.gtag('consent', 'update', { ...deniedConsent, analytics_storage: 'granted' });
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: window.location.hostname,
    cookie_path: '/',
    // Do not include query strings or fragments, which can contain signup tokens.
    page_location: `${window.location.origin}${window.location.pathname}`,
  });
  const script = document.createElement('script');
  script.id = analyticsScriptId;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.onerror = () => script.remove();
  document.head.append(script);
}
