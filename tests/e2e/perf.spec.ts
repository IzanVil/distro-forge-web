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

for (const [scale, file] of [[1, 'build-720.webm'], [2, 'build-1280.webm']] as const) {
  test(`a desktop screen at ${scale}x pixel density plays ${file}`, async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: scale });
    await page.goto('/distro-forge-web/');
    const video = page.locator('#video video');
    await video.scrollIntoViewIfNeeded();
    await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.currentSrc)).toMatch(new RegExp(`/${file}$`));
    await page.close();
  });
}
