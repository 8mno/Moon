import { expect, test } from '@playwright/test';

test('publishes the expected page title, canonical URL, and social links', async ({ page }) => {
  await page.goto('./');

  await expect(page).toHaveTitle('Moon — Personal links');
  await expect(page.getByRole('heading', { level: 1, name: 'Moon' })).toBeVisible();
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
});


test('opens the link search with Ctrl+K and filters results', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Control+k');

  const dialog = page.getByRole('dialog', { name: 'Search links' });
  await expect(dialog).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search by name, handle, or platform…' }).fill('WhatsApp');
  await expect(dialog.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
    'href',
    'https://wa.me/8mon',
  );
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});


test('opens the link search with Ctrl+K and filters results', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Control+k');

  const dialog = page.getByRole('dialog', { name: 'Search links' });
  await expect(dialog).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search by name, handle, or platform…' }).fill('WhatsApp');
  await expect(dialog.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
    'href',
    'https://wa.me/8mon',
  );
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});
