import { expect, test } from '@playwright/test';

const filterOf = (locator: import('@playwright/test').Locator) => locator.evaluate((el) => getComputedStyle(el).filter);

test('the black GitHub logo turns white on the dark theme', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto('/distro-forge-web/');
  expect(await filterOf(page.locator('.faq__link img'))).toBe('invert(1)');
  await context.close();
});

test('the black GNOME logo follows its tab when the tab is selected', async ({ browser }) => {
  for (const [scheme, selected, idle] of [['light', 'invert(1)', 'none'], ['dark', 'none', 'invert(1)']] as const) {
    const context = await browser.newContext({ colorScheme: scheme });
    const page = await context.newPage();
    await page.goto('/distro-forge-web/');
    const tab = page.locator('#desktops').getByRole('tab', { name: 'GNOME' });
    expect(await filterOf(tab.locator('img'))).toBe(idle);
    await tab.click();
    await expect(tab).toHaveAttribute('aria-selected', 'true');
    expect(await filterOf(tab.locator('img'))).toBe(selected);
    await context.close();
  }
});
