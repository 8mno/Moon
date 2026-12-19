import { useMemo } from 'react';
import { moonConfig } from '../config/moon.config.ts';
import { isPlaceholder } from '../config/placeholder.ts';
import { Controls } from '../components/Controls.tsx';
import { LinkGroups } from '../components/LinkGroups.tsx';
import { MoonMark } from '../components/MoonMark.tsx';
import { getMoonPhase } from '../lib/moonPhase.ts';
import { usePreferences } from './PreferencesContext.tsx';

export function App() {
  const { profile, links } = moonConfig;
  const { locale, t } = usePreferences();
  const phase = useMemo(() => getMoonPhase(new Date()), []);
  const tagline = profile.tagline[locale];
  const percent = new Intl.NumberFormat(locale === 'ar' ? 'ar-u-nu-latn' : 'en', {
    style: 'percent',
    maximumFractionDigits: 0,
  }).format(phase.illumination);
  const phaseLabel = `${t.phases[phase.name]} · ${percent} ${t.illuminated}`;

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <div className="page">
        <header className="topbar">
          <Controls />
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
    </>
  );
}
