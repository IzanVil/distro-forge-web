import { expect, test } from '@playwright/test';
import { crawl } from './crawl';

test('every internal link in the built site resolves', async ({ page }) => {
  test.slow();
  const seen = await crawl(page, '/distro-forge-web/');
  expect([...seen].filter(([, status]) => status >= 400)).toEqual([]);
  expect(seen.size).toBeGreaterThan(3);
});

test('every English page has a Spanish twin and the reverse', async ({ page }) => {
  test.slow();
  const seen = [...(await crawl(page, '/distro-forge-web/')).keys()].filter((u) => u.endsWith('/'));
  const es = seen.filter((u) => u.startsWith('/distro-forge-web/es/'));
  const en = seen.filter((u) => !u.startsWith('/distro-forge-web/es/'));
  expect(en.map((u) => u.replace('/distro-forge-web/', '/distro-forge-web/es/')).sort()).toEqual(es.sort());
});
