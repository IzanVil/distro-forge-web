import { expect, test } from '@playwright/test';

for (const path of ['', 'es/', 'docs/install/', 'es/docs/install/']) {
  test(`commands and the brand name stay out of page translation on /${path}`, async ({ page }) => {
    await page.goto(`/distro-forge-web/${path}`);
    const loose = await page.locator('pre, .nav__name, .df-header__logo, .nav__logo, .df-footer__logo, .ui-win__rows').evaluateAll((items) =>
      items.filter((item) => item.closest('[translate="no"]') === null).map((item) => item.outerHTML.slice(0, 80)),
    );
    expect(loose).toEqual([]);
    expect(await page.locator('pre').count()).toBeGreaterThan(0);
  });
}
