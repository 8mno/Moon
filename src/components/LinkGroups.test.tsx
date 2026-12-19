import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PreferencesProvider } from '../app/PreferencesContext.tsx';
import type { Link } from '../config/schema.ts';
import { LinkGroups } from './LinkGroups.tsx';

const links: Link[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '8mno',
    url: 'https://github.com/8mno',
    category: 'code',
  },
];

function renderLinks() {
  return render(
    <PreferencesProvider>
      <LinkGroups links={links} />
    </PreferencesProvider>,
  );
}

describe('LinkGroups copy action', () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(() => {
    localStorage.clear();
  });

  it('copies the destination URL and announces success', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    renderLinks();
    fireEvent.click(screen.getByRole('button', { name: 'Copy link: GitHub' }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('https://github.com/8mno');
      expect(screen.getByText('Link copied to clipboard.')).toBeTruthy();
    });
  });

  it('announces failure when clipboard access is rejected', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('permission denied'));
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    renderLinks();
    fireEvent.click(screen.getByRole('button', { name: 'Copy link: GitHub' }));

    await waitFor(() => {
      expect(screen.getByText(/Could not copy the link/)).toBeTruthy();
    });
  });
});
