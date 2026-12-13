import { expect, test } from '@playwright/test';

for (const [path, day] of [['', '5 December 2026'], ['es/', '5 de diciembre de 2026']]) {
  test(`the measurement date reads as ${day}`, async ({ page }) => {
    await page.goto(`/distro-forge-web/${path}`);
    for (const note of ['#fn1', '#footnote']) {
      await expect(page.locator(note)).toContainText(day);
      await expect(page.locator(note)).not.toContainText('2026-12-05');
    }
  });
}
