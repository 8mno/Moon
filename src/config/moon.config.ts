import type { MoonConfigInput } from './schema.ts';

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
      en: 'Say hello. I’m always up for a conversation.',
      ar: 'تواصل معي، يسعدني الحديث معك.',
    },
  },
  links: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: '@8mon',
      url: 'https://wa.me/@8mon',
      category: 'contact',
    },
    {
      id: 'telegram',
      label: 'Telegram',
      handle: '@mo8_n',
      url: 'https://t.me/mo8_n',
      category: 'contact',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@8mno_',
      url: 'https://www.instagram.com/8mno_',
      category: 'social',
    },
    {
      id: 'x',
      label: 'X',
      handle: '@8mno_',
      url: 'https://x.com/8mno_',
      category: 'social',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '8mno',
      url: 'https://github.com/8mno',
      category: 'code',
    },
  ],
  projects: [],
};

/** The build-time validator checks this raw object; runtime code consumes it directly. */
export const moonConfig: MoonConfigInput = rawConfig;
