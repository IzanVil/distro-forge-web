import { expect, test } from '@playwright/test';
import { landing } from '../../src/i18n/landing';
import { COLUMNS } from '../../src/data/compare';

test.describe('with JavaScript off', () => {
  test.use({ javaScriptEnabled: false });

  test('every pipeline step can be read', async ({ page }) => {
    await page.goto('/distro-forge-web/');
    for (const step of landing.en.how.steps) await expect(page.locator('#how').getByText(step.label, { exact: true })).toBeVisible();
  });

  test('every desktop description can be read', async ({ page }) => {
    await page.goto('/distro-forge-web/es/');
    for (const item of landing.es.desktops.items) await expect(page.locator('#desktops').getByText(item.body, { exact: true })).toBeVisible();
  });
});

test('on a phone the comparison keeps its column headers for screen readers', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/distro-forge-web/');
  await expect(page.locator('#compare').getByRole('columnheader')).toHaveCount(COLUMNS.length + 1);
});

test('the open phone menu keeps the page behind it out of reach', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/distro-forge-web/');
  const toggle = page.locator('.nav__toggle');
  await toggle.click();
  await expect(page.locator('body > main')).toHaveAttribute('inert', '');
  await toggle.click();
  await expect(page.locator('body > main')).not.toHaveAttribute('inert');
});
