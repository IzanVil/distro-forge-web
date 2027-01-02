import { describe, expect, test } from 'vitest';
import { landing } from '../../src/i18n/landing';
import en from '../../src/wizard/snapshots/en.json' with { type: 'json' };
import es from '../../src/wizard/snapshots/es.json' with { type: 'json' };

const snapshots = { en, es };
const exportLabel = { en: 'Export recipe', es: 'Exportar receta' };
const stepHtml = (lang: 'en' | 'es', id: string): string => snapshots[lang].steps.find((step) => step.id === id)?.html ?? '';

describe.each(['en', 'es'] as const)('the wizard copy in %s', (lang) => {
  test('has in its Base step the import button that the recipe gallery names', () => {
    expect(stepHtml(lang, 'base').includes(`>${landing[lang].recipes.importLabel}</button>`)).toBe(true);
  });

  test('has in its Review step the export button that the recipe guide names', () => {
    expect(stepHtml(lang, 'review').includes(exportLabel[lang])).toBe(true);
  });
});
