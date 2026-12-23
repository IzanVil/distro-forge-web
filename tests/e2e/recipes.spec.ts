import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { landing } from '../../src/i18n/landing';

const fixture = (file: string): string => readFileSync(`tests/fixtures/recipes/${file}`, 'utf8');
const catalog = JSON.parse(fixture('catalog.json')) as { id: string; title: { en: string; es: string } }[];

const cases = [
  { lang: 'en', path: 'recipes/', dates: ['30 November 2026', '23 December 2026'], size: '3.7\u00a0GB' },
  { lang: 'es', path: 'es/recipes/', dates: ['30 de noviembre de 2026', '23 de diciembre de 2026'], size: '3,7\u00a0GB' },
] as const;

for (const { lang, path, dates, size } of cases) {
  const t = landing[lang].recipes;

  test.describe(`the ${lang} gallery`, () => {
    test('shows every recipe with its packages and the version and date of its boot test', async ({ page }) => {
      await page.goto(`/distro-forge-web/${path}`);
      for (const { id, title } of catalog) {
        const recipe = page.locator(`article#${id}`);
        const design = JSON.parse(fixture(`${id}.json`));
        await expect(recipe.getByRole('heading', { name: title[lang], exact: true })).toBeVisible();
        const names = [...design.packages.add, ...design.packages.remove];
        await expect(recipe.locator('dd[translate="no"] code')).toHaveText(names);
        const old = id === 'light-laptop';
        const line = t.tested.replace('{version}', old ? '0.2.9' : '0.3.0').replace('{date}', dates[old ? 0 : 1]);
        await expect(recipe.getByText(line, { exact: true })).toBeVisible();
      }
      await expect(page.locator('article#developer')).toContainText(size);
    });

    test('downloads the recipe file as it is', async ({ page }) => {
      await page.goto(`/distro-forge-web/${path}`);
      const downloading = page.waitForEvent('download');
      await page.locator('article#console').getByRole('link', { name: t.download }).click();
      const download = await downloading;
      expect(download.suggestedFilename()).toBe('distro-forge-console.json');
      expect(readFileSync(await download.path(), 'utf8')).toBe(fixture('console.json'));
    });

    test('says that scripts run as root, and shows them whole, only where there are some', async ({ page }) => {
      await page.goto(`/distro-forge-web/${path}`);
      await expect(page.getByText(t.scripts, { exact: true })).toHaveCount(1);
      const developer = page.locator('article#developer');
      await expect(developer.getByText(t.scripts, { exact: true })).toBeVisible();
      expect(await developer.locator('summary').evaluate((el) => getComputedStyle(el, '::before').content)).not.toBe('none');
      await developer.locator('summary').click();
      const script = JSON.parse(fixture('developer.json')).firstBoot.scripts[0].content.trim();
      await expect(developer.locator('pre')).toBeVisible();
      expect((await developer.locator('pre').innerText()).trim()).toBe(script);
    });

    test('asks nobody else for anything', async ({ page }) => {
      const hosts = new Set<string>();
      page.on('request', (request) => hosts.add(new URL(request.url()).hostname));
      await page.goto(`/distro-forge-web/${path}`, { waitUntil: 'networkidle' });
      expect([...hosts]).toEqual(['localhost']);
    });

    test('is the current section of the header', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(`/distro-forge-web/${path}`);
      const nav = page.locator('header nav').first();
      await expect(nav.getByRole('link', { name: landing[lang].nav.recipes, exact: true })).toHaveAttribute('aria-current', 'true');
    });

    test('never scrolls sideways on a phone', async ({ page }) => {
      for (const width of [320, 390]) {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(`/distro-forge-web/${path}`);
        await page.locator('article#developer summary').click();
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), String(width)).toBeLessThanOrEqual(0);
      }
    });

    test('its word in the header fits next to the others', async ({ page }) => {
      for (const [where, width] of [[path, 1152], [path, 1280], [lang === 'en' ? '' : 'es/', 1024], [lang === 'en' ? '' : 'es/', 1280]] as const) {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(`/distro-forge-web/${where}`);
        const header = page.locator('header').first();
        await expect(header.getByRole('link', { name: landing[lang].nav.recipes, exact: true })).toBeVisible();
        const clashes = await header.evaluate((el) => {
          const boxes = [...el.querySelectorAll<HTMLElement>('a, button, select')]
            .filter((item) => item.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && item.closest('.nav__menu') === null)
            .map((item) => ({ name: item.textContent?.trim() || item.getAttribute('aria-label') || item.tagName, box: item.getBoundingClientRect() }))
            .filter(({ box }) => box.width > 1 && box.height > 1 && box.top >= 0);
          const out = boxes.filter(({ box }) => box.right > innerWidth).map(({ name }) => `${name} is cut`);
          for (const button of el.querySelectorAll<HTMLElement>('button[data-open-modal]'))
            if (button.scrollWidth > button.clientWidth) out.push(`the search spills ${button.scrollWidth - button.clientWidth}px`);
          boxes.forEach((a, i) =>
            boxes.slice(i + 1).forEach((b) => {
              const x = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left);
              const y = Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top);
              if (x > 1 && y > 1) out.push(`${a.name} over ${b.name}`);
            }),
          );
          return out;
        });
        expect(clashes, `/${where} at ${width}`).toEqual([]);
      }
    });
  });
}
