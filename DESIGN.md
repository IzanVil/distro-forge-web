# DESIGN.md — Distro Forge website

The website of Distro Forge, a web app that builds Debian live ISOs on your own computer. It shares its look with the app itself (`distro-forge/packages/web/src/styles/tokens.css`), so a visitor who opens the app after the website sees the same product.

## 1. Visual theme and atmosphere

A precise tool page, light by default and dark when the system asks for it, like the app. Grey-blue grounds, one blue accent, and the temper colours of steel (straw, bronze, peacock, blue) kept for the logo ring and one accent line. The product carries the page: the wizard's real interface, real boot screenshots of the images it builds, and a diagram of the build pipeline. No stock photographs, no people at screens, no mood imagery.

## 2. Colour palette and roles

Taken from the app's tokens. Light and dark values follow `prefers-color-scheme`, with a theme switch in the header.

| Role | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#e7eaee` | `#161b22` | page ground |
| `--surface` | `#f7f8fa` | `#1d232c` | cards, the surface band |
| `--surface-raised` | `#ffffff` | `#232a35` | app window, raised panels |
| `--sunken` | `#dde2e8` | `#11151b` | wells, code backgrounds behind panels |
| `--ink` | `#161b22` | `#e3e7ed` | text, headings |
| `--ink-muted` | `#536072` | `#9aa5b5` | secondary text |
| `--line` | `#cbd2da` | `#2b3340` | borders, table rules |
| `--accent` | `#2b56a8` | `#8eaef0` | links, the main button, focus |
| `--accent-hover` | `#21468e` | `#a9c2f5` | hover |
| `--accent-soft` | `#dbe4f5` | `#24314a` | selected rows, soft fills |
| `--on-accent` | `#ffffff` | `#0d1626` | text on the accent |
| `--success` | `#2a7448` | `#74c995` | passed boot test, valid package |
| `--danger` | `#b42a22` | `#f08c84` | unknown package, script error |
| `--code-bg` / `--code-ink` | `#eef1f4` / `#1f2630` | `#12161c` / `#d5dbe4` | code blocks |

The temper gradient, `linear-gradient(90deg, #d8b45a, #b8753c 34%, #7b4f9e 66%, #3c63b4)`, appears only in the logo ring and in the line of the section-transition moment. It is never a background, a button or a text colour.

## 3. Typography

- **Archivo Variable** for everything that is not code: headings at weight 500 to 600, body at 400.
- **Martian Mono Variable** for code, commands, package names, file paths and figures in the build-time row.
- Both self-hosted from `@fontsource-variable/*`, as in the app. No request leaves for Google Fonts or any other font service.
- Scale (rem): 0.75, 0.8125, 0.9375, 1.125, 1.5, 2.125, 2.75, plus the hero size set by the taste kit's dealt hero (about 4rem at 1440 px).
- Sentence case everywhere. No all-caps labels.

## 4. Component styling

- **Buttons**: pill shaped (`--radius-pill`). The main button is the accent fill with `--on-accent` text; the secondary is a quiet outline. Buttons step on hover and press on click, as the taste kit's motion layer does.
- **App window**: `--surface-raised`, `--radius-lg` (16 px), a 1 px `--line` border and the app's `--shadow-raised`. Inside, the wizard's real markup and classes.
- **Cards**: `--surface`, `--radius-md` (10 px), 1 px `--line` border, no drop shadow; a linked card lifts 2 px on hover.
- **Code blocks**: Martian Mono on `--code-bg`, `--radius-sm` (6 px), a copy button.
- **Tables**: rows parted by `--line`, the Distro Forge column on `--accent-soft`.
- **Focus**: the app's ring, `0 0 0 2px var(--surface), 0 0 0 4px var(--accent)`.

## 5. Layout principles

- The landing page follows the taste kit: one section per screen at 1440 × 900, equal left and right edges on the kit's `.wrap`, a 12-column grid.
- Docs and news use Starlight's layout with the same header, colours, type and radii, so moving between the landing page and the docs keeps the same bar on top.
- Spacing from the app's scale: 4, 8, 12, 16, 24, 32, 48, 72 px.

## 6. Depth and elevation

Flat grounds. Depth comes from the ground steps (`--sunken`, `--bg`, `--surface`, `--surface-raised`) and 1 px lines, not from shadows. The only shadow is the app's `--shadow-raised` under the app window and raised panels. The hero's art frame holds the one effect, a quiet fluted-glass ground behind the app window.

## 7. Do's and don'ts

Do:
- Show the real product: the wizard's screens, the real boot of real ISOs, the real file names and commands.
- Put a figure next to its source and date (build times were measured on 2026-12-05).
- Keep every text in both English and Spanish.

Don't:
- Use violet or the temper gradient outside the logo ring and the one transition line.
- Add stock photographs, invented quotes, invented user counts or logos of users.
- Load anything from a third-party server: fonts, icons, analytics or embeds.
- Name the maintainer's hardware.

## 8. Responsive behaviour

Checked at 1440, 1024, 820, 768, 390 and 320 px wide. At 390 px everything is one column, buttons span the width and the header turns into a full-screen menu. The app window shows only the open step without its side list. The comparison table scrolls sideways inside its own frame, never the page. Every control outside running text is at least 44 px tall.

## 9. Agent prompt guide

"Build this section of the Distro Forge website with the tokens in DESIGN.md: grey-blue grounds, the blue accent `#2b56a8` (`#8eaef0` in dark), Archivo for text and Martian Mono for code, pill buttons, 10 px cards and a 16 px app window. Show the product's real interface or real output, never a stock picture. Light and dark both, English and Spanish both."
