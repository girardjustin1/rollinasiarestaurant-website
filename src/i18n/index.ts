import { useSyncExternalStore } from 'react';
import chinese from './zh-CN.json';

export type Language = 'en' | 'zh-CN';
export const languageStorageKey = 'rollinasia-language';
const normalize = (text: string) => text.trim().replace(/\s+/g, ' ').toLocaleLowerCase('en-US');
const exactTranslations = new Map<string, string>(Object.entries(chinese));
const translations = new Map<string, string>(
  Object.entries(chinese).map(([key, value]) => [normalize(key), value]),
);
const listeners = new Set<() => void>();
function readLanguage(): Language {
  try {
    return window.localStorage.getItem(languageStorageKey) === 'zh-CN' ? 'zh-CN' : 'en';
  } catch {
    return 'en';
  }
}
let language: Language = typeof window === 'undefined' ? 'en' : readLanguage();
function updateDocument() {
  if (typeof document !== 'undefined') document.documentElement.lang = language;
}
updateDocument();

function emit() {
  updateDocument();
  listeners.forEach((listener) => listener());
}
export function setLanguage(next: Language) {
  try {
    window.localStorage.setItem(languageStorageKey, next);
  } catch {
    // The language switch still works when browser storage is unavailable.
  }
  language = next;
  emit();
}
function syncStorage(event: StorageEvent) {
  if (event.key !== languageStorageKey && event.key !== null) return;
  language = readLanguage();
  emit();
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener('storage', syncStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('storage', syncStorage);
  };
}

export function translate<T>(
  value: T,
  locale: Language,
  values?: Record<string, string | number>,
): T {
  if (typeof value !== 'string') return value;
  const translated =
    locale === 'zh-CN'
      ? (exactTranslations.get(value.trim()) ?? translations.get(normalize(value)))
      : undefined;
  let text = translated === undefined ? value : value.replace(value.trim(), translated);
  if (values)
    text = text.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
  return text as T;
}
export function useLocale() {
  const locale = useSyncExternalStore(
    subscribe,
    () => language,
    () => 'en' as const,
  );
  return {
    language: locale,
    setLanguage,
    t: <T>(value: T, values?: Record<string, string | number>) => translate(value, locale, values),
  };
}
