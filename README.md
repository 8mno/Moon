# Moon

A personal site, built as a small product: typed content, bilingual (English and Arabic), dark editorial design.

> Status: Phase 6 — keyboard-first link search, browser smoke tests, and SEO foundations.

## Run it

```bash
npm install
npm run dev            # local dev server
npm run build          # validate config, typecheck, production build
npm test               # unit tests
npm run lint && npm run format:check
```

Requires Node 22 or newer.

Press **Ctrl+K** (or **⌘K** on macOS) to open the link search palette. It searches names, handles, platforms, and destinations in English and Arabic.

## Browser tests

The CI workflow installs the pinned Playwright test runner without adding it to the production dependency graph:

```bash
npm install --no-save --package-lock=false @playwright/test@1.66.1
npx playwright install chromium
npx tsc --noEmit -p tsconfig.e2e.json
npm run build
npx playwright test
```

## Change your information

All personal content lives in `src/config/moon.config.ts`. Text that starts with `TODO:` is a placeholder; `npm run validate:config` lists what is still unfilled and fails on invalid URLs. Zod validates this file during the build and is not bundled into the browser app.

## Deployment

Pushes to `main` build and deploy to GitHub Pages at `https://8mno.github.io/Moon/` through `.github/workflows/deploy.yml`. In repository settings, set Pages source to **GitHub Actions**.

The sitemap and crawler policy are published at `/sitemap.xml` and `/robots.txt`.

See `docs/DECISIONS.md` for approved decisions and open items.
