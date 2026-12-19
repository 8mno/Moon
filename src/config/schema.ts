import { z } from 'zod';

/** Locales the site supports. Arabic is rendered right-to-left. */
export const LOCALES = ['en', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];

/** Text that must exist in every supported locale. */
export const localizedText = z.strictObject({
  en: z.string().trim().min(1),
  ar: z.string().trim().min(1),
});
export type LocalizedText = z.infer<typeof localizedText>;

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'use lowercase letters, digits, dashes');

/** Only https pages. Plain http is rejected on purpose. */
const httpsUrl = z.url({ protocol: /^https$/ });

/** Links people can follow: web pages, email, phone. Nothing executable (no javascript:, data:). */
const linkUrl = z.url({ protocol: /^(https|mailto|tel)$/ });

export const linkSchema = z.strictObject({
  id: slug,
  label: z.string().trim().min(1),
  /** How the account is written on screen, e.g. "@name". Optional. */
  handle: z.string().trim().min(1).optional(),
  url: linkUrl,
  category: z.enum(['social', 'community', 'contact', 'code']),
  description: localizedText.optional(),
});
export type Link = z.infer<typeof linkSchema>;

export const projectSchema = z.strictObject({
  id: slug,
  name: z.string().trim().min(1),
  summary: localizedText,
  url: httpsUrl.optional(),
  repo: httpsUrl.optional(),
  tags: z.array(z.string().trim().min(1)).default([]),
});
export type Project = z.infer<typeof projectSchema>;

export const profileSchema = z.strictObject({
  name: z.string().trim().min(1),
  handle: z.string().trim().min(1),
  tagline: localizedText,
  bio: localizedText.optional(),
});

export const siteSchema = z.strictObject({
  /** Public URL including the /Moon/ path. Used for canonical and social metadata. */
  url: httpsUrl,
  defaultLocale: z.enum(LOCALES),
});

export const moonConfigSchema = z
  .strictObject({
    schemaVersion: z.literal(1),
    site: siteSchema,
    profile: profileSchema,
    links: z.array(linkSchema),
    projects: z.array(projectSchema),
  })
  .superRefine((config, ctx) => {
    for (const key of ['links', 'projects'] as const) {
      const seen = new Set<string>();
      config[key].forEach((item, index) => {
        if (seen.has(item.id)) {
          ctx.addIssue({
            code: 'custom',
            path: [key, index, 'id'],
            message: `duplicate id "${item.id}"`,
          });
        }
        seen.add(item.id);
      });
    }
  });

export type MoonConfig = z.infer<typeof moonConfigSchema>;
export type MoonConfigInput = z.input<typeof moonConfigSchema>;
