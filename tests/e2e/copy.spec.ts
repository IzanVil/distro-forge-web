import { expect, test } from '@playwright/test';
import { landing } from '../../src/i18n/landing';

const t = landing.en.install;

test('the copy button says the commands were copied', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/distro-forge-web/');
  await page.locator('[data-copy="install-commands"]').click();
  await expect(page.locator('#install [aria-live="polite"]')).toHaveText(t.copied);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('git clone');
});

test('a refused clipboard says how to copy by hand and throws nothing', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => {
    navigator.clipboard.writeText = () => Promise.reject(new DOMException('denied', 'NotAllowedError'));
  });
  await page.goto('/distro-forge-web/');
  const button = page.locator('[data-copy="install-commands"]');
  await button.click();
  await expect(page.locator('#install [aria-live="polite"]')).toHaveText(t.copyFailed);
  await expect(button).toHaveText(t.copy);
  expect(errors).toEqual([]);
});
