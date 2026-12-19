import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { moonConfig } from '../config/moon.config.ts';
import type { Locale } from '../config/schema.ts';
import { strings, type Strings } from '../i18n/strings.ts';
import {
  THEMES,
  applyPrefs,
  readPrefs,
  writePrefs,
  type Prefs,
  type ThemePref,
} from '../lib/preferences.ts';

interface PreferencesValue extends Prefs {
  t: Strings;
  toggleLocale: () => void;
  cycleTheme: () => void;
}

const PreferencesContext = createContext<PreferencesValue | null>(null);

const defaults: Prefs = { theme: 'system', locale: moonConfig.site.defaultLocale };

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(() => readPrefs(defaults));

  useEffect(() => {
    applyPrefs(prefs);
    writePrefs(prefs);
  }, [prefs]);

  const value = useMemo<PreferencesValue>(
    () => ({
      ...prefs,
      t: strings[prefs.locale],
      toggleLocale: () => {
        setPrefs((p) => ({ ...p, locale: (p.locale === 'en' ? 'ar' : 'en') satisfies Locale }));
      },
      cycleTheme: () => {
        setPrefs((p) => {
          const next: ThemePref = THEMES[(THEMES.indexOf(p.theme) + 1) % THEMES.length] ?? 'system';
          return { ...p, theme: next };
        });
      },
    }),
    [prefs],
  );

  return <PreferencesContext value={value}>{children}</PreferencesContext>;
}

export function usePreferences(): PreferencesValue {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error('usePreferences must be used inside PreferencesProvider');
  return value;
}
