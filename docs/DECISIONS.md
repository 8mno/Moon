# Decision log

Approved decisions are recorded here so they are not asked twice.

## Approved by the owner

| #   | Decision                                                                 | Date       |
| --- | ------------------------------------------------------------------------ | ---------- |
| 1   | Contact is direct links only (mailto, copyable handles). No form.        | 2026-12-19 |
| 2   | Site is English and Arabic, with full right-to-left layout for Arabic.   | 2026-12-19 |
| 3   | Visual direction is dark editorial. Light theme is a true inverse.       | 2026-12-19 |
| 4   | One branch and one PR per phase. Nothing is merged without green CI.     | 2026-12-19 |
| 5   | No external services, credentials, or spending without explicit approval | 2026-12-19 |

## Engineering decisions made so far

| #   | Decision                                                                                                                                            | Why                                                                                             |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| E1  | ESLint is pinned to v9.                                                                                                                             | `eslint-plugin-jsx-a11y` does not support ESLint 10 yet. Revisit when it does.                  |
| E2  | Config is validated with Zod at build time (`npm run validate:config`), and placeholders start with `TODO:`.                                        | Bad URLs fail the build; unfilled fields are listed rather than silently shipped.               |
| E3  | Link URLs allow only `https`, `mailto` and `tel`.                                                                                                   | Blocks `javascript:` and `data:` links coming from config.                                      |
| E4  | Vite `base` is `/Moon/`, overridable with `MOON_BASE`.                                                                                              | The repo is served from `https://8mno.github.io/Moon/`.                                         |
| E5  | Workflow action versions: checkout v6, setup-node v6, configure-pages v6, upload-pages-artifact v5, deploy-pages v5. Dependabot keeps them current. | Versions confirmed to exist; not verified against each action's release page from this session. |

## Open items

- The site URL `https://8mno.github.io/Moon/` is the standard Pages address for this repo. Confirm it once Pages is enabled.
- Pages source must be set to "GitHub Actions" in repository settings (owner action).
- Zod ships in the browser bundle (about 300 kB JS total). Phase 7: emit pre-validated JSON at build time and drop Zod from the client.
- Playwright and the Rust workspace arrive in the phases that need them (5-7), not before.
