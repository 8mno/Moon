# Decision log

Approved decisions are recorded here so they are not asked twice.

## Approved by the owner

| #   | Decision                                                                        | Date       |
| --- | ------------------------------------------------------------------------------- | ---------- |
| 1   | Contact is direct links only (mailto, copyable handles). No form.               | 2026-12-19 |
| 2   | Site is English and Arabic, with full right-to-left layout for Arabic.          | 2026-12-19 |
| 3   | Visual direction is dark editorial. Light theme is a true inverse.              | 2026-12-19 |
| 4   | One branch and one PR per phase. Nothing is merged without green CI.            | 2026-12-19 |
| 5   | No external services, credentials, or spending without explicit approval        | 2026-12-19 |
| 6   | No avatar for now; the moon mark is the identity.                               | 2026-12-20 |
| 7   | Links: WhatsApp, Telegram, Instagram, X (and GitHub). No projects listed.       | 2026-12-20 |
| 8   | Arabic font is the owner-supplied JiOS AE Medium; Latin fonts are chosen by us. | 2026-12-20 |

## Engineering decisions made so far

| #   | Decision                                                                                                                                            | Why                                                                                             |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| E1  | ESLint is pinned to v9.                                                                                                                             | `eslint-plugin-jsx-a11y` does not support ESLint 10 yet. Revisit when it does.                  |
| E2  | Config is validated with Zod at build time (`npm run validate:config`), and placeholders start with `TODO:`.                                        | Bad URLs fail the build; unfilled fields are listed rather than silently shipped.               |
| E3  | Link URLs allow only `https`, `mailto` and `tel`.                                                                                                   | Blocks `javascript:` and `data:` links coming from config.                                      |
| E4  | Vite `base` is `/Moon/`, overridable with `MOON_BASE`.                                                                                              | The repo is served from `https://8mno.github.io/Moon/`.                                         |
| E5  | Workflow action versions: checkout v6, setup-node v6, configure-pages v6, upload-pages-artifact v5, deploy-pages v5. Dependabot keeps them current. | Versions confirmed to exist; not verified against each action's release page from this session. |

| E6 | Fonts: Fraunces (display) and Hanken Grotesk (body), both SIL OFL, self-hosted. JiOS AE Medium (Arabic) is limited to Arabic code points via `unicode-range`. | No third-party font requests; Latin text never falls into the Arabic face. |
| E7 | Preferences (theme, language) persist in `localStorage` under `moon:prefs`, versioned, with an inline boot script in `index.html` that applies them before first paint. | No flash of the wrong theme or direction. |
| E8 | The moon mark is computed from today's date (mean synodic month), accurate to about half a day. | It is decorative; no network or API needed. |
| E9 | Placeholder text (`TODO:`) is never rendered. The tagline is hidden until filled in. | Nothing unfinished reaches visitors. |

## Open items

- **Font licence:** JiOS AE Medium was supplied by the owner. Its file allows embedding (`fsType` 0), but the licence terms are not known to us. The owner should confirm web use is permitted.
- **WhatsApp handle:** the link `https://wa.me/@8mon` was used exactly as given. Every other account is `8mno`; confirm `8mon` is not a typo.
- Bio (English and Arabic) is still empty; the tagline is set. The bio is optional and not shown yet.

- The site URL `https://8mno.github.io/Moon/` is the standard Pages address for this repo. Confirm it once Pages is enabled.
- Pages source must be set to "GitHub Actions" in repository settings (owner action).
- Zod ships in the browser bundle (about 300 kB JS total). Phase 7: emit pre-validated JSON at build time and drop Zod from the client.
- Playwright and the Rust workspace arrive in the phases that need them (5-7), not before.
