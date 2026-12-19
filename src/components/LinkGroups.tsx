import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type { Link } from '../config/schema.ts';
import { usePreferences } from '../app/PreferencesContext.tsx';

const ORDER = ['contact', 'social', 'community', 'code'] as const;

interface LinkGroupsProps {
  links: readonly Link[];
}

type CopyState = { id: string; status: 'copied' | 'failed' } | null;

/** Links grouped by category, with an accessible copy action for each destination. */
export function LinkGroups({ links }: LinkGroupsProps) {
  const { t } = usePreferences();
  const [copyState, setCopyState] = useState<CopyState>(null);

  async function copyLink(link: Link) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(link.url);
      setCopyState({ id: link.id, status: 'copied' });
    } catch {
      setCopyState({ id: link.id, status: 'failed' });
    }
  }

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
              {items.map((link) => {
                const status = copyState?.id === link.id ? copyState.status : null;
                const CopyIcon = status === 'copied' ? Check : Copy;
                const copyLabel = `${t.copyLink}: ${link.label}`;
                return (
                  <li key={link.id}>
                    <div className="link-item">
                      <a
                        className="link-row"
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="link-row__label">{link.label}</span>
                        {link.handle ? (
                          <span className="link-row__handle" dir="ltr">
                            {link.handle}
                          </span>
                        ) : null}
                        <ArrowUpRight className="link-row__arrow" aria-hidden="true" size={20} />
                        <span className="visually-hidden"> ({t.opensInNewTab})</span>
                      </a>
                      <button
                        className="link-copy"
                        type="button"
                        onClick={() => void copyLink(link)}
                        aria-label={copyLabel}
                        title={copyLabel}
                      >
                        <CopyIcon aria-hidden="true" size={18} />
                      </button>
                      <span className="visually-hidden" aria-live="polite" aria-atomic="true">
                        {status === 'copied' ? t.linkCopied : null}
                        {status === 'failed' ? t.copyFailed : null}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
