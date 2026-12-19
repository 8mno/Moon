import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from './App.tsx';
import { PreferencesProvider } from './PreferencesContext.tsx';

function renderApp() {
  return render(
    <PreferencesProvider>
      <App />
    </PreferencesProvider>,
  );
}

describe('link search command palette', () => {
  beforeEach(() => {
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
      configurable: true,
      value: function (this: HTMLDialogElement) {
        this.setAttribute('open', '');
      },
    });
    Object.defineProperty(HTMLDialogElement.prototype, 'close', {
      configurable: true,
      value: function (this: HTMLDialogElement) {
        this.removeAttribute('open');
      },
    });
  });

  afterEach(() => {
    cleanup();
  });

  it('opens with Ctrl+K, filters by username, and closes with Escape', () => {
    renderApp();

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });

    const dialog = screen.getByRole('dialog', { name: 'Search links' });
    expect(dialog.getAttribute('open')).not.toBeNull();

    const search = screen.getByRole('searchbox', {
      name: 'Search by name, handle, or platform…',
    });
    fireEvent.change(search, { target: { value: 'WhatsApp' } });

    const result = within(dialog).getByRole('link', { name: /WhatsApp/ });
    expect(result.getAttribute('href')).toBe('https://wa.me/8mon');
    expect(within(dialog).queryByRole('link', { name: /Telegram/ })).toBeNull();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(dialog.getAttribute('open')).toBeNull();
  });

  it('opens from the visible search button and shows an empty state', () => {
    renderApp();

    fireEvent.click(screen.getByRole('button', { name: 'Search links' }));
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'nothing-matches-this' },
    });

    expect(screen.getByText('No matching links.')).toBeTruthy();
  });
});
