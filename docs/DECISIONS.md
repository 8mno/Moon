# Decision log

Approved decisions are recorded here so they are not asked twice.

## Approved by the owner

- Contact is direct links only (mailto, copyable handles). No form. (2026-12-19)
- Site is English and Arabic, with full right-to-left layout for Arabic. (2026-12-19)
- Visual direction is dark editorial. Light theme is a true inverse. (2026-12-19)
- One branch and one PR per phase. Nothing is merged without green CI. (2026-12-19)
- No external services, credentials, or spending without explicit approval. (2026-12-19)
- No avatar for now; the moon mark is the identity. (2026-12-20)
- Links: WhatsApp, Telegram, Instagram, X (and GitHub). No projects listed. (2026-12-20)
- Arabic font is the owner-supplied JiOS AE Medium; Latin fonts are chosen by us. (2026-12-20)
- Owner approves use of the supplied JiOS AE font on the public website. (2026-12-20)

## Engineering decisions

- **E1 — ESLint 9:** pinned because `eslint-plugin-jsx-a11y` does not support ESLint 10 yet. Revisit when it does.
- **E2 — Build-time config validation:** Zod validates `src/config/moon.config.ts` in `npm run validate:config`; placeholders start with `TODO:`. Invalid URLs fail the build.
- **E3 — URL allowlist:** link URLs allow only `https`, `mailto` and `tel`, blocking `javascript:` and `data:`.
- **E4 — GitHub Pages base:** Vite uses `/Moon/`, overridable with `MOON_BASE`.
- **E5 — Workflow actions:** checkout v6, setup-node v6, configure-pages v6, upload-pages-artifact v5, and deploy-pages v5. Dependabot keeps them current.
- **E6 — Fonts:** Fraunces and Hanken Grotesk are SIL OFL; JiOS AE Medium is owner-supplied and approved for public-site use. Fonts are self-hosted.
- **E7 — Preferences:** theme and language persist in `localStorage` under `moon:prefs`; the inline boot script applies them before first paint.
- **E8 — Moon phase:** computed locally from the mean synodic month, accurate to about half a day; no network or API is needed.
- **E9 — Placeholders:** text beginning with `TODO:` is never rendered.
- **E10 — Zod stays build-only:** the browser imports the typed config object; Zod is a development dependency used by the config validator and tests.
- **E11 — Browser tests:** Playwright runs in a separate workflow with a pinned version and Chromium only; E2E TypeScript is typechecked after the CI-only runner install.
- **E12 — Search:** a native dialog provides local link search with Ctrl+K / Meta+K shortcuts, English/Arabic strings, and no remote search service.

## Open items

- **WhatsApp destination:** use the existing configured username `@8mon` with the username-link path `https://wa.me/8mon`; no phone number is exposed.
- Bio (English and Arabic) is still empty; the tagline is set. The bio is optional and is not shown yet.
- Pages source must be set to "GitHub Actions" in repository settings (owner action).
- A raster social-preview image can be added later; this phase adds accurate metadata but does not point crawlers at an SVG preview that some platforms may reject.
