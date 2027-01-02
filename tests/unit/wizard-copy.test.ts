import { describe, expect, test } from 'vitest';
import { lookOnly } from '../../src/lib/wizard-copy';
import en from '../../src/wizard/snapshots/en.json' with { type: 'json' };
import es from '../../src/wizard/snapshots/es.json' with { type: 'json' };

const steps = [...en.steps, ...es.steps];
const routes = new Set(steps.map((step) => step.route));
const footer = (html: string): string => html.match(/<footer class="step-footer">.*?<\/footer>/s)?.[0] ?? '';
const buttons = (html: string): string[] => html.match(/<button\b[^>]*>/g) ?? [];
const isOff = (button: string): boolean => /\sdisabled(?=[\s=>])/.test(button);

describe('the copy of the wizard to look through', () => {
  test('turns off every button that does not change the step', () => {
    for (const step of steps) {
      const html = lookOnly(step.html);
      const on = buttons(html).filter((button) => !isOff(button));
      expect(on, step.title).toEqual(buttons(footer(html)));
      expect(on.length, step.title).toBeGreaterThan(0);
    }
  });

  test('keeps every button, and turns none off twice', () => {
    for (const step of steps) {
      const html = lookOnly(step.html);
      expect(buttons(html).length, step.title).toBe(buttons(step.html).length);
      expect(buttons(html).filter((button) => (button.match(/\sdisabled(?=[\s=>])/g) ?? []).length > 1), step.title).toEqual([]);
    }
  });

  test('links only to the steps', () => {
    for (const step of steps) {
      const links = [...lookOnly(step.html).matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((match) => match[1] ?? '');
      expect(links.filter((href) => !routes.has(href)), step.title).toEqual([]);
      expect(links.length, step.title).toBeGreaterThan(0);
    }
  });

  test('lets the keyboard scroll the list of files, whose buttons are off', () => {
    for (const step of steps) {
      const lists = lookOnly(step.html).match(/<[a-z]+\b[^>]*\sclass="preview-files"[^>]*>/g) ?? [];
      expect(lists, step.title).toHaveLength(1);
      expect(lists[0], step.title).toContain(' tabindex="0"');
    }
  });

  test('leaves the main landmark to the page', () => {
    for (const step of steps) expect(lookOnly(step.html), step.title).not.toMatch(/<\/?main\b/);
  });
});
