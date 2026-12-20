import { expect, test } from 'vitest';
import { fetchReleases, splitNotes } from '../../src/lib/releases';

type ApiRelease = {
  tag_name: string;
  name: string;
  published_at: string;
  body: string;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
};

const rel = (tag: string, date: string, extra: Partial<ApiRelease> = {}): ApiRelease => ({
  tag_name: tag,
  name: tag.slice(1),
  published_at: `${date}T10:00:00Z`,
  body: `Notes for ${tag}`,
  html_url: `https://github.com/IzanVil/distro-forge/releases/tag/${tag}`,
  draft: false,
  prerelease: false,
  ...extra,
});

const fakeFetch = (status: number, payload: unknown): typeof fetch =>
  (async () =>
    new Response(typeof payload === 'string' ? payload : JSON.stringify(payload), {
      status,
      statusText: status === 200 ? 'OK' : 'Forbidden',
    })) as typeof fetch;

test('splits a bilingual body', () => {
  expect(splitNotes('## English\n\nFixed X.\n\n## Español\n\nArreglado X.\n')).toEqual({ en: 'Fixed X.', es: 'Arreglado X.' });
});

test('keeps a body without markers whole', () => {
  expect(splitNotes('### Fixed\n\n- X')).toEqual({ en: '### Fixed\n\n- X', es: undefined });
});

test('fails loudly when the API answers 403', async () => {
  await expect(fetchReleases('IzanVil/distro-forge', undefined, fakeFetch(403, 'rate limit exceeded'))).rejects.toThrow('GitHub releases API: 403');
});

test('shows a release by its version number, whether its title keeps the v of the tag, is missing, or is the plain number', async () => {
  const fetchImpl = fakeFetch(200, [
    rel('v0.2.4', '2026-12-20', { name: 'v0.2.4' }),
    rel('v0.2.3', '2026-12-07', { name: '0.2.3' }),
    rel('v0.2.2', '2026-12-06', { name: null as unknown as string }),
  ]);
  const releases = await fetchReleases('IzanVil/distro-forge', undefined, fetchImpl);
  expect(releases.map((release) => release.name)).toEqual(['0.2.4', '0.2.3', '0.2.2']);
});

test('keeps a title that says more than the version', async () => {
  const fetchImpl = fakeFetch(200, [rel('v0.3.0', '2026-12-21', { name: 'The free firmware release' })]);
  const [release] = await fetchReleases('IzanVil/distro-forge', undefined, fetchImpl);
  expect(release?.name).toBe('The free firmware release');
});

test('leaves out drafts and pre-releases and sorts newest first', async () => {
  const fetchImpl = fakeFetch(200, [
    rel('v0.2.2', '2026-12-06'),
    rel('v0.3.0-rc.1', '2026-12-10', { prerelease: true }),
    rel('v0.2.3', '2026-12-07'),
    rel('v0.2.4', '2026-12-09', { draft: true }),
  ]);
  expect((await fetchReleases('IzanVil/distro-forge', undefined, fetchImpl)).map((r) => r.tag)).toEqual(['v0.2.3', 'v0.2.2']);
});

test('maps a release to its tag, name, date, notes and page', async () => {
  const [release] = await fetchReleases('IzanVil/distro-forge', undefined, fakeFetch(200, [rel('v0.2.3', '2026-12-07')]));
  expect(release).toEqual({
    tag: 'v0.2.3',
    name: '0.2.3',
    publishedAt: '2026-12-07T10:00:00Z',
    body: 'Notes for v0.2.3',
    url: 'https://github.com/IzanVil/distro-forge/releases/tag/v0.2.3',
  });
});

test('sends the token when there is one', async () => {
  let seen: Headers | undefined;
  const fetchImpl = (async (_url: string, init?: RequestInit) => {
    seen = new Headers(init?.headers);
    return new Response('[]', { status: 200 });
  }) as typeof fetch;
  await fetchReleases('IzanVil/distro-forge', 'secret', fetchImpl);
  expect(seen?.get('authorization')).toBe('Bearer secret');
});

test('release notes never load pictures or run markup from GitHub', async () => {
  const { renderNotes } = await import('../../src/lib/notes');
  const html = renderNotes('![Wizard](https://github.com/user-attachments/assets/shot.png)\n\n<img src="https://example.com/x.png"><script>alert(1)</script>');
  expect(html).not.toMatch(/<img|<script/);
  expect(html).toContain('<a href="https://github.com/user-attachments/assets/shot.png">Wizard</a>');
});
