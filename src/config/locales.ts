/** Locales the site supports. Arabic is rendered right-to-left. Kept free of Zod so the browser bundle stays small. */
export const LOCALES = ['en', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];
