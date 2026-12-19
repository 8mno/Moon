import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import type { Link } from '../config/schema.ts';
import { usePreferences } from '../app/PreferencesContext.tsx';

interface LinkSearchProps {
  links: readonly Link[];
  open: boolean;
  onClose: () => void;
}

/** A lightweight, keyboard-first search dialog for the links already on the page. */
export function LinkSearch({ links, open, onClose }: LinkSearchProps) {
  const { locale, t } = usePreferences();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const term = query.trim().toLocaleLowerCase(locale);
    if (!term) return links;

    return links.filter((link) =>
      [link.label, link.handle ?? '', link.url, t.categories[link.category]].some((value) =>
        value.toLocaleLowerCase(locale).includes(term),
      ),
    );
  }, [links, locale, query, t.categories]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setQuery('');
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    } else if (!open && dialog.open) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="search-dialog"
      aria-labelledby="search-dialog-title"
      aria-describedby="search-dialog-hint"
      onCancel={onClose}
      onClick={closeOnBackdrop}
    >
      <div className="search-dialog__panel">
        <div className="search-dialog__heading">
          <h2 id="search-dialog-title">{t.searchLinks}</h2>
          <button
            type="button"
            className="search-dialog__close"
            onClick={onClose}
            aria-label={t.closeSearch}
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        <label className="search-dialog__input-wrap">
          <Search aria-hidden="true" size={20} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            autoComplete="off"
            spellCheck={false}
          />
        </label>

        <ul className="search-dialog__results">
          {results.length > 0 ? (
            results.map((link) => (
              <li key={link.id}>
                <a
                  className="search-dialog__result"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                >
                  <span className="search-dialog__result-main">
                    <span className="search-dialog__result-label">{link.label}</span>
                    {link.handle ? (
                      <span className="search-dialog__result-handle" dir="ltr">
                        {link.handle}
                      </span>
                    ) : null}
                  </span>
                  <span className="search-dialog__result-category">
                    {t.categories[link.category]}
                  </span>
                  <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              </li>
            ))
          ) : (
            <li className="search-dialog__empty">{t.noSearchResults}</li>
          )}
        </ul>

        <p id="search-dialog-hint" className="search-dialog__hint">
          <kbd>Esc</kbd>
          <span>{t.closeSearch}</span>
        </p>
      </div>
    </dialog>
  );
}
