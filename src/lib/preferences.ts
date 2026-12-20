import { LOCALES, type Locale } from '../config/locales.ts';

export const THEMES = ['system', 'light', 'dark'] as const;
export type ThemePref = (typeof THEMES)[number];

/**
 * Storage key and shape are duplicated in the inline boot script in index.html,
 * which applies them before first paint. Change both together and bump `v`.
 */
export const PREFS_KEY = 'moon:prefs';

function isOneOf<T extends string>(options: readonly T[], value: unknown): value is T {
  return typeof value === 'string' && (options as readonly string[]).includes(value);
}

/** Returns the stored preferences if they match the current shape, otherwise null. */
function parsePrefs(value: unknown): Prefs | null {
  if (typeof value !== 'object' || value === null) return null;
  const { v, theme, locale } = value as Record<string, unknown>;
  if (v !== 1 || !isOneOf(THEMES, theme) || !isOneOf(LOCALES, locale)) return null;
  return { theme, locale };
}

export interface Prefs {
  theme: ThemePref;
  locale: Locale;
}

/** Reads saved preferences. Storage can be blocked or corrupt, so any failure falls back. */
export function readPrefs(defaults: Prefs): Prefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw === null) return defaults;
    return parsePrefs(JSON.parse(raw)) ?? defaults;
  } catch {
    return defaults;
  }
}

export function writePrefs(prefs: Prefs): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ v: 1, ...prefs }));
  } catch {
    // Private mode or quota: preferences simply won't persist.
  }
}

export const isRtl = (locale: Locale): boolean => locale === 'ar';

/** Mirrors the preferences onto <html> so CSS and assistive tech see them. */
export function applyPrefs(prefs: Prefs, root: HTMLElement = document.documentElement): void {
  root.lang = prefs.locale;
  root.dir = isRtl(prefs.locale) ? 'rtl' : 'ltr';
  if (prefs.theme === 'system') delete root.dataset.theme;
  else root.dataset.theme = prefs.theme;
}
