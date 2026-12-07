import { existsSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('with reduced motion all content shows and cards stay flat', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('[data-wait]')).toHaveCount(0);
  const card = page.locator('.card').first();
  await card.hover();
  await expect(card).toHaveCSS('transform', 'none');
});

test('sections reveal and numbers finish counting on scroll', async ({ page }) => {
  await page.goto('/');
  const contact = page.locator('#contact [data-reveal]').first();
  await expect(contact).toHaveAttribute('data-wait', '');
  await contact.scrollIntoViewIfNeeded();
  await expect(contact).toHaveCSS('opacity', '1');
  await page.locator('[data-count]').last().scrollIntoViewIfNeeded();
  await expect(page.locator('[data-count]')).toHaveText(['10.6', '1.3', '54', '1,758']);
});

test('the comparison slider works by keyboard', async ({ page }) => {
  await page.goto('/');
  const slider = page.getByRole('slider', { name: 'Compare original and upscaled image' });
  await slider.focus();
  await slider.press('End');
  await expect(page.locator('.compare')).toHaveAttribute('style', /--cut:\s*100%/);
});

test('the current section is marked in the navigation', async ({ page }) => {
  await page.goto('/');
  await page.locator('#skills').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await expect(page.locator('#nav-links a[aria-current="location"]')).toHaveText('Skills');
});

test('audio plays only on request', async ({ page }) => {
  test.skip(!existsSync('public/media/voice-sample.wav'), 'voice sample not added');
  await page.goto('/');
  const audio = page.locator('audio');
  await expect(audio).toHaveJSProperty('paused', true);
  const play = page.getByRole('button', { name: 'Play voice sample' });
  await play.focus();
  await play.press('Enter');
  await expect(audio).toHaveJSProperty('paused', false);
});

test('the profile panel types each line rather than popping it in', async ({ page }) => {
  await page.goto('/');
  // Freeze the second line halfway through: it must be partly uncovered
  const clip = await page
    .locator('.typed > span')
    .nth(1)
    .evaluate((line) => {
      const [typing] = line.getAnimations();
      const { delay, duration } = typing.effect!.getTiming();
      typing.pause();
      typing.currentTime = delay! + Number(duration) / 4;
      return getComputedStyle(line).clipPath;
    });
  const hidden = Number(clip.match(/inset\(\S+ ([\d.]+)%/)?.[1]);
  expect(hidden, clip).toBeGreaterThan(50);
  expect(hidden, clip).toBeLessThan(100);
});
