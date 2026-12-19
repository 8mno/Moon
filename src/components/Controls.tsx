import { Monitor, Moon, Search, Sun } from 'lucide-react';
import { usePreferences } from '../app/PreferencesContext.tsx';

const THEME_ICON = { system: Monitor, light: Sun, dark: Moon } as const;

interface ControlsProps {
  onOpenSearch: () => void;
}

/** Search, language, and theme controls. */
export function Controls({ onOpenSearch }: ControlsProps) {
  const { theme, t, toggleLocale, cycleTheme } = usePreferences();
  const ThemeIcon = THEME_ICON[theme];

  return (
    <div className="controls">
      <button
        type="button"
        className="control control--search"
        onClick={onOpenSearch}
        aria-label={t.searchLinks}
        aria-keyshortcuts="Control+K Meta+K"
        title={`${t.searchLinks} (Ctrl+K)`}
      >
        <Search aria-hidden="true" size={17} />
        <span>{t.searchLinks}</span>
        <kbd>Ctrl K</kbd>
      </button>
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
