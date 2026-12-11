# Distro Forge Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish the bilingual Distro Forge website (landing page, Starlight docs, per-release news) at `https://izanvil.github.io/distro-forge-web/`.

**Architecture:** One Astro project. The landing page is built from the Taste Skill kit (copied into `public/assets`) with the app's own tokens; docs and news use Starlight with the same tokens and a header override that matches the landing nav. The wizard simulation shows DOM snapshots of the real app, captured by a new capture script in `distro-forge`, inside a shadow-DOM custom element (the spec's "React island" becomes a custom element: the snapshots are the app's own DOM and CSS, which need shadow-DOM isolation and no React state). News pages are generated at build time from the GitHub Releases API; a workflow in `distro-forge` triggers the deploy on each release.

**Tech Stack:** Astro 7.5, @astrojs/starlight 0.43, TypeScript, pnpm 10, Node.js 22.18+, Playwright 1.65.0, Vitest 5, @fontsource-variable/archivo and martian-mono, Taste Skill 2.5.1 kit, ffmpeg 9, QEMU with QMP, GitHub Actions and Pages.

**Spec:** `docs/superpowers/specs/2026-12-12-distro-forge-web-design.md` and `DESIGN.md`. The Taste Skill lives at `~/.claude/skills/design-taste-frontend` (written `<skill>` below). The app's repository is `~/Documentos/Poyects/distro-forge` (written `<app>` below).

## Global Constraints

- No comments or docstrings in any code. Commit messages in the history's style (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`), no AI attribution, one change per commit.
- Code, docs and commit messages in English; every visitor-facing text in English and Spanish.
- `astro.config.mjs`: `site: 'https://izanvil.github.io'`, `base: '/distro-forge-web'`, `trailingSlash: 'always'`. English at the root, Spanish under `/es/`.
- Main action, exact labels: **Install Distro Forge** / **Instalar Distro Forge**, linking to `/distro-forge-web/docs/install/` and `/distro-forge-web/es/docs/install/`. Only in the nav, the hero and the close.
- Colours, type, radii and shadows exactly as `DESIGN.md`; the temper gradient only in the logo ring and the `line-carries-colour` line; no violet anywhere else.
- No request from a visitor's browser to any host other than the site: fonts from `@fontsource-variable/*`, icons as local files, no analytics, no embeds.
- Facts only from `<app>/README.md`, `<app>/CHANGELOG.md`, the package READMEs and real measurements; never the maintainer's laptop brand or model; the maintainer's email never appears.
- License: `GPL-3.0-only` with a `NOTICE` carrying the same three additional terms as `<app>/NOTICE`; the kit keeps its MIT license in `public/assets/LICENSE-taste-skill`.
- Creating the GitHub repository, pushing either repository, editing published GitHub releases and enabling Pages each wait for the maintainer's explicit OK at that moment.

## Review Focus

