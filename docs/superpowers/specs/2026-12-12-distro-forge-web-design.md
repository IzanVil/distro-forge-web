# Distro Forge website — design

Date: 2026-12-12. Repository: `IzanVil/distro-forge-web`, published at `https://izanvil.github.io/distro-forge-web/`. Visual system: [`DESIGN.md`](../../../DESIGN.md).

## Intent

Distro Forge (`IzanVil/distro-forge`) is a web app that runs on your own computer and builds Debian live ISOs from choices made in a seven-step wizard, then boots each ISO in QEMU to prove that it starts. Its README explains it well, but the maintainer wants the project to have a proper home of its own, made with care, as part of giving it continuous support.

The website explains what Distro Forge does. It does not push visitors to star the repository or to sign up for anything. Someone who has understood it can go on to the install guide.

## Goals

- A visitor who knows Linux understands in one screen what Distro Forge builds, how, and what it checks.
- The real product is shown four ways: a clickable simulation of the wizard, screenshots, a video of a real build, and an animated diagram of the pipeline.
- Documentation good enough that nobody needs the README to install, use or troubleshoot Distro Forge.
- A news page per release that appears by itself when a release is published on GitHub.
- English and Spanish everywhere, light and dark both.

## Non-goals

- Downloads or a hosted version: Distro Forge runs on the visitor's computer, and the site only explains it.
- Accounts, comments, a blog, a newsletter or a gallery of user images.
- A custom domain (can be added later without changing the site).

## Anti-goals (failure even if it works)

- A page that looks like a template or like another product's site.
- Invented proof: user counts, quotes, logos of users, figures without a source.
- Any request to a third-party server from a visitor's browser: fonts, icons, analytics, embeds.
- A website that drifts away from the app's look or from what the app actually does.

## Audience

Linux users with experience: they know what a live ISO, Podman and QEMU are. Not beginners. The copy is technical and direct.

## Approaches considered

| Decision | Options | Chosen | Why |
|---|---|---|---|
| Framework | Astro; React + Vite like the app; hand-written HTML | Astro | static pages, Markdown docs, i18n, React islands where needed |
| Docs | Starlight themed like the app; fully custom docs pages | Starlight | search, sidebar, i18n and accessibility built in; the header, colours and type are overridden to match the landing page |
| News updates | dispatch from `distro-forge` on each release; daily scheduled rebuild; read releases in the browser | dispatch | appears within minutes; a schedule waits up to a day and GitHub pauses it after 60 quiet days; reading in the browser needs JavaScript and hides the notes from search engines |
| Main button | install guide; GitHub; the video | install guide | the natural next step for someone who understood the page, and it stays on the site |
| Hosting | GitHub Pages without a domain; with a domain; Cloudflare Pages or Netlify | GitHub Pages, no domain | free, no new account |

## Site map

- `/` and `/es/`: the landing page.
- `/docs/…` and `/es/docs/…`: Starlight documentation.
- `/news/` and `/es/news/`: the list of releases; `/news/<tag>/` and `/es/news/<tag>/`: one page per release.
- `/404.html`.

English is the default at the root; Spanish lives under `/es/`. The language switch keeps the visitor on the same page.

## Landing page

Built with the Taste Skill kit (`design-taste-frontend` 2.5.1): kind **software** (page type software, site-kind software). The kit's `system.css`, `system.js` and motion layer are copied into `public/assets` under their MIT license and used as plain files; Astro components take the kit's markup and classes.

