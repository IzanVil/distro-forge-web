import { describe, expect, test } from 'vitest';
import { landing } from '../../src/i18n/landing';

const keysDeep = (value: unknown, prefix = ''): string[] => {
  if (Array.isArray(value)) return [`${prefix}[${value.length}]`, ...value.flatMap((item, i) => keysDeep(item, `${prefix}[${i}]`))];
  if (value !== null && typeof value === 'object')
    return Object.entries(value).flatMap(([key, child]) => [`${prefix}.${key}`, ...keysDeep(child, `${prefix}.${key}`)]);
  return [];
};

const strings = (value: unknown): string[] => {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value !== null && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
};

describe('landing copy', () => {
  test('the landing copy has the same keys in both languages', () => {
    expect(keysDeep(landing.es)).toEqual(keysDeep(landing.en));
  });

  test('no string is empty in either language', () => {
    for (const lang of ['en', 'es'] as const) expect(strings(landing[lang]).filter((s) => s.trim() === '')).toEqual([]);
  });

  test('the main action is named as the spec says', () => {
    expect(landing.en.main).toBe('Install Distro Forge');
    expect(landing.es.main).toBe('Instalar Distro Forge');
  });

  test('the hero and the build-time figures agree on the KDE Plasma time', () => {
    expect(landing.en.hero.fact).toContain('16 minutes');
    expect(landing.en.times.figures.map((f) => f.value)).toContain('16');
    expect(landing.es.hero.fact).toContain('16 minutos');
  });

  test('the footer says that Distro Forge is not part of Debian and who owns the Debian mark', () => {
    expect(landing.en.footer.trademarks).toContain('not affiliated with or endorsed by the Debian Project');
    expect(landing.es.footer.trademarks).toContain('no está afiliado al Proyecto Debian ni cuenta con su respaldo');
    for (const lang of ['en', 'es'] as const) expect(landing[lang].footer.trademarks).toContain('Software in the Public Interest, Inc.');
  });

  test('no text names the maintainer’s email', () => {
    for (const lang of ['en', 'es'] as const) expect(strings(landing[lang]).join(' ')).not.toMatch(/@[a-z0-9-]+\.[a-z]/i);
  });
});

test('keeps every size on one line with its number', () => {
  const loose = strings(landing).filter((text) => /\d (?:B|KB|MB|GB)\b/.test(text));
  expect(loose).toEqual([]);
});
