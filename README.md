# Distro Forge website

The website of [Distro Forge](https://github.com/IzanVil/distro-forge), published at <https://izanvil.github.io/distro-forge-web/>: what Distro Forge does, its documentation and the news of each release, in English and Spanish.

## Working on it

It needs Node.js 22.23.4 or newer and pnpm 10.

| Command | What it does |
|---|---|
| `pnpm install` | Installs the dependencies |
| `pnpm dev` | Serves the site with live reload |
| `pnpm build` | Builds the site into `dist/` |
| `pnpm check` | Builds, type-checks and runs every test, including the browser tests against the built site |

The browser tests need Playwright's Chromium: `pnpm exec playwright install --only-shell chromium`.

## Publishing

Every push to `main` builds the site, runs `pnpm check` and publishes it to GitHub Pages. The news pages read the releases of `IzanVil/distro-forge` at build time, so the site is rebuilt when a release is published there too: the `Notify the website` workflow of `distro-forge` sends a `distro-forge-release` event that starts the deploy. It needs a token, made once:

1. On GitHub, open Settings, Developer settings, Personal access tokens, Fine-grained tokens, and choose Generate new token.
2. Under Repository access choose Only select repositories and pick `IzanVil/distro-forge-web`.
3. Under Permissions, set Contents to Read and write. Nothing else is needed.
4. Pick an expiry date, generate the token and copy it.
5. In `IzanVil/distro-forge`, open Settings, Secrets and variables, Actions, and add a repository secret named `SITE_DISPATCH_TOKEN` with the token as its value.

Without the secret the workflow says so and succeeds, and the news pages update on the next push to `main` or a run of `Deploy` started by hand. When the token expires, make a new one and replace the secret.

The recipe gallery reads `recipes/` of `IzanVil/distro-forge` at build time, all at one commit. It shows only the recipes with a boot test in `manifest.json`, and the build fails when a recipe is not the one that was tested. Set `RECIPES_DIR` to read them from a local folder instead; `pnpm check` uses the copies in `tests/fixtures/recipes`.

Release notes are written in two parts, `## English` and then `## Español`; the site shows each part in its language, and the English notes with a note on Spanish pages when a release has no Spanish part.

## Security

The `Audit` workflow runs `pnpm audit --audit-level high` every Monday and fails when a dependency has a high or critical vulnerability, so the maintainer gets an email.

## License

The website is free software under the [GNU General Public License, version 3](LICENSE), with the additional terms in [NOTICE](NOTICE): a modified version keeps the line "Based on the Distro Forge website by Izan Vilchez Alcantara", says that it is not the original, and cannot be called Distro Forge. The files in `public/assets` that come from Taste Skill keep their MIT license.
