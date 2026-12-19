import { ArrowUpRight } from 'lucide-react';
import type { Link } from '../config/schema.ts';
import { usePreferences } from '../app/PreferencesContext.tsx';

const ORDER = ['contact', 'social', 'community', 'code'] as const;

interface LinkGroupsProps {
  links: readonly Link[];
}

/** Links grouped by category, in a fixed order. Empty categories are not shown. */
export function LinkGroups({ links }: LinkGroupsProps) {
  const { t } = usePreferences();

  return (
    <div className="link-groups">
      {ORDER.map((category) => {
        const items = links.filter((link) => link.category === category);
        if (items.length === 0) return null;
        const headingId = `links-${category}`;
        return (
          <section key={category} aria-labelledby={headingId} className="link-group">
            <h2 id={headingId} className="link-group__title">
              {t.categories[category]}
            </h2>
            <ul className="link-group__list">
              {items.map((link) => (
                <li key={link.id}>
                  <a className="link-row" href={link.url} target="_blank" rel="noopener noreferrer">
                    <span className="link-row__label">{link.label}</span>
                    {link.handle ? (
                      <span className="link-row__handle" dir="ltr">
                        {link.handle}
                      </span>
                    ) : null}
                    <ArrowUpRight className="link-row__arrow" aria-hidden="true" size={20} />
                    <span className="visually-hidden"> ({t.opensInNewTab})</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
