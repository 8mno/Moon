import { beforeEach, describe, expect, it } from 'vitest';
import { PREFS_KEY, applyPrefs, readPrefs, writePrefs, type Prefs } from './preferences.ts';

const defaults: Prefs = { theme: 'system', locale: 'en' };

beforeEach(() => {
  localStorage.clear();
});

describe('preferences storage', () => {
  it('returns defaults when nothing is saved', () => {
    expect(readPrefs(defaults)).toEqual(defaults);
  });

  it('round-trips saved preferences', () => {
    writePrefs({ theme: 'dark', locale: 'ar' });
    expect(readPrefs(defaults)).toEqual({ theme: 'dark', locale: 'ar' });
  });

  it.each([
    'not json',
    '{"v":2,"theme":"dark","locale":"en"}',
    '{"v":1,"theme":"neon","locale":"en"}',
    '{"v":1,"theme":"dark","locale":"fr"}',
    'null',
    '[]',
  ])('falls back to defaults for bad data %s', (raw) => {
    localStorage.setItem(PREFS_KEY, raw);
    expect(readPrefs(defaults)).toEqual(defaults);
  });
});

describe('applyPrefs', () => {
  it('sets language, direction and explicit theme', () => {
    const root = document.createElement('html');
    applyPrefs({ theme: 'light', locale: 'ar' }, root);
    expect(root.lang).toBe('ar');
    expect(root.dir).toBe('rtl');
    expect(root.dataset.theme).toBe('light');
  });

  it('removes the theme attribute for system', () => {
    const root = document.createElement('html');
    root.dataset.theme = 'dark';
    applyPrefs({ theme: 'system', locale: 'en' }, root);
    expect(root.dir).toBe('ltr');
    expect(root.dataset.theme).toBeUndefined();
  });
});