**Deal** (from the kit's dealers, history in `.taste-skill/`):

- Hero: `collage`. Text on the left five columns; on the right six columns the app window on a lit ground, cut by the frame's right and bottom edges, with one small card over its lower-left corner.
- Effect: `fluted-glass`, a quiet ground in the hero's art frame behind the app window.
- Moments: `counter-rolls` (the build-time figures roll once when they come on screen) and `line-carries-colour` (entering the "how it works" section on the surface ground, the line in the temper gradient).
- Nav `nav-mega`, footer `footer-dark`, close `close-type`, rhythm `surface-pairs`, buttons `pill`.
- Mark: the app's own ring logo (`favicon.svg`), not a kit mark.
- Palette, type and radii: the app's own (see DESIGN.md), not a kit palette or pairing. Ruling: the maintainer chose the app's look, so its tokens replace the kit's `:root` block, and Archivo with Martian Mono replace the kit's pairings, self-hosted.

**Voice**: technical-dry. Exact, not cold. "You" for what the user gets, Distro Forge as the subject of feature lines, sentences of 8 to 16 words, no humour outside the FAQ's tone, house words taken from the app (Blueprint, wizard, build, boot test, live-build, Podman, QEMU). One admission on the page: only Debian, only 64-bit PCs, live systems only.

**Sections**, one per screen at 1440 × 900, draft copy in English (Spanish translated with the same facts):

1. **Hero** (1 screen). h1 "Custom Debian live ISOs, built and boot-tested". Sub-line: "Choose a desktop, packages and settings in a seven-step wizard. Distro Forge writes the live-build files, builds the image in rootless Podman and boots it in QEMU." Buttons: **Install Distro Forge** (main, to `/docs/install/`) and **Watch a build** (to `#video`). Hard fact under the buttons: "A KDE Plasma image takes 16 minutes with a warm cache, boot test included.¹" Picture: the wizard open on Desktop (KDE Plasma, GNOME, Xfce, No desktop); the small card shows `distro-forge-amd64.iso`, 3.2 GB, and three steps arriving in a loop: built in Podman, booted in QEMU, ready to download.
2. **Wizard** `#wizard` (2 screens, the `app-frame`). h2 "The wizard, from Debian release to review". Line: "Seven steps: Base, Desktop, Packages, Appearance, System, Scripts and Review. Each change updates the live-build files that the review shows." Picture: a clickable simulation of the wizard, the step list beside the open step, built as live HTML from the app's real screens and texts. Nothing is sent anywhere and nothing is built.
3. **Checks** `#checks` (1 screen, `features-2x2`). h2 "Mistakes caught before the build starts". Line: "A misspelt package stops live-build halfway through. Distro Forge checks names, scripts and firmware while you are still choosing." Cards: "Checks every package name" (the search reads the Debian archive index of your release and flags a name that does not exist), "Lints first-boot scripts" (ShellCheck reads each script before it goes into the image), "Adds firmware for real hardware" (Wi-Fi, graphics and sound firmware from `non-free-firmware`, unless you untick it), "Shows the files it will write" (`auto/config`, package lists and hooks, updated as you change them). Each card holds a fragment of the real interface.
4. **How it works** `#how` (1 screen, surface ground, the `line-carries-colour` moment). h2 "From Blueprint to booted ISO". Line: "Your choices are saved as a Blueprint. Distro Forge turns it into live-build files, runs live-build in a rootless Podman container and starts the ISO in QEMU without a window." Picture: the animated diagram, pulses running along Blueprint → live-build files → Podman (with the package cache shared between builds of a release) → ISO → QEMU boot test → download. One line under it: the test passes when the live system reaches `multi-user.target` and prints a marker on the serial console.
5. **Video** `#video` (1 screen). h2 "A KDE Plasma build, start to finish". Line: "Recorded on Fedora and sped up: the wizard, the build log and the first boot in QEMU." Picture: a real `<video>`, muted, with a poster, a pause button, and separate desktop and phone files.
6. **Build times** `#times` (1 screen, the `counter-rolls` moment). h2 "Build times, measured". Figures in sentences with their units: 5 minutes for a minimal image without a desktop, 16 minutes for the default KDE Plasma image, ISOs of 945 MB and 3.2 GB. Footnote ¹: measured on 2026-12-05 on Fedora with KVM and a warm package cache, non-free firmware included; the first build with an empty cache takes longer.
7. **Desktops** `#desktops` (1 screen). h2 "KDE Plasma, GNOME, Xfce or no desktop". Line: "Each desktop comes with its display manager. These are the live systems as they first start." Picture: three real screenshots of the desktops, taken from ISOs built by Distro Forge and booted in QEMU.
8. **Comparison** `#compare` (1 screen, `comparison-table`). h2 "Other ways to make a live ISO". Line: "Distro Forge builds a new image from Debian packages. Other tools change an existing ISO or copy the system you are running." Columns: Distro Forge, live-build by hand, Cubic, penguins-eggs, mkosi. Rows: starts from, interface, needs root, checks that the image boots, systems it builds. Every cell is checked against each tool's own documentation before it goes on the page; a tool whose facts cannot be confirmed leaves the table.
9. **Install** `#install` (1 screen, steps). h2 "Install on Fedora or Ubuntu 26.04". Line: "Distro Forge needs Node.js 22.18, pnpm 10, Podman, QEMU 9.1, KVM, ShellCheck and 20 GB of free space." The four commands (`git clone`, `cd`, `pnpm install`, `pnpm start`) in a code block with a copy button. Real icons of Fedora, Ubuntu, Debian, Podman and QEMU, local files.
10. **FAQ** `#faq` (1 screen). h2 "Questions about Distro Forge". Install to disk (no, live systems in version 1); the live user's password (`live`, with `sudo` and no password, as in Debian's live images; change it if you add an SSH server); Ubuntu 24.04 (no: QEMU 8.2 and Node.js 18); other bases or ARM (no, Debian on amd64); where the ISOs are kept (`~/.local/share/distro-forge/jobs`, and a download button on the build page); the license (GNU GPL version 3, and the ISOs you build are yours).
11. **Close and footer**. Close: h2 "Your own Debian live ISO", line "One command starts Distro Forge in your browser.", the big **Install Distro Forge** button. Dark footer: Docs, News, GitHub, License; language and theme; "© 2026 Izan Vilchez Alcantara. Distro Forge is free software under the GNU GPL version 3."; "Product names and logos are trademarks of their owners."; footnote ¹.

