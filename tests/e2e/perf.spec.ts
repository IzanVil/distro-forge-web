import { expect, test } from '@playwright/test';

test('every image below the first screen is written to load lazily', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      for (const image of document.images) image.dataset.written = image.getAttribute('loading') ?? '';
    });
  });
  for (const path of ['', 'es/', '404.html']) {
    await page.goto(`/distro-forge-web/${path}`);
    const eager = await page.locator('img').evaluateAll((images) =>
      images
        .filter((image) => image.getBoundingClientRect().top > innerHeight && (image as HTMLImageElement).dataset.written !== 'lazy')
        .map((image) => image.getAttribute('src')),
    );
    expect(eager, path).toEqual([]);
  }
});
