import { expect, test, type Page } from '@playwright/test';

const DARK_BG = 'rgb(22, 27, 34)';
const LIGHT_BG = 'rgb(231, 234, 238)';

async function bg(page: Page): Promise<string> {
  return page.evaluate(() => getComputedStyle(document.body).backgroundColor);
}

async function chooseTheme(page: Page, choice: 'light' | 'dark' | 'auto'): Promise<void> {
  await page.locator('starlight-theme-select select, [data-theme-select] select').first().selectOption(choice);
}

test('dark system preference gives the dark ground', async ({ browser }) => {
  const page = await browser.newPage({ colorScheme: 'dark' });
  await page.goto('/distro-forge-web/');
  expect(await bg(page)).toBe(DARK_BG);
});

test('light system preference gives the light ground in the docs', async ({ browser }) => {
  const page = await browser.newPage({ colorScheme: 'light' });
  await page.goto('/distro-forge-web/docs/install/');
  expect(await bg(page)).toBe(LIGHT_BG);
});

test('a theme chosen on the landing page holds in the docs', async ({ browser }) => {
  const page = await browser.newPage({ colorScheme: 'light' });
  await page.goto('/distro-forge-web/');
  await chooseTheme(page, 'dark');
  expect(await bg(page)).toBe(DARK_BG);
  await page.goto('/distro-forge-web/docs/install/');
  expect(await bg(page)).toBe(DARK_BG);
});

test('a theme chosen in the docs holds on the landing page', async ({ browser }) => {
  const page = await browser.newPage({ colorScheme: 'dark' });
  await page.goto('/distro-forge-web/es/docs/install/');
  await chooseTheme(page, 'light');
  await page.goto('/distro-forge-web/es/');
  expect(await bg(page)).toBe(LIGHT_BG);
});

test('fonts load from the site itself', async ({ page }) => {
  const hosts = new Set<string>();
  const fonts: string[] = [];
  page.on('request', (r) => {
    hosts.add(new URL(r.url()).host);
    if (r.resourceType() === 'font') fonts.push(r.url());
  });
  await page.goto('/distro-forge-web/');
  await page.evaluate(() => document.fonts.ready);
  await page.goto('/distro-forge-web/docs/install/');
  await page.evaluate(() => document.fonts.ready);
  expect([...hosts]).toEqual(['localhost:4321']);
  expect(fonts.some((u) => /archivo/i.test(u))).toBe(true);
  expect(fonts.some((u) => /martian-mono/i.test(u))).toBe(true);
});

test('a chosen theme gives the browser bar its colour, after a reload too', async ({ browser }) => {
  const page = await browser.newPage({ colorScheme: 'light' });
  await page.goto('/distro-forge-web/');
  await page.locator('[data-theme-select] select').first().selectOption('dark');
  const bar = () => page.locator('meta[name="theme-color"]').evaluateAll((metas) => metas.map((meta) => meta.getAttribute('content')));
  expect(await bar()).toEqual(['#161b22', '#161b22']);
  await page.reload();
  expect(await bar()).toEqual(['#161b22', '#161b22']);
  await page.locator('[data-theme-select] select').first().selectOption('auto');
  expect(await bar()).toEqual(['#e7eaee', '#161b22']);
  await page.close();
});
