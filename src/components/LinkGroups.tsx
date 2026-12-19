import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Code2,
  Camera,
  Link2,
  MessageCircle,
  Send,
} from 'lucide-react';
import type { Link } from '../config/schema.ts';
import { usePreferences } from '../app/PreferencesContext.tsx';

const ORDER = ['contact', 'social', 'community', 'code'] as const;

interface LinkGroupsProps {
  links: readonly Link[];
}

type CopyState = { id: string; status: 'copied' | 'failed' } | null;

function PlatformIcon({ id }: { id: string }) {
  const iconProps = { size: 19, strokeWidth: 1.8, 'aria-hidden': true as const };

  switch (id) {
    case 'whatsapp':
      return <MessageCircle {...iconProps} />;
    case 'telegram':
      return <Send {...iconProps} />;
    case 'instagram':
      return <Camera {...iconProps} />;
    case 'x':
      return (
        <span className="link-card__x-mark" aria-hidden="true">
          𝕏
        </span>
      );
    case 'github':
      return <Code2 {...iconProps} />;
    default:
      return <Link2 {...iconProps} />;
  }
}

/** Links grouped by category, with an accessible copy action for each destination. */
export function LinkGroups({ links }: LinkGroupsProps) {
  const { t } = usePreferences();
  const [copyState, setCopyState] = useState<CopyState>(null);

  async function copyLink(link: Link) {
    try {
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
        const count = new Intl.NumberFormat('en', { minimumIntegerDigits: 2 }).format(items.length);
        return (
          <section key={category} aria-labelledby={headingId} className="link-group">
            <div className="link-group__head">
              <h3 id={headingId} className="link-group__title">
                {t.categories[category]}
              </h3>
              <span className="link-group__count" aria-label={`${items.length} links`}>
                {count}
              </span>
            </div>
            <ul className="link-group__list">
              {items.map((link) => {
                const status = copyState?.id === link.id ? copyState.status : null;
                const CopyIcon = status === 'copied' ? Check : Copy;
                const copyLabel = `${t.copyLink}: ${link.label}`;
                return (
                  <li key={link.id} className="link-card__item">
                    <a
                      className="link-card__main"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className={`link-card__icon link-card__icon--${link.id}`}>
                        <PlatformIcon id={link.id} />
                      </span>
                      <span className="link-card__text">
                        <span className="link-card__label">{link.label}</span>
                        {link.handle ? (
                          <span className="link-card__handle" dir="ltr">
                            {link.handle}
                          </span>
                        ) : null}
                      </span>
                      <ArrowUpRight className="link-card__arrow" aria-hidden="true" size={18} />
                      <span className="visually-hidden"> ({t.opensInNewTab})</span>
                    </a>
                    <button
                      className="link-card__copy"
                      type="button"
                      onClick={() => void copyLink(link)}
                      aria-label={copyLabel}
                      title={copyLabel}
                    >
                      <CopyIcon aria-hidden="true" size={16} />
                    </button>
                    <span className="visually-hidden" aria-live="polite" aria-atomic="true">
                      {status === 'copied' ? t.linkCopied : null}
                      {status === 'failed' ? t.copyFailed : null}
                    </span>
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