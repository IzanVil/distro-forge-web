import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { REPO } from './releases';

interface Translated {
  en: string;
  es: string;
}

export interface Recipe {
  id: string;
  title: Translated;
  summary: Translated;
  desktop: 'kde' | 'gnome' | 'xfce' | 'none';
  release: string;
  add: string[];
  remove: string[];
  scripts: { name: string; content: string }[];
  version: string;
  testedOn: string;
  isoBytes: number;
  text: string;
}

interface Tested {
  sha256: string;
  version: string;
  testedOn: string;
  isoBytes: number;
}

type Read = (file: string) => Promise<string>;

const ID = /^[a-z][a-z0-9-]*$/;

function isDate(value: unknown): boolean {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  return !Number.isNaN(Date.parse(value));
}

function checkTested(id: string, tested: Tested): void {
  const good: Record<string, boolean> = {
    version: /^\d+\.\d+\.\d+$/.test(tested.version),
    testedOn: isDate(tested.testedOn),
    isoBytes: Number.isInteger(tested.isoBytes) && tested.isoBytes > 0,
  };
  for (const [field, ok] of Object.entries(good)) if (!ok) throw new Error(`${id} has a malformed ${field}`);
}

export async function toRecipes(read: Read): Promise<Recipe[]> {
  const catalog = JSON.parse(await read('catalog.json')) as Pick<Recipe, 'id' | 'title' | 'summary'>[];
  const manifest = JSON.parse(await read('manifest.json')) as { recipes: Record<string, Tested> };
  const recipes: Recipe[] = [];
  for (const { id, title, summary } of catalog) {
    if (!ID.test(id)) throw new Error(`"${id}" is not a recipe id`);
    const tested = manifest.recipes[id];
    if (tested === undefined) continue;
    checkTested(id, tested);
    const text = await read(`${id}.json`);
    if (createHash('sha256').update(text).digest('hex') !== tested.sha256)
      throw new Error(`${id} changed after its boot test`);
    const design = JSON.parse(text);
    recipes.push({
      id,
      title,
      summary,
      desktop: design.desktop.environment,
      release: design.base.release,
      add: design.packages.add,
      remove: design.packages.remove,
      scripts: design.firstBoot.scripts,
      version: tested.version,
      testedOn: tested.testedOn,
      isoBytes: tested.isoBytes,
      text,
    });
  }
  return recipes;
}

export async function fetchReader(repo: string, token?: string, fetchImpl: typeof fetch = fetch): Promise<Read> {
  const headers: Record<string, string> = { accept: 'application/vnd.github+json', 'user-agent': 'distro-forge-web' };
  if (token) headers.authorization = `Bearer ${token}`;
  const response = await fetchImpl(`https://api.github.com/repos/${repo}/commits/master`, { headers });
  if (response.status !== 200) throw new Error(`GitHub commits API: ${response.status} ${response.statusText}`);
  const { sha } = (await response.json()) as { sha: string };
  return async (file) => {
    const answer = await fetchImpl(`https://raw.githubusercontent.com/${repo}/${sha}/recipes/${file}`);
    if (answer.status !== 200) throw new Error(`recipes/${file}: ${answer.status} ${answer.statusText}`);
    return answer.text();
  };
}

export function formatSize(bytes: number, lang: 'en' | 'es'): string {
  const [value, unit] = bytes < 1e9 ? [bytes / 1e6, 'MB'] : [bytes / 1e9, 'GB'];
  const number = new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-GB', { maximumFractionDigits: unit === 'MB' ? 0 : 1 });
  return `${number.format(value)}\u00a0${unit}`;
}

let cached: Promise<Recipe[]> | undefined;

async function read(): Promise<Recipe[]> {
  const folder = process.env.RECIPES_DIR;
  if (folder) return toRecipes((file) => readFile(join(folder, file), 'utf8'));
  return toRecipes(await fetchReader(REPO, process.env.GITHUB_TOKEN));
}

export function loadRecipes(): Promise<Recipe[]> {
  cached ??= read();
  return cached;
}
