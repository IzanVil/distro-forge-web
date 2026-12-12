import { expect, test, type Page } from '@playwright/test';
import { landing } from '../../src/i18n/landing';

const sectionHeadings = (lang: 'en' | 'es') => {
  const c = landing[lang];
  return [c.hero.h1, c.wizard.h2, c.checks.h2, c.how.h2, c.video.h2, c.times.h2, c.desktops.h2, c.compare.h2, c.install.h2, c.faq.h2, c.close.h2];
};

const walkThrough = (page: Page) =>
  page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 300) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
    window.scrollTo(0, 0);
    await new Promise((resolve) => setTimeout(resolve, 600));
  });

const hiddenTextNodes = (page: Page) =>
  page.evaluate(() => {
    const out: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent?.trim();
      const el = node.parentElement;
      if (!text || !el) continue;
      if (el.closest('script, style, template, noscript, .nav__menu, .skip-link, .sr-only, [hidden]')) continue;
      if (el.getClientRects().length === 0) continue;
      for (let a: Element | null = el; a; a = a.parentElement) {
        const cs = getComputedStyle(a);
        if (cs.visibility === 'hidden' || Number(cs.opacity) < 0.05) {
          out.push(text.slice(0, 60));
          break;
        }
      }
    }
    return out;
  });

test('the main action reads the same in nav, hero and close, and nowhere else', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  await expect(page.getByRole('link', { name: 'Install Distro Forge' })).toHaveCount(3);
  await page.goto('/distro-forge-web/es/');
  await expect(page.getByRole('link', { name: 'Instalar Distro Forge' })).toHaveCount(3);
});

test('the main action leads to the install guide', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  for (const href of await page.getByRole('link', { name: 'Install Distro Forge' }).evaluateAll((links) => links.map((a) => a.getAttribute('href'))))
    expect(href).toBe('/distro-forge-web/docs/install/');
});

test('with JavaScript off every section heading and the first wizard step are visible', async ({ browser }) => {
  for (const [path, lang] of [['/distro-forge-web/', 'en'], ['/distro-forge-web/es/', 'es']] as const) {
    const page = await browser.newPage({ javaScriptEnabled: false });
    await page.goto(path);
    for (const h of sectionHeadings(lang)) await expect(page.getByRole('heading', { name: h, exact: true })).toBeVisible();
    await expect(page.locator('df-wizard[mode="interactive"] .step-title')).toBeVisible();
    await page.close();
  }
});

test('under reduced motion nothing stays hidden', async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.goto('/distro-forge-web/');
  const c = landing.en;
  expect(await page.evaluate(() => [...document.querySelectorAll('h2')].map((h) => h.textContent?.trim()))).toEqual([
    c.wizard.h2, c.checks.h2, c.how.h2, c.video.h2, c.desktops.h2, c.compare.h2, c.install.h2, c.faq.h2, c.close.h2,
  ]);
  await walkThrough(page);
  expect(await hiddenTextNodes(page)).toEqual([]);
});

test('the page holds one h1 and the headings go down one level at a time', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  const levels = await page.evaluate(() =>
    [...document.querySelectorAll('h1, h2, h3, h4')].filter((h) => !h.closest('[aria-hidden="true"]')).map((h) => Number(h.tagName[1])),
  );
  expect(levels.filter((l) => l === 1)).toHaveLength(1);
  expect(levels.length).toBeGreaterThan(10);
  for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
});

test('the page tone follows a theme chosen on the page', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/distro-forge-web/');
  await expect(page.locator('html')).toHaveAttribute('data-tone', 'dark');
  await page.locator('[data-theme-select] select').first().selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-tone', 'light');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(231, 234, 238)');
});

test('a desktop tab shows that desktop and hides the others', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  const section = page.locator('#desktops');
  const [kde, gnome] = landing.en.desktops.items;
  await expect(section.getByText(kde!.body)).toBeVisible();
  await section.getByRole('tab', { name: 'GNOME' }).click();
  await expect(section.getByRole('tab', { name: 'GNOME' })).toHaveAttribute('aria-selected', 'true');
  await expect(section.getByText(gnome!.body)).toBeVisible();
  await expect(section.getByText(kde!.body)).toBeHidden();
  await expect(section.locator('#desktop-shot-1')).toBeVisible();
  await expect(section.locator('#desktop-shot-0')).toBeHidden();
});

for (const width of [1024, 1152, 1280, 1440]) {
  test(`at ${width}px the nav words end before the language link`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/distro-forge-web/');
    const ends = await page.$$eval('.nav__links .nav__link', (links) =>
      links.filter((a) => a.getClientRects().length > 0).map((a) => a.getBoundingClientRect().right),
    );
    const actions = await page.locator('.nav__actions').boundingBox();
    expect(Math.max(...ends)).toBeLessThanOrEqual(actions!.x);
  });
}
