import { expect, test } from '@playwright/test';

const github = 'https://github.com/ShantanuDas15';
const linkedin = 'https://www.linkedin.com/in/shantanu-das-swe/';

test('role and profile links are visible without scrolling', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Backend Developer', { exact: true }).first()).toBeInViewport();
  await expect(page.locator(`a[href="${github}"]`).first()).toBeInViewport();
  await expect(page.locator(`a[href="${linkedin}"]`).first()).toBeInViewport();
});

test('projects, profiles and demos are linked', async ({ page }) => {
  await page.goto('/');
  for (const href of [
    github,
    linkedin,
    'https://voice.shantanudas.dev',
    'https://app.shantanudas.dev',
    `${github}/Clone-Voice`,
    `${github}/NeuralLens`,
  ]) {
    await expect(page.locator(`a[href="${href}"]`).first()).toBeAttached();
  }
});

test('resume buttons download from Drive', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('a[data-umami-event="resume-download"]');
  await expect(links).toHaveCount(2);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute(
      'href',
      /^https:\/\/drive\.google\.com\/uc\?export=download&id=/,
    );
  }
});

test('all sections show without scripts', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL!);
  for (const id of ['projects', 'about', 'skills', 'experience', 'contact']) {
    await expect(page.locator(`#${id} h2`)).toBeVisible();
  }
  await context.close();
});

test('no sideways scroll at any target width', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(extra, `at ${width}px`).toBeLessThanOrEqual(0);
  }
});

test('no phone number is published', async ({ page }) => {
  await page.goto('/');
  expect(await page.content()).not.toMatch(/\+91|(?<![\d.])\d{10}(?![\d.])/);
});

test('no form is shown until it can deliver messages', async ({ page }) => {
  test.skip(!!process.env.PUBLIC_FORMSPREE_ID, 'form is connected');
  await page.goto('/');
  await expect(page.locator('form')).toHaveCount(0);
  await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
});

test('copy button reports the result', async ({ page, context, browserName }) => {
  // Only Chromium lets a test grant clipboard access; elsewhere either outcome is valid
  const chromium = browserName === 'chromium';
  if (chromium) await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByRole('button', { name: 'Copy' }).click();
  await expect(page.getByRole('status')).toHaveText(
    chromium ? 'Email address copied.' : /copied|blocked/,
  );
});
