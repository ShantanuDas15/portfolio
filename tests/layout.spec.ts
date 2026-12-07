import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('theme choice survives a reload', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await page.reload({ waitUntil: 'commit' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('light theme has no serious accessibility violations', async ({ page }) => {
  // Measure the settled page, not text that is still fading in
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => localStorage.setItem('theme', 'light'));
  await page.goto('/');
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''))).toEqual([]);
});

test('mobile menu works by keyboard and closes with Escape', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'menu button exists on narrow screens only');
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu' });
  const about = page.getByRole('navigation').getByRole('link', { name: 'About' });
  await expect(about).toBeHidden();
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(about).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(about).toBeHidden();
  await expect(menu).toBeFocused();
});

test('nav links scroll without changing the address', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click();
  await expect(page.locator('#contact')).toBeInViewport();
  await expect(page.locator('#contact')).toBeFocused();
  expect(new URL(page.url()).hash).toBe('');
});

test('a reload starts at the top', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' }));
  await page.reload();
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test('unknown addresses show the 404 page with a way back', async ({ page }) => {
  const response = await page.goto('/does-not-exist');
  expect(response?.status()).toBe(404);
  await page.getByRole('link', { name: 'Back to the portfolio' }).click();
  await expect(page).toHaveURL('/');
});

test('narrowest screens do not scroll sideways, and links work without scripts', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 700 },
  });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Contact' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await context.close();
});
