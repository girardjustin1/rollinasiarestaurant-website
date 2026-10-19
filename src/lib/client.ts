import { useEffect, useSyncExternalStore } from 'react';
import { useLocale } from '../i18n';

const subscribe = () => () => {};

// Pages are pre-rendered at build time, so the first browser render must match that HTML.
// Values that depend on the visitor (clock, time zone) use the fallback until hydration ends.
export function useClientValue<T>(read: () => T, fallback: T): T {
  return useSyncExternalStore(subscribe, read, () => fallback);
}

// The English title ships in the pre-rendered <head>; this keeps it in step with the language.
export function useDocumentTitle(title: string) {
  const { t } = useLocale();
  const text = t(title);
  useEffect(() => {
    document.title = text;
  }, [text]);
}
