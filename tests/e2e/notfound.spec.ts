import { expect, test } from '@playwright/test';
import { landing } from '../../src/i18n/landing';

for (const [lang, prefix] of [['en', '/distro-forge-web/'], ['es', '/distro-forge-web/es/']] as const) {
  test(`an unknown path under ${prefix} shows the page-not-found page in ${lang}`, async ({ page }) => {
    const t = landing[lang].notFound;
    const response = await page.goto(`${prefix}no-such-page/`);
    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.h1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    const main = page.locator('main');
    await expect(main.getByRole('link', { name: t.home })).toHaveAttribute('href', prefix);
    await expect(main.getByRole('link', { name: t.docs })).toHaveAttribute('href', `${prefix}docs/install/`);
  });
}
