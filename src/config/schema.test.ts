import { describe, expect, it } from 'vitest';
import { rawConfig } from './moon.config.ts';
import { moonConfigSchema, type MoonConfigInput } from './schema.ts';

const withLinks = (links: MoonConfigInput['links']): MoonConfigInput => ({ ...rawConfig, links });

const link = { id: 'x', label: 'X', category: 'social' as const };

describe('moonConfigSchema', () => {
  it('accepts the shipped config', () => {
    expect(moonConfigSchema.safeParse(rawConfig).success).toBe(true);
  });

  it.each(['https://example.com', 'mailto:hi@example.com', 'tel:+15550100'])(
    'accepts link url %s',
    (url) => {
      expect(moonConfigSchema.safeParse(withLinks([{ ...link, url }])).success).toBe(true);
    },
  );

  it.each(['javascript:alert(1)', 'data:text/html,hi', 'http://example.com', 'not a url', ''])(
    'rejects link url %j',
    (url) => {
      expect(moonConfigSchema.safeParse(withLinks([{ ...link, url }])).success).toBe(false);
    },
  );

  it('rejects duplicate link ids', () => {
    const url = 'https://example.com';
    const result = moonConfigSchema.safeParse(
      withLinks([
        { ...link, url },
        { ...link, url },
      ]),
    );
    expect(result.success).toBe(false);
  });

  it('requires both English and Arabic text', () => {
    const result = moonConfigSchema.safeParse({
      ...rawConfig,
      profile: { ...rawConfig.profile, tagline: { en: 'Hello' } },
    });
    expect(result.success).toBe(false);
  });

  it('rejects unknown keys', () => {
    expect(moonConfigSchema.safeParse({ ...rawConfig, surprise: true }).success).toBe(false);
  });
});
