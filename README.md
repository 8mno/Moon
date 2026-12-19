# Moon

A personal site, built as a small product: typed content, bilingual (English and Arabic), dark editorial design.

> Status: Phase 3 (visual identity). Bilingual shell with live moon mark, theme and language switches.

## Run it

```bash
npm install
npm run dev            # local dev server
npm run build          # validate config, typecheck, production build
npm test               # unit tests
npm run lint && npm run format:check
```

Requires Node 22 or newer.

## Change your information

All personal content lives in `src/config/moon.config.ts`. Text that starts with `TODO:` is a placeholder; `npm run validate:config` lists what is still unfilled and fails on invalid URLs.

## Deployment

Pushes to `main` build and deploy to GitHub Pages at `https://8mno.github.io/Moon/` through `.github/workflows/deploy.yml`. In repository settings, set Pages source to **GitHub Actions**.

See `docs/DECISIONS.md` for approved decisions and open items.
