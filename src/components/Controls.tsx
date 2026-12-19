import { Monitor, Moon, Sun } from 'lucide-react';
import { usePreferences } from '../app/PreferencesContext.tsx';

const THEME_ICON = { system: Monitor, light: Sun, dark: Moon } as const;

/** Language and theme switches. Both are real buttons that persist their choice. */
export function Controls() {
  const { theme, t, toggleLocale, cycleTheme } = usePreferences();
  const ThemeIcon = THEME_ICON[theme];

  return (
    <div className="controls">
      <button
        type="button"
        className="control"
        onClick={toggleLocale}
        aria-label={t.switchLanguage}
        lang={t.languageName === 'English' ? 'en' : 'ar'}
      >
        {t.languageName}
      </button>
      <button
        type="button"
        className="control control--icon"
        onClick={cycleTheme}
        aria-label={t.theme[theme]}
        title={t.theme[theme]}
      >
        <ThemeIcon aria-hidden="true" size={18} />
      </button>
    </div>
  );
}
