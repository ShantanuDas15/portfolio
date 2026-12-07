import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('search and social metadata are complete', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Shantanu Das — Backend Developer (FastAPI, PyTorch)');
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  expect(description!.length).toBeLessThanOrEqual(160);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://shantanudas.dev/og-image.png',
  );
  const person = JSON.parse(await page.locator('script[type="application/ld+json"]').innerHTML());
  expect(person['@type']).toBe('Person');
  expect(person.sameAs).toHaveLength(2);
  for (const path of ['/og-image.png', '/favicon.svg', '/favicon.ico', '/robots.txt']) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test('the page works under its Content-Security-Policy', async ({ page }) => {
  // The preview server ignores _headers, so attach the built policy here
  const policy = readFileSync('dist/_headers', 'utf8').match(/Content-Security-Policy: (.+)/)![1];
  await page.route('**/', async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      headers: { ...response.headers(), 'content-security-policy': policy },
    });
  });
  const blocked: string[] = [];
  page.on('console', (message) => {
    if (message.text().includes('Content Security Policy')) blocked.push(message.text());
  });
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/js/); // the inline script ran
  await page.getByRole('slider').press('End');
  expect(blocked).toEqual([]);
});
