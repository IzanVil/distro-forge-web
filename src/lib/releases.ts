import { readFile } from 'node:fs/promises';

export interface Release {
  tag: string;
  name: string;
  publishedAt: string;
  body: string;
  url: string;
}

interface ApiRelease {
  tag_name: string;
  name: string | null;
  published_at: string | null;
  body: string | null;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
}

export const REPO = 'IzanVil/distro-forge';

function releaseName(release: ApiRelease): string {
  const title = release.name?.trim();
  if (title && title !== release.tag_name) return title;
  return release.tag_name.replace(/^v(?=\d)/, '');
}

export function fromApi(list: ApiRelease[]): Release[] {
  return list
    .filter((r) => !r.draft && !r.prerelease && r.published_at !== null)
    .map((r) => ({
      tag: r.tag_name,
      name: releaseName(r),
      publishedAt: r.published_at as string,
      body: r.body ?? '',
      url: r.html_url,
    }))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function fetchReleases(repo: string, token?: string, fetchImpl: typeof fetch = fetch): Promise<Release[]> {
  const headers: Record<string, string> = {
    accept: 'application/vnd.github+json',
    'x-github-api-version': '2022-11-28',
    'user-agent': 'distro-forge-web',
  };
  if (token) headers.authorization = `Bearer ${token}`;
  const response = await fetchImpl(`https://api.github.com/repos/${repo}/releases?per_page=100`, { headers });
  if (response.status !== 200) throw new Error(`GitHub releases API: ${response.status} ${response.statusText}`);
  return fromApi((await response.json()) as ApiRelease[]);
}

const PART = /^## (English|Español)[ \t]*$/gm;

export function splitNotes(body: string): { en: string; es: string | undefined } {
  const marks = [...body.matchAll(PART)];
  if (marks.length === 0) return { en: body, es: undefined };
  const parts: Record<string, string> = {};
  marks.forEach((mark, i) => {
    const start = (mark.index ?? 0) + mark[0].length;
    const end = i + 1 < marks.length ? marks[i + 1]!.index : body.length;
    parts[mark[1]!] = body.slice(start, end).trim();
  });
  return { en: parts.English ?? body, es: parts.Español };
}

let cached: Promise<Release[]> | undefined;

export function loadReleases(): Promise<Release[]> {
  cached ??= process.env.RELEASES_FILE
    ? readFile(process.env.RELEASES_FILE, 'utf8').then((text) => fromApi(JSON.parse(text) as ApiRelease[]))
    : fetchReleases(REPO, process.env.GITHUB_TOKEN);
  return cached;
}
