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

## License

The website is free software under the [GNU General Public License, version 3](LICENSE), with the additional terms in [NOTICE](NOTICE): a modified version keeps the line "Based on the Distro Forge website by Izan Vilchez Alcantara", says that it is not the original, and cannot be called Distro Forge. The files in `public/assets` that come from Taste Skill keep their MIT license.
