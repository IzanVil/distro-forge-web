import { expect, test } from '@playwright/test';

const image = 'https://izanvil.github.io/distro-forge-web/share.jpg';
const pages = ['', 'es/', 'docs/install/', 'es/docs/blueprint/', 'news/', 'es/news/v0.2.3/', 'recipes/', 'es/recipes/'];

test('every kind of page carries the share image and a large card', async ({ page }) => {
  for (const path of pages) {
    await page.goto(`/distro-forge-web/${path}`);
    await expect(page.locator('meta[property="og:image"]'), path).toHaveAttribute('content', image);
    await expect(page.locator('meta[name="twitter:card"]'), path).toHaveAttribute('content', 'summary_large_image');
  }
});

test('the share image is a 1200x630 JPEG', async ({ page, request }) => {
  const response = await request.get('/distro-forge-web/share.jpg');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('image/jpeg');
  await page.goto('/distro-forge-web/');
  const size = await page.evaluate(async () => {
    const img = new Image();
    img.src = `${location.origin}/distro-forge-web/share.jpg`;
    await img.decode();
    return [img.naturalWidth, img.naturalHeight];
  });
  expect(size).toEqual([1200, 630]);
});
