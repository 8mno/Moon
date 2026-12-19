import { useEffect, useMemo, useState } from 'react';
import { moonConfig } from '../config/moon.config.ts';
import { isPlaceholder } from '../config/placeholder.ts';
import { Controls } from '../components/Controls.tsx';
import { LinkGroups } from '../components/LinkGroups.tsx';
import { LinkSearch } from '../components/LinkSearch.tsx';
import { MoonMark } from '../components/MoonMark.tsx';
import { getMoonPhase } from '../lib/moonPhase.ts';
import { usePreferences } from './PreferencesContext.tsx';

export function App() {
  const { profile, links } = moonConfig;
  const { locale, t } = usePreferences();
  const [searchOpen, setSearchOpen] = useState(false);
  const phase = useMemo(() => getMoonPhase(new Date()), []);
  const tagline = profile.tagline[locale];
  const percent = new Intl.NumberFormat(locale === 'ar' ? 'ar-u-nu-latn' : 'en', {
    style: 'percent',
    maximumFractionDigits: 0,
  }).format(phase.illumination);
  const phaseLabel = `${t.phases[phase.name]} · ${percent} ${t.illuminated}`;

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      } else if (event.key === 'Escape') {
        setSearchOpen(false);
      }
    }

    window.addEventListener('keydown', handleShortcut);
    return () => {
      window.removeEventListener('keydown', handleShortcut);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <div className="page">
        <header className="topbar">
          <Controls
            onOpenSearch={() => {
              setSearchOpen(true);
            }}
          />
        </header>

        <main id="main" className="main">
          <section className="hero" aria-labelledby="name">
            <h1 id="name" className="hero__name" lang="en">
              {profile.name}
            </h1>
            <div className="hero__moon">
              <MoonMark phase={phase} label={`${t.moonToday}: ${phaseLabel}`} />
            </div>
            {isPlaceholder(tagline) ? null : <p className="hero__tagline">{tagline}</p>}
          </section>

          <LinkGroups links={links} />
        </main>

        <footer className="footer">
          <span>{phaseLabel}</span>
          <span dir="ltr">
            © {new Date().getFullYear()} {profile.name}
          </span>
        </footer>
      </div>
      <LinkSearch
        links={links}
        open={searchOpen}
        onClose={() => {
          setSearchOpen(false);
        }}
      />
    </>
  );
}
