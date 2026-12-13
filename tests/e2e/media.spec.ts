import { expect, test } from '@playwright/test';
import { landing } from '../../src/i18n/landing';

const t = landing.en;

test('each desktop tab shows a real screenshot of that desktop', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  const section = page.locator('#desktops');
  for (const [i, item] of t.desktops.items.entries()) {
    await section.getByRole('tab', { name: item.name }).click();
    const shot = section.locator(`img#desktop-shot-${i}`);
    await expect(shot).toBeVisible();
    await expect(shot).toHaveAttribute('alt', item.alt);
    await expect.poll(() => shot.evaluate((img: HTMLImageElement) => (img.complete ? img.naturalWidth : 0))).toBeGreaterThan(600);
  }
});

test('the build video offers both sizes in WebM and MP4, muted, with a poster', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  const video = page.locator('#video video');
  await expect(video).toHaveAttribute('aria-label', t.video.label);
  expect(await video.evaluate((v: HTMLVideoElement) => v.muted && v.playsInline && v.poster.endsWith('.webp'))).toBe(true);
  const sources = await video.locator('source').evaluateAll((list) => list.map((s) => s.getAttribute('src')!.split('/').pop()));
  expect(sources.sort()).toEqual(['build-1280.mp4', 'build-1280.webm', 'build-720.mp4', 'build-720.webm']);
  for (const src of sources) expect((await page.request.get(`/distro-forge-web/media/video/${src}`)).status()).toBe(200);
});

test('the build video plays once seen, and its button pauses and plays it', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  await page.locator('#video').scrollIntoViewIfNeeded();
  const video = page.locator('#video video');
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused)).toBe(true);
  const button = page.locator('#video').getByRole('button', { name: t.video.pause });
  await button.click();
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await expect(page.locator('#video').getByRole('button', { name: t.video.play })).toBeVisible();
});

test('under reduced motion the build video waits, with its controls', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/distro-forge-web/');
  await page.locator('#video').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const video = page.locator('#video video');
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused && v.controls)).toBe(true);
  await context.close();
});

test('the product menu holds a picture card that leads to the build video', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  const card = page.locator('.nav__menu a.menu-card');
  await expect(card).toHaveAttribute('href', '/distro-forge-web/#video');
  await expect(card.locator('img')).toHaveAttribute('alt', t.nav.card.alt);
  await expect(card).toContainText(t.nav.card.title);
  await expect(card).toContainText(t.nav.card.line);
});

test('each desktop tab carries the real logo of its desktop', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  const logos = ['kde.svg', 'gnome-icon.svg', 'xfce.svg'];
  for (const [i, item] of t.desktops.items.entries()) {
    const logo = page.locator('#desktops').getByRole('tab', { name: item.name }).locator('img');
    await expect(logo).toHaveAttribute('src', new RegExp(`/assets/icons/${logos[i]}$`));
    await expect(logo).toHaveAttribute('alt', '');
    await logo.scrollIntoViewIfNeeded();
    await expect.poll(() => logo.evaluate((img: HTMLImageElement) => (img.complete ? img.naturalWidth : 0))).toBeGreaterThan(0);
  }
});
