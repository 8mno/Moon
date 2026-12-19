import { moonConfigSchema, type MoonConfigInput } from './schema.ts';

/**
 * Everything personal on the site lives in this one file.
 *
 * Any text starting with "TODO:" is a placeholder that has not been filled in.
 * `npm run validate:config` lists them. Nothing here is invented: only the
 * name, GitHub handle and repository path you supplied are filled in.
 */
export const rawConfig: MoonConfigInput = {
  schemaVersion: 1,
  site: {
    url: 'https://8mno.github.io/Moon/',
    defaultLocale: 'en',
  },
  profile: {
    name: 'Moon',
    handle: '8mno',
    tagline: {
      en: 'TODO: your tagline in English',
      ar: 'TODO: your tagline in Arabic',
    },
  },
  links: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/8mno',
      category: 'code',
    },
  ],
  projects: [],
};

export const moonConfig = moonConfigSchema.parse(rawConfig);
