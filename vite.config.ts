import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// GitHub Pages serves this repo from https://8mno.github.io/Moon/, so assets
// must be prefixed with /Moon/. Override with MOON_BASE for a custom domain
// (set it to "/").
const base = process.env.MOON_BASE ?? '/Moon/';

export default defineConfig({
  base,
  plugins: [react()],
  build: { target: 'es2023', sourcemap: true },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
  },
});
