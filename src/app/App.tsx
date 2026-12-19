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
          <a className="brand" href="#main" aria-label={profile.name}>
            <span className="brand__symbol" aria-hidden="true">
              <span />
            </span>
            <span className="brand__copy">
              <span className="brand__name">{profile.name}</span>
              <span className="brand__caption">{t.heroEyebrow}</span>
            </span>
          </a>
          <Controls
            onOpenSearch={() => {
              setSearchOpen(true);
            }}
          />
        </header>

        <main id="main" className="main">
          <section className="hero" aria-labelledby="name">
            <div className="hero__copy">
              <p className="hero__eyebrow">
                <span className="hero__eyebrow-mark" aria-hidden="true" />
                {t.heroEyebrow}
              </p>
              <h1 id="name" className="hero__name" lang="en">
                {profile.name}
                <span className="hero__name-period">.</span>
              </h1>
              <p className="hero__handle" dir="ltr">
                @{profile.handle}
              </p>
              {isPlaceholder(tagline) ? null : <p className="hero__tagline">{tagline}</p>}
            </div>

            <aside className="phase-card" aria-label={`${t.moonToday}: ${phaseLabel}`}>
              <div className="phase-card__top">
                <span className="phase-card__caption">{t.phaseCaption}</span>
                <span className="phase-card__status" aria-hidden="true" />
              </div>
              <div className="phase-card__visual">
                <span className="phase-card__orbit phase-card__orbit--outer" />
                <span className="phase-card__orbit phase-card__orbit--inner" />
                <span className="phase-card__star phase-card__star--one" />
                <span className="phase-card__star phase-card__star--two" />
                <MoonMark phase={phase} label="" />
              </div>
              <div className="phase-card__bottom">
                <div>
                  <p className="phase-card__title">{t.moonToday}</p>
                  <p className="phase-card__value">{phaseLabel}</p>
                </div>
                <span className="phase-card__symbol" aria-hidden="true">
                  ✳
                </span>
              </div>
            </aside>
          </section>

          <section className="links-section" aria-labelledby="links-heading">
            <div className="links-section__heading">
              <div>
                <p className="section-eyebrow">{t.linksEyebrow}</p>
                <h2 id="links-heading">{t.linksHeading}</h2>
              </div>
              <p className="links-section__description">{t.linksDescription}</p>
            </div>
            <LinkGroups links={links} />
          </section>
        </main>

        <footer className="footer">
          <div className="footer__brand">
            <span className="footer__symbol" aria-hidden="true" />
            <span>{profile.name}</span>
          </div>
          <p>{t.footerNote}</p>
          <span className="footer__copyright" dir="ltr">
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
