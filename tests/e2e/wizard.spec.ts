import { expect, test, type Page } from '@playwright/test';
import en from '../../src/wizard/snapshots/en.json' with { type: 'json' };
import es from '../../src/wizard/snapshots/es.json' with { type: 'json' };

type Snapshot = typeof en;

const title = (snapshot: Snapshot, id: string): string => snapshot.steps.find((step) => step.id === id)?.title ?? id;
const interactive = (page: Page) => page.locator('df-wizard[mode="interactive"]');
const stepTitle = (page: Page) => interactive(page).locator('.step-title');

async function loadLazyImages(page: Page): Promise<void> {
  await page.evaluate(() =>
    Promise.all(
      [...document.images].map((image) => {
        image.loading = 'eager';
        return image.decode().catch(() => undefined);
      }),
    ),
  );
}

async function ready(page: Page): Promise<void> {
  await expect(stepTitle(page)).toBeVisible();
  await loadLazyImages(page);
  await page.waitForLoadState('networkidle');
}

test('clicking a step shows that step', async ({ page }) => {
  await page.goto('/distro-forge-web/#wizard');
  await interactive(page).getByRole('link', { name: 'Packages', exact: true }).click();
  await expect(stepTitle(page)).toHaveText(title(en, 'packages'));
});

test('Next and Back move one step', async ({ page }) => {
  await page.goto('/distro-forge-web/#wizard');
  await interactive(page).locator('.step-next').click();
  await expect(stepTitle(page)).toHaveText(title(en, 'desktop'));
  await interactive(page).locator('.step-footer .button-quiet').click();
  await expect(stepTitle(page)).toHaveText(title(en, 'base'));
});

test('a step change moves the focus to the step title', async ({ page }) => {
  await page.goto('/distro-forge-web/#wizard');
  await interactive(page).getByRole('link', { name: 'System', exact: true }).click();
  await expect(stepTitle(page)).toBeFocused();
});

test('the Spanish wizard is in Spanish', async ({ page }) => {
  await page.goto('/distro-forge-web/es/#wizard');
  await expect(stepTitle(page)).toHaveText(title(es, 'base'));
  await interactive(page).getByRole('link', { name: 'Paquetes', exact: true }).click();
  await expect(stepTitle(page)).toHaveText(title(es, 'packages'));
});

test('the wizard sends nothing and never leaves the page', async ({ page }) => {
  test.slow();
  await page.goto('/distro-forge-web/#wizard');
  await ready(page);
  const url = page.url();
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url()));
  for (const step of en.steps) {
    await interactive(page).getByRole('link', { name: step.nav, exact: true }).click();
    await expect(stepTitle(page)).toHaveText(step.title);
    const field = interactive(page).locator('input[type="text"], input:not([type])').first();
    if ((await field.count()) > 0) {
      await field.fill('typed');
      await field.press('Enter');
    }
  }
  await interactive(page).locator('.topbar a').first().click();
  expect(requests).toEqual([]);
  expect(page.url()).toBe(url);
});

test('the buttons that would do nothing in the copy are off', async ({ page }) => {
  await page.goto('/distro-forge-web/#wizard');
  const wizard = interactive(page);
  await expect(wizard.getByRole('button', { name: 'Import recipe' })).toBeDisabled();
  await wizard.getByRole('link', { name: 'Review', exact: true }).click();
  await expect(wizard.getByRole('button', { name: 'Build ISO' })).toBeDisabled();
  await expect(wizard.locator('.step-footer button')).toBeEnabled();
});

test('the wizard follows the dark page theme', async ({ browser }) => {
  const page = await browser.newPage({ colorScheme: 'dark' });
  await page.goto('/distro-forge-web/#wizard');
  expect(await interactive(page).evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(22, 27, 34)');
});

test('the wizard follows a light theme chosen on a dark system', async ({ browser }) => {
  const page = await browser.newPage({ colorScheme: 'dark' });
  await page.addInitScript(() => localStorage.setItem('starlight-theme', 'light'));
  await page.goto('/distro-forge-web/#wizard');
  expect(await interactive(page).evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(231, 234, 238)');
});

test('the hero picture of the wizard takes no focus', async ({ page }) => {
  test.slow();
  await page.goto('/distro-forge-web/');
  await expect(page.locator('.hero df-wizard[mode="static"]')).toHaveAttribute('role', 'img');
  for (let i = 0; i < 30; i += 1) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.activeElement?.closest('df-wizard[mode="static"]') ?? null)).toBeNull();
  }
});

test('screen readers hear the step title one level under the section heading', async ({ page }) => {
  await page.goto('/distro-forge-web/#wizard');
  await ready(page);
  const client = await page.context().newCDPSession(page);
  const { nodes } = (await client.send('Accessibility.getFullAXTree')) as {
    nodes: { role?: { value: string }; name?: { value: string }; properties?: { name: string; value: { value: unknown } }[] }[];
  };
  const headings = nodes
    .filter((node) => node.role?.value === 'heading')
    .map((node) => [node.name?.value, node.properties?.find((p) => p.name === 'level')?.value.value]);
  expect(headings).toContainEqual(['The wizard, from Debian release to review', 2]);
  expect(headings).toContainEqual([title(en, 'base'), 3]);
  expect(headings.filter(([, level]) => level === 1)).toHaveLength(1);
});

test('with JavaScript off the wizard shows its first step', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto('/distro-forge-web/#wizard');
  await expect(stepTitle(page)).toHaveText(title(en, 'base'));
});
