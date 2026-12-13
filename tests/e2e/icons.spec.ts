import { expect, test } from '@playwright/test';

const filterOf = (locator: import('@playwright/test').Locator) => locator.evaluate((el) => getComputedStyle(el).filter);

test('the black GitHub logo turns white on the dark theme', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto('/distro-forge-web/');
  expect(await filterOf(page.locator('.faq__link img'))).toBe('invert(1)');
  await context.close();
});
