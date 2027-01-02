import { expect, test, type Locator, type Page } from '@playwright/test';

const MINIMUM = 4.5;
const TEXT_ON_PANELS = '#how .dg-cap__l, #how .dg-cap__s, #install .panel > .link, #install .install__host, #install .install__out code';

async function shotFilledWith(text: Locator, fill: string): Promise<string> {
  await text.evaluate((el, fill) => {
    el.style.cssText = `display: block; transition: none; color: transparent; text-decoration: none; background: ${fill}`;
  }, fill);
  const shot = await text.screenshot({ animations: 'disabled' });
  await text.evaluate((el) => (el.style.cssText = ''));
  return shot.toString('base64');
}

async function worstContrast(page: Page, text: Locator): Promise<number> {
  const ink = await text.evaluate((el) => getComputedStyle(el).color);
  const shots = [await shotFilledWith(text, ink), await shotFilledWith(text, 'none')];
  return page.evaluate(async (shots) => {
    const [front, back] = await Promise.all(shots.map(async (shot) => {
      const image = new Image();
      image.src = `data:image/png;base64,${shot}`;
      await image.decode();
      const canvas = new OffscreenCanvas(image.width, image.height);
      const context = canvas.getContext('2d')!;
      context.drawImage(image, 0, 0);
      return context.getImageData(0, 0, image.width, image.height);
    }));
    const luminance = (pixels: Uint8ClampedArray, at: number) => {
      const [r, g, b] = [0, 1, 2].map((channel) => {
        const value = pixels[at + channel]! / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };
    const contrasts: number[] = [];
    for (let y = 2; y < front!.height - 2; y += 1) {
      for (let x = 2; x < front!.width - 2; x += 1) {
        const at = (y * front!.width + x) * 4;
        const pair = [luminance(front!.data, at), luminance(back!.data, at)];
        contrasts.push((Math.max(...pair) + 0.05) / (Math.min(...pair) + 0.05));
      }
    }
    return contrasts.reduce((worst, contrast) => Math.min(worst, contrast), Infinity);
  }, shots);
}

for (const colorScheme of ['dark', 'light'] as const) {
  for (const width of [1280, 390]) {
    test(`text on the landing panels is readable in the ${colorScheme} theme at ${width} px`, async ({ browser }) => {
      const page = await browser.newPage({ colorScheme, reducedMotion: 'reduce', viewport: { width, height: 1200 } });
      await page.goto('/distro-forge-web/');
      await page.locator('#how').scrollIntoViewIfNeeded();
      await expect(page.locator('#how .dg-cap__l')).toHaveCount(6);
      const unreadable: string[] = [];
      for (const text of await page.locator(TEXT_ON_PANELS).all()) {
        await text.scrollIntoViewIfNeeded();
        await expect(text).toBeInViewport();
        const contrast = await worstContrast(page, text);
        if (contrast < MINIMUM) unreadable.push(`${await text.textContent()}: ${contrast.toFixed(2)}`);
      }
      expect(unreadable).toEqual([]);
      await page.close();
    });
  }
}
