import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import { fetchReader, formatSize, toRecipes } from '../../src/lib/recipes';

const fixture = (file: string): Promise<string> => readFile(`tests/fixtures/recipes/${file}`, 'utf8');

const changed =
  (file: string, change: (data: any) => void) =>
  async (name: string): Promise<string> => {
    const text = await fixture(name);
    if (name !== file) return text;
    const data = JSON.parse(text);
    change(data);
    return JSON.stringify(data);
  };

test('reads the recipes in the order of the catalog, with their boot test', async () => {
  const recipes = await toRecipes(fixture);
  expect(recipes.map((recipe) => recipe.id)).toEqual(['light-laptop', 'developer', 'console']);
  const developer = recipes[1]!;
  expect(developer).toMatchObject({ desktop: 'gnome', release: 'trixie', version: '0.3.0', testedOn: '2026-12-23', remove: [] });
  expect(developer.add).toContain('podman');
  expect(developer.scripts.map((script) => script.name)).toEqual(['inotify-watches']);
  expect(developer.text).toBe(await fixture('developer.json'));
});

test('leaves out a recipe that was never tested', async () => {
  const recipes = await toRecipes(changed('manifest.json', (data) => delete data.recipes.developer));
  expect(recipes.map((recipe) => recipe.id)).toEqual(['light-laptop', 'console']);
});

test('refuses a recipe edited after its boot test', async () => {
  const read = changed('console.json', (data) => data.packages.add.push('nano'));
  await expect(toRecipes(read)).rejects.toThrow('console changed after its boot test');
});

test('refuses an id that could name another file', async () => {
  const read = changed('catalog.json', (data) => {
    data[0].id = '../secret';
  });
  await expect(toRecipes(read)).rejects.toThrow('"../secret" is not a recipe id');
});

test.each([
  ['version', 'latest'],
  ['testedOn', 'yesterday'],
  ['testedOn', '2026-13-45'],
  ['isoBytes', 0],
])('refuses a boot test whose %s is %s', async (field, value) => {
  const read = changed('manifest.json', (data) => {
    data.recipes.console[field] = value;
  });
  await expect(toRecipes(read)).rejects.toThrow(`console has a malformed ${field}`);
});

test('reads every file at one commit and shows the token only to the API', async () => {
  const asked: [string, string | null][] = [];
  const fetchImpl = (async (url: string, init?: RequestInit) => {
    asked.push([url, new Headers(init?.headers).get('authorization')]);
    return new Response(url.startsWith('https://api.') ? JSON.stringify({ sha: 'abc123' }) : 'text');
  }) as typeof fetch;
  const read = await fetchReader('owner/name', 'secret', fetchImpl);
  expect(await read('catalog.json')).toBe('text');
  await read('console.json');
  expect(asked).toEqual([
    ['https://api.github.com/repos/owner/name/commits/master', 'Bearer secret'],
    ['https://raw.githubusercontent.com/owner/name/abc123/recipes/catalog.json', null],
    ['https://raw.githubusercontent.com/owner/name/abc123/recipes/console.json', null],
  ]);
});

test('fails loudly when GitHub does not answer 200', async () => {
  const refuse = (async () => new Response('', { status: 403, statusText: 'Forbidden' })) as typeof fetch;
  await expect(fetchReader('owner/name', undefined, refuse)).rejects.toThrow('GitHub commits API: 403');
  const missing = (async (url: string) =>
    url.startsWith('https://api.') ? new Response('{"sha":"abc"}') : new Response('', { status: 404 })) as typeof fetch;
  const read = await fetchReader('owner/name', undefined, missing);
  await expect(read('manifest.json')).rejects.toThrow('recipes/manifest.json: 404');
});

test('writes the size of an ISO as each language does', () => {
  expect(formatSize(1012924416, 'en')).toBe('1\u00a0GB');
  expect(formatSize(3650722816, 'en')).toBe('3.7\u00a0GB');
  expect(formatSize(3650722816, 'es')).toBe('3,7\u00a0GB');
  expect(formatSize(945000000, 'es')).toBe('945\u00a0MB');
});