The main action reads **Install Distro Forge** (Spanish: **Instalar Distro Forge**) in the nav, the hero and the close, and nowhere else.

## Documentation (Starlight)

Written from the README, the package READMEs and the CHANGELOG of `distro-forge`; nothing the app does not do. English and Spanish.

- **Start**: Install (requirements on Fedora and Ubuntu 26.04, starting, `DISTRO_FORGE_PORT` and `DISTRO_FORGE_DATA`), Update (`git pull`, `pnpm install`, `pnpm start`), Your first build (the seven steps).
- **Guides**: Packages and firmware, Appearance, First-boot scripts, Builds and files (where they are kept, downloading, deleting, `podman unshare rm -rf`).
- **Reference**: Blueprint fields and their rules, The boot test, The system check and its fixes.
- **Help**: Troubleshooting, Security notes (listens only on 127.0.0.1; the live user's password and `sudo`), License.

## News

- Built at deploy time from the GitHub Releases API for `IzanVil/distro-forge`, using the workflow's token.
- `/news/` lists every release, newest first; `/news/<tag>/` renders its notes.
- Release notes are written in both languages from now on: the body of each GitHub release holds a `## English` part and a `## Español` part, and each language of the site shows its own part. A release whose body has no such parts shows the whole body on both languages, marked `lang="en"`. The releases already published (0.1.0 to 0.2.3) get their Spanish part added once, with the maintainer's OK given on 2026-12-12.
- The deploy workflow of this repository runs on push to `main`, on `workflow_dispatch` and on `repository_dispatch` of type `distro-forge-release`.
- A small workflow in `distro-forge`, on `release: published`, sends that dispatch. It needs a fine-grained token, limited to `IzanVil/distro-forge-web` with permission to write its contents, stored in `distro-forge` as the secret `SITE_DISPATCH_TOKEN`. The maintainer creates the token; the docs of this repository say how.

## Media

- **Wizard screenshots and the simulation's content**: from the app's real interface, both languages and both themes, driven by Playwright like `pnpm capture:readme` in `distro-forge`.
- **Video**: the real interface recorded with Playwright, then a real KDE Plasma ISO built by Distro Forge and booted in QEMU, joined and sped up with ffmpeg; WebM and MP4; a poster frame.
- **Desktop screenshots**: real KDE Plasma, GNOME and Xfce ISOs built by Distro Forge and booted in QEMU. The maintainer approved these three real builds (about an hour and several GB of Debian packages, since the package cache was emptied on 2026-12-08); the ISOs are deleted once the media is made, and the package cache stays.
- **Icons**: real icons of Debian, Fedora, Ubuntu, Podman, QEMU and the desktops, saved as local files by the kit's `icons.mjs`, with the trademark line in the footer.

## Technology

- Astro (latest stable when the build starts) with `@astrojs/starlight`, `base: '/distro-forge-web'`, `site: 'https://izanvil.github.io'`, i18n with English at the root and Spanish under `/es/`.
- The wizard simulation as one React island; everything else static.
- Fonts from `@fontsource-variable/archivo` and `@fontsource-variable/martian-mono`.
- pnpm, Node.js 22, the same versions as `distro-forge` where they overlap (Playwright 1.65).
- No analytics, no cookies, no third-party requests.

## Quality

- Playwright tests: every link lands, the language switch keeps the page, the theme switch works, the wizard simulation answers clicks and the keyboard, reduced motion leaves everything visible, and the 404 page.
- Unit tests for turning release data into news pages.
- The Taste Skill's checks and gate on the built landing page (`--start dist/index.html --root dist`), at 1440, 1024, 820, 768, 390 and 320.
- A review of the UI code with Vercel's `web-design-guidelines`.
- `npx playwright cli` from Playwright 1.65 for looking at pages while building.
- CI on every push and pull request: build, type check, tests.

## License

The repository is under the GNU GPL version 3 (`GPL-3.0-only`) with the same additional terms as Distro Forge's `NOTICE`: attribution, no passing off as the original, and no rights to the name or logo. The Taste Skill kit files inside `public/assets` keep their MIT license, with its text beside them.

## Constraints

- Code without comments; commits without any AI attribution; one change per commit; docs and code in English.
- Never name the maintainer's laptop brand or model.
- The maintainer's email is never written into the site.
- Pushing, creating the GitHub repository and turning on GitHub Pages wait for the maintainer's OK.

## Left to the builder

- The exact markup of each section, within the kit's recipes and DESIGN.md.
- Which wizard states the simulation shows in each step, as long as they are real states of the app.
- The Starlight overrides needed for the shared header.
- The order of the docs pages inside each group.