- **The base path.** A link written as `/docs/…` works in `astro dev` but 404s on Pages. Expect every internal link in `dist/` to resolve to a file in `dist/` (Task 1's crawler test).
- **A page that exists in one language only.** The language switch on it must not lead to a 404. Expect every English page to have a Spanish twin and the reverse (Task 1's crawler test, extended in Tasks 8 and 9).
- **The GitHub API failing or rate-limited during a deploy.** Expect the build to fail with a message naming the API, never to publish an empty news page (Task 9).
- **JavaScript off.** Expect the landing copy, the first wizard step and every docs page to be readable, with nothing left hidden by an entrance animation (Task 6).
- **A release body without the bilingual markers.** Expect the whole body on both languages, marked `lang="en"` on the Spanish page (Task 9).

---

## File Structure

```
astro.config.mjs                  site, base, i18n, Starlight config and overrides
package.json, pnpm-lock.yaml, tsconfig.json, playwright.config.ts, vitest.config.ts
LICENSE, NOTICE, README.md
src/styles/tokens.css             DESIGN.md tokens (light-dark values)
src/styles/starlight.css          maps --sl-* variables to the tokens
src/scripts/theme.ts              shared theme state with Starlight
src/i18n/landing.ts               landing and nav strings, en and es
src/components/site/Nav.astro     landing nav (kit nav-mega markup)
src/components/site/Footer.astro  dark footer shared by all pages
src/components/starlight/Header.astro   Starlight header override with the same look
src/components/landing/*.astro    one component per landing section
src/wizard/df-wizard.ts           <df-wizard> custom element
src/wizard/snapshots/en.json, es.json, app.css   captured from the app
src/lib/releases.ts               GitHub releases to news entries
src/data/compare.ts               comparison table data with sources
src/content/docs/docs/*.md        English docs; src/content/docs/es/docs/*.md Spanish
src/pages/index.astro, es/index.astro, news/…, es/news/…, 404.astro
public/assets/…                   Taste Skill kit files (MIT)
public/media/…                    video, posters, desktop screenshots, icons
scripts/boot-shots.ts             QEMU desktop screenshots over QMP
scripts/make-video.sh             ffmpeg assembly of the build video
tests/unit/*.test.ts, tests/e2e/*.spec.ts
.github/workflows/check.yml, deploy.yml
<app>/packages/web/capture/site.capture.ts   new capture for the wizard snapshots
<app>/.github/workflows/notify-site.yml      release dispatch to the website
```

---

### Task 1: Project skeleton, base path and link crawler

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `playwright.config.ts`, `vitest.config.ts`, `LICENSE`, `NOTICE`, `README.md`, `src/pages/index.astro`, `src/pages/es/index.astro`, `src/content/docs/docs/install.md`, `src/content/docs/es/docs/install.md`, `src/content.config.ts`, `public/favicon.svg`, `.github/workflows/check.yml`
- Test: `tests/e2e/links.spec.ts`

**Interfaces:**
- Produces: `pnpm build` writes `dist/`; `pnpm preview` serves it on port 4321 under `/distro-forge-web/`; `pnpm test` runs Vitest; `pnpm test:e2e` runs Playwright against the preview; `pnpm check` runs build, `astro check`, Vitest and Playwright in that order.
- Produces: `tests/e2e/crawl.ts` exporting `crawl(page: Page, start: string): Promise<Map<string, number>>`, every internal URL reached and its HTTP status, used by later tasks' tests.

- [ ] **Step 1:** Scaffold with pnpm: `astro@^7.5.1`, `@astrojs/starlight@^0.43.3`, `@fontsource-variable/archivo`, `@fontsource-variable/martian-mono`, dev `@playwright/test@1.65.0`, `vitest@^5.1.2`, `typescript`, `@astrojs/check`. `engines.node >=22.18`, `.npmrc` with `engine-strict=true`, `packageManager` pnpm 10 as in `<app>/package.json`.
- [ ] **Step 2:** `astro.config.mjs` with the Global Constraints values and Starlight `locales: { root: { label: 'English', lang: 'en' }, es: { label: 'Español', lang: 'es' } }`, title "Distro Forge", logo `public/favicon.svg` (copied from `<app>/packages/web/public/favicon.svg`). Placeholder-free minimal landing pages that render the h1 from the spec in each language.
- [ ] **Step 3: Write the failing test** `tests/e2e/links.spec.ts`:

```ts
test('every internal link in the built site resolves', async ({ page }) => {
  const seen = await crawl(page, '/distro-forge-web/');
  expect([...seen].filter(([, status]) => status >= 400)).toEqual([]);
  expect(seen.size).toBeGreaterThan(3);
});

test('every English page has a Spanish twin and the reverse', async ({ page }) => {
  const seen = [...(await crawl(page, '/distro-forge-web/')).keys()].filter((u) => u.endsWith('/'));
  const es = seen.filter((u) => u.startsWith('/distro-forge-web/es/'));
  const en = seen.filter((u) => !u.startsWith('/distro-forge-web/es/'));
  expect(en.map((u) => u.replace('/distro-forge-web/', '/distro-forge-web/es/')).sort()).toEqual(es.sort());
});
```

- [ ] **Step 4:** Run `pnpm build && pnpm test:e2e tests/e2e/links.spec.ts`. Expected: FAIL until `crawl` exists, then PASS once the four pages exist and link to each other through Starlight's language picker.
- [ ] **Step 5:** `LICENSE` = the GPL-3.0 text from `<app>/LICENSE`; `NOTICE` = `<app>/NOTICE` with "Distro Forge" read as "the Distro Forge website" where it names the work; README: what the repo is, `pnpm install`, `pnpm dev`, `pnpm check`, license. `check.yml` copied from `<app>/.github/workflows/check.yml` without the ShellCheck step.
- [ ] **Step 6:** `pnpm check` green, then commit `chore: scaffold the Astro and Starlight site with its link checks`.

---

### Task 2: Tokens, fonts and the shared theme

**Files:**
- Create: `src/styles/tokens.css`, `src/styles/starlight.css`, `src/scripts/theme.ts`
- Modify: `astro.config.mjs` (`customCss`), landing pages
- Test: `tests/e2e/theme.spec.ts`

**Interfaces:**
- Produces: CSS custom properties exactly as DESIGN.md section 2 (`--bg`, `--surface`, `--surface-raised`, `--sunken`, `--ink`, `--ink-muted`, `--line`, `--accent`, `--accent-hover`, `--accent-soft`, `--on-accent`, `--success`, `--danger`, `--code-bg`, `--code-ink`, `--temper`, `--font-sans`, `--font-mono`, the radius and space scales) on `:root`, switched by `:root[data-theme='light'|'dark']` like the app.
- Produces: `theme.ts` exports `applyTheme(choice: 'light' | 'dark' | 'auto'): void` and reads and writes Starlight's own `localStorage` key `starlight-theme`, so a choice made on the landing page holds in the docs and the reverse.

- [ ] **Step 1: Write the failing tests:**

```ts
test('dark system preference gives the dark ground', async ({ browser }) => {
  const page = await browser.newPage({ colorScheme: 'dark' });
  await page.goto('/distro-forge-web/');
  expect(await bg(page)).toBe('rgb(22, 27, 34)');
});

test('a theme chosen on the landing page holds in the docs', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  await chooseTheme(page, 'dark');
  await page.goto('/distro-forge-web/docs/install/');
  expect(await bg(page)).toBe('rgb(22, 27, 34)');
});

test('fonts load from the site itself', async ({ page }) => {
  const hosts = new Set<string>();
  page.on('request', (r) => hosts.add(new URL(r.url()).host));
  await page.goto('/distro-forge-web/');
  await page.goto('/distro-forge-web/docs/install/');
  expect([...hosts]).toEqual(['localhost:4321']);
});
```

- [ ] **Step 2:** Run them. Expected: FAIL on the colour.
- [ ] **Step 3:** Write the tokens from DESIGN.md, import the two fontsource packages, map Starlight's `--sl-color-*`, `--sl-font`, `--sl-font-mono` to them in `starlight.css`, and implement `applyTheme`.
- [ ] **Step 4:** Run them. Expected: PASS. `pnpm check` green.
- [ ] **Step 5:** Commit `feat: add the app's tokens, fonts and a theme shared with the docs`.

---

### Task 3: Wizard snapshots captured from the real app (in `<app>`)

**Files:**
- Create: `<app>/packages/web/capture/site.capture.ts`
- Modify: `<app>/package.json` (script `capture:site`), `<app>/packages/web/README.md` (one row for the script)
- Output into the website: `src/wizard/snapshots/en.json`, `src/wizard/snapshots/es.json`, `src/wizard/app.css`

**Interfaces:**
- Consumes: `mockApi` and `JOB_ID` from `<app>/packages/web/tests/mock-api.ts`, the locale JSON files, `playwright.capture.config.ts`.
- Produces: `snapshots/<locale>.json` shaped as `{ "locale": "en" | "es", "steps": Array<{ "id": string, "route": string, "nav": string, "title": string, "html": string }> }`, one entry per wizard step in order (base, desktop, packages, appearance, system, scripts, review), `html` being the outerHTML of the app's root element at that step, with the step navigation included. `app.css`: every stylesheet the page loaded, concatenated, `@font-face` rules removed and `:root` rewritten to `:host`.

- [ ] **Step 1:** Branch `feat/site-capture` in `<app>`. Write `site.capture.ts`: for each locale, mock the API, open the wizard, walk the seven steps with the same helpers as `readme.capture.ts`, and at each step record the snapshot; write to `process.env.DISTRO_FORGE_SITE_DIR` (required; the script stops with a message naming the variable when it is missing).
- [ ] **Step 2:** Run `DISTRO_FORGE_SITE_DIR=~/Documentos/Poyects/distro-forge-web/src/wizard pnpm capture:site`. Expected: three files; each JSON has 7 steps; `grep -c '@font-face' app.css` prints 0; `grep -c ':root' app.css` prints 0.
- [ ] **Step 3:** `pnpm check` in `<app>` green; commit there `chore(web): capture wizard snapshots for the website`. Commit the three output files in the website: `feat: add wizard snapshots from the app`.

---

### Task 4: The `<df-wizard>` element

**Files:**
- Create: `src/wizard/df-wizard.ts`, `src/components/landing/Wizard.astro`
- Test: `tests/e2e/wizard.spec.ts`

**Interfaces:**
- Consumes: Task 3's snapshot shape and `app.css`.
- Produces: `<df-wizard locale="en|es" step="desktop" mode="static|interactive">`. Static mode renders one step inert (for the hero). Interactive mode renders the step list and the open step; clicking a step link inside the snapshot (`a[href^="#/"]` matching a snapshot `route`) or pressing the app's Next and Back buttons swaps the step; native inputs inside the snapshot stay usable; nothing is sent over the network. It follows the page theme through `color-scheme` on the host. Server-rendered fallback: the element's light DOM holds the first step's title and nav list as plain HTML, so the step names read with JavaScript off.

- [ ] **Step 1: Write the failing tests:**

```ts
test('clicking a step shows that step', async ({ page }) => {
  await page.goto('/distro-forge-web/#wizard');
  const wizard = page.locator('df-wizard[mode="interactive"]');
  await wizard.getByRole('link', { name: 'Packages' }).click();
  await expect(wizard.getByRole('heading', { level: 1 })).toHaveText(packagesTitleEn);
});

test('the Spanish wizard is in Spanish', async ({ page }) => {
  await page.goto('/distro-forge-web/es/#wizard');
  await expect(page.locator('df-wizard[mode="interactive"]').getByRole('heading', { level: 1 })).toHaveText(baseTitleEs);
});

test('the wizard sends nothing', async ({ page }) => {
  const requests: string[] = [];
  await page.goto('/distro-forge-web/#wizard');
  page.on('request', (r) => requests.push(r.url()));
  await walkAllSteps(page);
  expect(requests).toEqual([]);
});

test('in the dark theme the wizard uses the app dark ground', async ({ browser }) => {
  const page = await browser.newPage({ colorScheme: 'dark' });
  await page.goto('/distro-forge-web/#wizard');
  expect(await wizardBg(page)).toBe('rgb(22, 27, 34)');
});
```

`packagesTitleEn` and `baseTitleEs` are read from the snapshot JSON in the test, not typed in.

- [ ] **Step 2:** Run them. Expected: FAIL (element missing).
- [ ] **Step 3:** Implement the element and the Astro wrapper.
- [ ] **Step 4:** Run them. Expected: PASS. `pnpm check` green.
- [ ] **Step 5:** Commit `feat: add the wizard simulation from the app's real screens`.

---

### Task 5: Comparison facts, verified

**Files:**
- Create: `src/data/compare.ts`
- Test: `tests/unit/compare.test.ts`

**Interfaces:**
- Produces: `export const tools: Tool[]` with `Tool = { id: string, name: string, url: string, startsFrom: Cell, interface: Cell, needsRoot: Cell, bootCheck: Cell, builds: Cell }`, `Cell = { en: string, es: string, source: string }`; the first tool is Distro Forge (sources: `<app>` README sections).

- [ ] **Step 1:** For live-build by hand, Cubic, penguins-eggs and mkosi, read each project's own documentation page (one web read per source) and fill each cell with what the page says; a cell whose source does not state it is left out of the table, and a tool with two or more unknown cells is dropped. Show the filled table to the maintainer in chat before Step 2.
- [ ] **Step 2: Write the test:** every `Cell.source` is an `https://` URL on the tool's own domain or its repository; every tool has both languages for every cell.
- [ ] **Step 3:** Run `pnpm test tests/unit/compare.test.ts`. Expected: PASS. Commit `feat: add the comparison data with its sources`.

---

### Task 6: Landing page

**Files:**
- Create: `public/assets/…` (copy of `<skill>/assets` minus what the page does not use, plus `LICENSE-taste-skill`), `src/i18n/landing.ts`, `src/components/site/Nav.astro`, `src/components/site/Footer.astro`, `src/components/landing/{Hero,Checks,How,Video,Times,Desktops,Compare,Install,Faq,Close}.astro`, `src/layouts/Landing.astro`
- Modify: `src/pages/index.astro`, `src/pages/es/index.astro`
- Test: `tests/e2e/landing.spec.ts`, `tests/unit/landing-i18n.test.ts`

**Interfaces:**
- Consumes: Tasks 2, 4 and 5.
- Produces: `landing.ts` exports `landing: Record<'en' | 'es', LandingCopy>`; `LandingCopy` holds every string of the page, keyed by section. The English values are the spec's draft copy word for word; Spanish values say the same facts.

- [ ] **Step 1:** Read `<skill>/references/copy.md`, `copy-voice.md`, `system.md`, `layout-v4.md`, `sections.md`, and the recipes in `sections-library.md` for `app-frame`, `features-2x2`, `comparison-table`, `steps` and `faq`, plus `moments.md` for `counter-rolls` and `line-carries-colour`, `effects-usage.md` for `fluted-glass`, `diagrams.md` and `cards.md`. Arm the gate from the project folder: `node <skill>/scripts/gate.mjs --start dist/index.html --root dist --kind software --category "Debian live ISO builder" --primary "Install Distro Forge"`.
- [ ] **Step 2: Write the failing tests:**

```ts
test('the landing copy has the same keys in both languages', () => {
  expect(keysDeep(landing.es)).toEqual(keysDeep(landing.en));
});

test('the main action reads the same in nav, hero and close, and nowhere else', async ({ page }) => {
  await page.goto('/distro-forge-web/');
  await expect(page.getByRole('link', { name: 'Install Distro Forge' })).toHaveCount(3);
});

test('with JavaScript off every section heading and the first wizard step are visible', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto('/distro-forge-web/');
  for (const h of sectionHeadingsEn) await expect(page.getByRole('heading', { name: h })).toBeVisible();
});

test('under reduced motion nothing stays hidden', async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.goto('/distro-forge-web/');
  expect(await hiddenTextNodes(page)).toEqual([]);
});
```

- [ ] **Step 3:** Run them. Expected: FAIL.
- [ ] **Step 4:** Build the sections in the spec's order with the dealt parts (hero `collage` with `fluted-glass`, `nav-mega`, `footer-dark`, `close-type`, `surface-pairs`, `pill`, moments `counter-rolls` in `#times` and `line-carries-colour` into `#how`), the app's tokens replacing the kit's `:root` block, `<html data-type="software">` and the metas the kit requires. Hero window: `<df-wizard mode="static" step="desktop">`; result card: the file `distro-forge-amd64.iso`, 3.2 GB, and three steps built in Podman, booted in QEMU, ready to download. The `#video` and `#desktops` sections hold their client slots (stand-in poster frames from the wizard snapshots) until Task 10.
- [ ] **Step 5:** Run them. Expected: PASS. Then, in order, fixing every FAIL before the next: `node <skill>/scripts/copy-lint.mjs dist/index.html --kind software` and on `dist/es/index.html`; `consistency.mjs` and `check.mjs` at 1440, 1024, 820, 768, 390 with `--root dist`; screenshots at those widths read against the kit's checklist; `gate.mjs dist/index.html`. Expected: `GATE: PASS` or `GATE: OPEN`, every waiver written in `.taste-skill/waivers.json` with its reason and kept for the report.
- [ ] **Step 6:** `pnpm check` green. Commit per section group: `feat: add the landing hero and wizard section`, `feat: add the checks, pipeline and build-time sections`, `feat: add the comparison, install, questions and close`.

---

### Task 7: Header and footer on docs and news

**Files:**
- Create: `src/components/starlight/Header.astro`, `src/components/starlight/Footer.astro`
- Modify: `astro.config.mjs` (`components`)
- Test: `tests/e2e/chrome.spec.ts`

**Interfaces:**
- Consumes: `Nav.astro` and `Footer.astro` strings from `landing.ts`; Starlight's `Search`, `ThemeSelect` and `LanguageSelect` components inside the header.

- [ ] **Step 1: Write the failing tests:** the docs header shows the logo, the same nav words as the landing page and the main action; the language picker on `/docs/install/` leads to `/es/docs/install/`; the footer of a docs page holds the license line.
- [ ] **Step 2:** Run. Expected: FAIL. **Step 3:** Implement the overrides with the landing nav's look. **Step 4:** Run. Expected: PASS; `pnpm check` green.
- [ ] **Step 5:** Commit `feat: give the docs the landing page's header and footer`.

---

### Task 8: Documentation

**Files:**
- Create under `src/content/docs/docs/` and `src/content/docs/es/docs/`: `install.md`, `update.md`, `first-build.md`, `packages-and-firmware.md`, `appearance.md`, `first-boot-scripts.md`, `builds-and-files.md`, `blueprint.md`, `boot-test.md`, `system-check.md`, `troubleshooting.md`, `security.md`, `license.md`
- Modify: `astro.config.mjs` (sidebar groups Start, Guides, Reference, Help, in the spec's order)
- Test: the Task 1 crawler tests cover it

- [ ] **Step 1:** Write each page from the named sources in `<app>`: `README.md` (install, start, variables, files, status, live user, license), `packages/core/README.md` (Blueprint fields and their rules), `packages/tester/README.md` (boot test), `packages/server/README.md` (system check and its fixes), `CHANGELOG.md` (troubleshooting entries that came from real bugs). Wizard screenshots come from `<app>/docs/media/<locale>/`. Nothing the app does not do.
- [ ] **Step 2:** Run `pnpm build && pnpm test:e2e tests/e2e/links.spec.ts`. Expected: PASS (every page has its twin and every link lands).
- [ ] **Step 3:** Commit one group at a time: `docs: add the start guides`, `docs: add the guides`, `docs: add the reference`, `docs: add the help pages`.

---

### Task 9: News from GitHub releases

**Files:**
- Create: `src/lib/releases.ts`, `src/pages/news/index.astro`, `src/pages/news/[tag].astro`, `src/pages/es/news/index.astro`, `src/pages/es/news/[tag].astro`, `tests/fixtures/releases.json`
- Test: `tests/unit/releases.test.ts`, `tests/e2e/news.spec.ts`

**Interfaces:**
- Produces: `fetchReleases(repo: string, token?: string, fetchImpl: typeof fetch = fetch): Promise<Release[]>` (`Release = { tag: string, name: string, publishedAt: string, body: string, url: string }`, newest first, drafts and pre-releases left out); throws `Error('GitHub releases API: <status> <statusText>')` on any non-200. `splitNotes(body: string): { en: string, es: string | undefined }`, splitting on the level-2 headings `## English` and `## Español`; with no such headings `en` is the whole body and `es` is undefined. `loadReleases()`: uses `RELEASES_FILE` when set (tests and local builds), else `fetchReleases('IzanVil/distro-forge', process.env.GITHUB_TOKEN)`.
- Pages use Starlight's `StarlightPage` component; a Spanish page whose release has no Spanish part shows the English notes in an element with `lang="en"`.

- [ ] **Step 1: Write the failing tests:**

```ts
test('splits a bilingual body', () => {
  expect(splitNotes('## English\n\nFixed X.\n\n## Español\n\nArreglado X.\n')).toEqual({ en: 'Fixed X.', es: 'Arreglado X.' });
});
test('keeps a body without markers whole', () => {
  expect(splitNotes('### Fixed\n\n- X')).toEqual({ en: '### Fixed\n\n- X', es: undefined });
});
test('fails loudly when the API answers 403', async () => {
  await expect(fetchReleases('IzanVil/distro-forge', undefined, fakeFetch(403, 'rate limit exceeded'))).rejects.toThrow('GitHub releases API: 403');
});
test('leaves out drafts and pre-releases and sorts newest first', async () => {
  const fetchImpl = fakeFetch(200, [rel('v0.2.2', '2026-12-06'), rel('v0.3.0-rc.1', '2026-12-10', { prerelease: true }), rel('v0.2.3', '2026-12-07'), rel('v0.2.4', '2026-12-09', { draft: true })]);
  expect((await fetchReleases('IzanVil/distro-forge', undefined, fetchImpl)).map((r) => r.tag)).toEqual(['v0.2.3', 'v0.2.2']);
});
```

E2E: `/news/` lists the fixture's tags newest first; `/es/news/v0.2.3/` shows the Spanish part; a fixture release without markers renders inside `[lang="en"]` on its Spanish page.

- [ ] **Step 2:** Run. Expected: FAIL. **Step 3:** Implement. **Step 4:** Run with `RELEASES_FILE=tests/fixtures/releases.json`. Expected: PASS; `pnpm check` green.
- [ ] **Step 5:** Commit `feat: add news pages built from the GitHub releases`.

---

### Task 10: Real media: desktops and the build video

**Files:**
- Create: `scripts/boot-shots.ts`, `scripts/make-video.sh`, `public/media/desktops/{kde,gnome,xfce}-{1440,720}.webp`, `public/media/video/build-{1280,720}.{webm,mp4}`, `public/media/video/poster-{1280,720}.webp`
- Modify: `src/components/landing/Video.astro`, `src/components/landing/Desktops.astro`

**Interfaces:**
- `boot-shots.ts <iso> <out-prefix> <seconds>`: starts `qemu-system-x86_64 -enable-kvm -cpu host -m 4096 -smp 4 -cdrom <iso> -display none -qmp unix:…` and saves a `screendump` PNG every second for `<seconds>`, then stops QEMU.

- [ ] **Step 1:** Start the real app (`pnpm start` in `<app>` on `master`) and build three images through its API from the default Blueprint with `desktop.environment` set to `kde`, `gnome` and `xfce` (display managers sddm, gdm3, lightdm). Record the KDE run in the real interface with Playwright video (wizard, start, progress, done). Expected: three ISOs, each with its boot test passed.
- [ ] **Step 2:** `boot-shots.ts` on each ISO until its desktop is on screen; keep the first frame showing the finished desktop; convert to WebP at 1440 and 720 wide. Keep the KDE frame sequence for the video's boot part.
- [ ] **Step 3:** `make-video.sh`: the interface recording with the build phase sped up so the whole video lasts under 60 s, then the KDE boot frames; H.264 MP4 and VP9 WebM at 1280 and 720 wide, no audio; a poster from the last frame. Expected: four video files under 6 MB each.
- [ ] **Step 4:** Put the files in the `#video` slot (muted, `playsinline`, poster, a pause button, `<source>` per size with `media`) and the `#desktops` trio. Delete the three ISOs through the app's API; the package cache stays. Stop the app.
- [ ] **Step 5:** Rerun Task 6's checks and gate. Expected: `GATE: PASS` or `GATE: OPEN`. Commit `feat: add the build video and real desktop screenshots`.

---

### Task 11: Icons, 404, share image and the final review

**Files:**
- Create: `public/media/icons/…` (from `icons.mjs scan`), `src/pages/404.astro`, `public/share.jpg`
- Test: `tests/e2e/notfound.spec.ts`

- [ ] **Step 1:** `node <skill>/scripts/icons.mjs scan dist/index.html --out public/media/icons --colour` for the Debian, Fedora, Ubuntu, Podman, QEMU, KDE, GNOME and Xfce icons; the trademark line in the footer.
- [ ] **Step 2: Write the failing test:** an unknown path under `/distro-forge-web/` and under `/distro-forge-web/es/` answers with the 404 page in that language, with links to the landing page and the docs. Run, see it fail, implement, see it pass.
- [ ] **Step 3:** Share image from `shoot.mjs` of the hero as `public/share.jpg`; `og:image` and `twitter:card` on every page.
- [ ] **Step 4:** Review the UI code with the `web-design-guidelines` skill on `src/**/*.astro` and `src/wizard/*.ts`; fix every finding or note why it stays. `perf.mjs` with no FAIL row. Final `gate.mjs dist/index.html`.
- [ ] **Step 5:** `pnpm check` green. Commit `feat: add icons, the 404 page and the share image`, then `fix: …` per review finding.

---

### Task 12: Publishing and the release dispatch

**Files:**
- Create: `.github/workflows/deploy.yml`; `<app>/.github/workflows/notify-site.yml`
- Modify: `README.md` (the token setup), `<app>/CONTRIBUTING.md` (release notes in both languages)

- [ ] **Step 1:** `deploy.yml`: on push to `main`, `workflow_dispatch` and `repository_dispatch` with `types: [distro-forge-release]`; `permissions: contents: read, pages: write, id-token: write`; install, `pnpm build` with `GITHUB_TOKEN` for the releases API, `actions/upload-pages-artifact`, `actions/deploy-pages`.
- [ ] **Step 2:** `notify-site.yml` in `<app>`: on `release: published`, `gh api repos/IzanVil/distro-forge-web/dispatches -f event_type=distro-forge-release` with `GH_TOKEN: ${{ secrets.SITE_DISPATCH_TOKEN }}`; when the secret is empty the job prints that it is missing and succeeds. README of the website: how to create the fine-grained token (only `IzanVil/distro-forge-web`, Contents read and write) and save it as `SITE_DISPATCH_TOKEN` in `distro-forge`.
- [ ] **Step 3:** Ask the maintainer for OK, then: create the public repository `IzanVil/distro-forge-web` with the spec's description, push `main`, enable Pages with GitHub Actions as the source. Expected: the deploy run succeeds and `https://izanvil.github.io/distro-forge-web/` and `/es/` answer 200.
- [ ] **Step 4:** Ask for OK, then add the Spanish part to the bodies of releases v0.1.0 to v0.2.3 (`## English` / `## Español`), and push the `<app>` branch with the capture script, the notify workflow and the CONTRIBUTING change. Then trigger `deploy.yml` by hand. Expected: `/es/news/v0.2.3/` shows Spanish notes.
- [ ] **Step 5:** Tell the maintainer the token steps; once the secret exists, the next release triggers the deploy by itself.
