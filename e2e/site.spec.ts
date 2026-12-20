import { expect, test } from '@playwright/test';

test('publishes the expected page title, canonical URL, and social links', async ({ page }) => {
  await page.goto('./');

  await expect(page).toHaveTitle('Moon — Personal links');
  await expect(page.getByRole('heading', { level: 1, name: 'Moon.' })).toBeVisible();
  await expect(
    page.getByRole('heading', { level: 2, name: 'Find me around the web' }),
  ).toBeVisible();
  await expect(page.locator('.phase-card')).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://8mno.github.io/Moon/',
  );
  await expect(page.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
    'href',
    'https://github.com/8mno',
  );
  await expect(page.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
    'href',
    'https://wa.me/8mon',
  );
  await expect(page.getByRole('link', { name: /Telegram/ })).toHaveAttribute(
    'href',
    'https://t.me/mo8_n',
  );
});

test('switches between English LTR and Arabic RTL', async ({ page }) => {
  await page.goto('./');

  await page.getByRole('button', { name: 'Switch to Arabic' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(
    page.getByRole('heading', { level: 2, name: 'تجدني هنا على الإنترنت' }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'التبديل إلى الإنجليزية' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
});

test('does not overflow a narrow mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('./');

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));

  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
  await expect(page.locator('.link-group')).toHaveCount(3);
  await expect(page.locator('.phase-card')).toBeVisible();
});

test('opens the link search with Ctrl+K and filters results', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Control+k');

  const dialog = page.getByRole('dialog', { name: 'Search links' });
  await expect(dialog).toBeVisible();
  await page
    .getByRole('searchbox', { name: 'Search by name, handle, or platform…' })
    .fill('WhatsApp');
  await expect(dialog.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
    'href',
    'https://wa.me/8mon',
  );
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});

const viewports = [
  { name: '360px mobile', width: 360, height: 800 },
  { name: '390px mobile', width: 390, height: 844 },
  { name: 'tablet', width: 820, height: 1180 },
  { name: 'desktop', width: 1440, height: 900 },
];

for (const locale of ['en', 'ar'] as const) {
  for (const viewport of viewports) {
    test(`lays out without overflow, with a lit moon: ${locale} at ${viewport.name}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.addInitScript((value) => {
        localStorage.setItem('moon:prefs', JSON.stringify({ v: 1, theme: 'dark', locale: value }));
      }, locale);
      await page.goto('./');
      await expect(page.locator('html')).toHaveAttribute('lang', locale);

      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);

      // The moon must never fall back to an unstyled black disc.
      const lit = page.locator('.moon-mark__lit');
      await expect(lit).toHaveAttribute('fill', /^url\(#/);
      const dark = await page
        .locator('.moon-mark__dark')
        .evaluate((node) => getComputedStyle(node).fill);
      expect(dark).not.toBe('rgb(0, 0, 0)');

      // The phase card text must stay readable instead of wrapping word by word.
      const card = await page.locator('.phase-card__bottom').boundingBox();
      expect(card?.width ?? 0).toBeGreaterThan(200);
    });
  }
}

test('shows the configured tagline in the active language', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByText('Say hello. I’m always up for a conversation.')).toBeVisible();
  await page.getByRole('button', { name: 'Switch to Arabic' }).click();
  await expect(page.getByText('تواصل معي، يسعدني الحديث معك.')).toBeVisible();
});

test('switches theme and keeps the moon visible in both themes', async ({ page }) => {
  await page.goto('./');
  const toggle = page.locator('.controls button').last();
  for (let i = 0; i < 3; i += 1) {
    await toggle.click();
    await expect(page.locator('.moon-mark__lit')).toBeVisible();
  }
});

test('stops looping animations when reduced motion is requested', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('./');
  const names = await page.evaluate(() =>
    [
      '.phase-card--orbital .moon-mark',
      '.phase-card--orbital .phase-card__orbit--inner',
      '.hero--cinematic .hero__copy',
      '.link-group',
    ].map((selector) => {
      const node = document.querySelector(selector);
      return node ? getComputedStyle(node).animationName : 'missing';
    }),
  );
  expect(names).toEqual(['none', 'none', 'none', 'none']);
  await context.close();
});

test('copies a link to the clipboard and announces it', async ({ browser }) => {
  const context = await browser.newContext();
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  await page.goto('./');
  const item = page.locator('.link-card__item', { hasText: 'WhatsApp' });
  await item.locator('.link-card__copy').click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('https://wa.me/8mon');
  await expect(item.locator('[aria-live="polite"]')).not.toBeEmpty();
  await context.close();
});

test('skips expensive blur filters on small screens', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const filters = await page.evaluate(() =>
    ['.link-group', '.hero__handle', '.phase-card__bottom'].map(
      (selector) => getComputedStyle(document.querySelector(selector) as Element).backdropFilter,
    ),
  );
  expect(filters).toEqual(['none', 'none', 'none']);
});

test('animates the search dialog open and keeps focus in the search field', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog', { name: 'Search links' });
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((node) => getComputedStyle(node).animationName)).toBe('dialog-in');
  await expect(page.getByRole('searchbox')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});

test('link cards remain hoverable after their entrance animation', async ({ page }) => {
  await page.goto('./');
  const group = page.locator('.link-group').first();
  await group.evaluate((node) =>
    Promise.all(node.getAnimations().map((animation) => animation.finished)),
  );
  await group.hover();
  await expect
    .poll(() => group.evaluate((node) => getComputedStyle(node).transform))
    .not.toBe('none');
});
