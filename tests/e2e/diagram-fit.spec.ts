import { expect, test } from '@playwright/test';

const SCREENS = [
  { name: 'a small phone', width: 360, height: 640 },
  { name: 'a phone', width: 390, height: 844 },
  { name: 'a phone on its side', width: 844, height: 390 },
  { name: 'a narrow window', width: 1023, height: 800 },
];

for (const { name, width, height } of SCREENS) {
  test(`every step of the build diagram is in sight on ${name}`, async ({ browser }) => {
    const page = await browser.newPage({ reducedMotion: 'reduce', viewport: { width, height } });
    for (const home of ['/distro-forge-web/', '/distro-forge-web/es/']) {
      await page.goto(home);
      await page.locator('#how').scrollIntoViewIfNeeded();
      const steps = page.locator('#how .dg-cap__l');
      await expect(steps).toHaveCount(6);
      for (const step of await steps.all()) {
        await step.scrollIntoViewIfNeeded();
        await expect.soft(step, `${home} ${await step.textContent()}`).toBeInViewport({ ratio: 0.95, timeout: 1000 });
      }
    }
    await page.close();
  });
}
