import { expect, test } from '@playwright/test';

test('the news page lists every published release, newest first', async ({ page }) => {
  await page.goto('/distro-forge-web/news/');
  const links = page.locator('main a[href*="/news/v"]');
  await expect(links).toHaveText([/0\.2\.3/, /0\.2\.2/, /0\.1\.0/]);
});

test('a release page in English shows only the English notes', async ({ page }) => {
  await page.goto('/distro-forge-web/news/v0.2.3/');
  await expect(page.locator('main')).toContainText('stops with a clear message');
  await expect(page.locator('main')).not.toContainText('se para con un mensaje claro');
});

test('a release page in Spanish shows the Spanish notes', async ({ page }) => {
  await page.goto('/distro-forge-web/es/news/v0.2.3/');
  await expect(page.locator('main')).toContainText('se para con un mensaje claro');
  await expect(page.locator('main')).not.toContainText('stops with a clear message');
});

test('a release without a Spanish part shows its English notes marked as English', async ({ page }) => {
  await page.goto('/distro-forge-web/es/news/v0.2.2/');
  await expect(page.locator('main [lang="en"]')).toContainText('compressed with zstd');
});

test('a draft never gets a page', async ({ page }) => {
  const response = await page.goto('/distro-forge-web/news/v0.2.4/');
  expect(response?.status()).toBe(404);
});

test('on a news page the header marks News as the current section', async ({ page }) => {
  await page.goto('/distro-forge-web/news/v0.2.3/');
  const nav = page.locator('header nav');
  await expect(nav.getByRole('link', { name: 'News', exact: true })).toHaveAttribute('aria-current', 'true');
  await expect(nav.getByRole('link', { name: 'Docs', exact: true })).not.toHaveAttribute('aria-current', 'true');
});

test('on a phone the news pages keep the menu with the nav words', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/distro-forge-web/news/');
  await page.locator('button[popovertarget="starlight__sidebar"]').click();
  await expect(page.locator('#starlight__sidebar').getByRole('link', { name: 'Docs', exact: true })).toBeVisible();
});
