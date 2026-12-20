import { expect, test } from '@playwright/test';
import { landing } from '../../src/i18n/landing';

const docs = '/distro-forge-web/docs/install/';

test('the docs header shows the logo, the landing nav words and the main action', async ({ page }) => {
  await page.goto(docs);
  const header = page.locator('header').first();
  const t = landing.en;
  await expect(header.getByRole('link', { name: 'Distro Forge', exact: true })).toHaveAttribute('href', '/distro-forge-web/');
  for (const word of [t.nav.product, t.nav.compare, t.nav.docs, t.nav.source]) {
    await expect(header.getByRole('link', { name: word, exact: true })).toBeVisible();
  }
  await expect(header.getByRole('link', { name: t.main, exact: true })).toHaveAttribute('href', docs);
});

test('the Spanish docs header reads in Spanish', async ({ page }) => {
  await page.goto('/distro-forge-web/es/docs/install/');
  const header = page.locator('header').first();
  const t = landing.es;
  for (const word of [t.nav.product, t.nav.compare, t.nav.docs]) {
    await expect(header.getByRole('link', { name: word, exact: true })).toBeVisible();
  }
  await expect(header.getByRole('link', { name: t.main, exact: true })).toHaveAttribute('href', '/distro-forge-web/es/docs/install/');
});

test('the language picker on a docs page leads to the same page in Spanish', async ({ page }) => {
  await page.goto(docs);
  await page.locator('header starlight-lang-select select').first().selectOption({ label: 'Español' });
  await page.waitForURL('**/distro-forge-web/es/docs/install/');
});

test('the footer of a docs page holds the license line', async ({ page }) => {
  await page.goto(docs);
  await expect(page.locator('footer').getByText(landing.en.footer.copyright)).toBeVisible();
  await expect(page.locator('footer').getByRole('link', { name: landing.en.footer.license, exact: true })).toBeVisible();
});

test('on a phone the docs menu holds the landing nav words and the main action', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(docs);
  await page.locator('button[popovertarget="starlight__sidebar"]').click();
  const menu = page.locator('#starlight__sidebar');
  const t = landing.en;
  for (const word of [t.nav.product, t.nav.compare, t.nav.source]) {
    await expect(menu.getByRole('link', { name: word, exact: true })).toBeVisible();
  }
  await expect(menu.locator('a.df-action')).toHaveText(t.main);
  await expect(menu.locator('a.df-action')).toBeVisible();
});

test('the theme menu gives its options their own colours so they stay readable', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  const colours = await page.locator('[data-theme-select] select').first().evaluate((select) => {
    const option = select.querySelector('option')!;
    return [getComputedStyle(option).backgroundColor, getComputedStyle(option).color, getComputedStyle(select).color];
  });
  for (const colour of colours) expect(colour).not.toBe('rgba(0, 0, 0, 0)');
  expect(colours[0]).not.toBe(colours[1]);
});

for (const [lang, path] of [['en', ''], ['es', 'es/']] as const) {
  test(`the button that opens the Product menu on a phone is named in ${lang === 'en' ? 'English' : 'Spanish'}`, async ({ page }) => {
    await page.goto(`/distro-forge-web/${path}`);
    const t = landing[lang];
    await expect(page.locator('.nav__expand').first()).toHaveAttribute('aria-label', t.nav.expand.replace('{label}', t.nav.product));
  });
}

for (const [lang, prefix] of [['en', ''], ['es', 'es/']] as const) {
  test(`the footer of every ${lang === 'en' ? 'English' : 'Spanish'} page links to the privacy page, which loads`, async ({ page }) => {
    const target = `/distro-forge-web/${prefix}docs/privacy/`;
    for (const from of [`/distro-forge-web/${prefix}`, `/distro-forge-web/${prefix}docs/install/`]) {
      await page.goto(from);
      await expect(page.locator('footer').getByRole('link', { name: landing[lang].footer.privacy, exact: true })).toHaveAttribute('href', target);
    }
    const response = await page.goto(target);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
}
