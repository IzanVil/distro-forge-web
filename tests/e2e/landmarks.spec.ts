import { expect, test } from '@playwright/test';

for (const path of ['', 'es/', 'docs/install/', 'es/docs/install/']) {
  test(`/${path} has one main landmark and no two navigations with the same name`, async ({ page }) => {
    await page.goto(`/distro-forge-web/${path}`);
    await expect(page.getByRole('main')).toHaveCount(1);
    const names = await page
      .getByRole('navigation')
      .evaluateAll((navs) => navs.map((nav) => nav.getAttribute('aria-label') ?? document.getElementById(nav.getAttribute('aria-labelledby') ?? '')?.textContent?.trim() ?? ''));
    expect(names.length).toBeGreaterThan(0);
    expect(names.filter((name, i) => names.indexOf(name) !== i)).toEqual([]);
  });
}

test('a docs table wider than its column takes the focus so the keyboard can scroll it', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/distro-forge-web/docs/install/');
  const table = page.locator('main table').first();
  await expect(table).toHaveAttribute('tabindex', '0');
  await table.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => table.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});

test('a docs table that fits is no stop for the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/distro-forge-web/docs/builds-and-files/');
  const table = page.locator('main table').first();
  expect(await table.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await expect(table).not.toHaveAttribute('tabindex', '0');
});

test('a docs table stops taking the focus once the window is wide enough', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/distro-forge-web/docs/install/');
  const table = page.locator('main table').first();
  await expect(table).toHaveAttribute('tabindex', '0');
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(table).not.toHaveAttribute('tabindex', '0');
});
