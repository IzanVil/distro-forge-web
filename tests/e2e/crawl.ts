import type { Page } from '@playwright/test';

const PAGE = /\/$|\.html$/;

function internal(raw: string, from: string, origin: string): string | undefined {
  const url = new URL(raw, from);
  if (url.origin !== origin || !/^https?:$/.test(url.protocol)) return undefined;
  return url.pathname;
}

export async function crawl(page: Page, start: string): Promise<Map<string, number>> {
  await page.goto(start);
  const origin = new URL(page.url()).origin;
  const seen = new Map<string, number>();
  const queue = [start];
  while (queue.length > 0) {
    const path = queue.shift()!;
    if (seen.has(path)) continue;
    if (!PAGE.test(path)) {
      const response = await page.request.get(path);
      seen.set(path, response.status());
      continue;
    }
    const response = await page.goto(path);
    const status = response?.status() ?? 0;
    seen.set(path, status);
    if (status >= 400) continue;
    const refs = await page.$$eval('a[href], link[href], img[src], script[src], source[src], video[poster]', (elements) =>
      elements.flatMap((el) =>
        ['href', 'src', 'poster'].map((name) => el.getAttribute(name)).filter((value): value is string => value !== null),
      ),
    );
    for (const ref of refs) {
      const next = internal(ref, page.url(), origin);
      if (next !== undefined && !seen.has(next)) queue.push(next);
    }
  }
  return seen;
}
