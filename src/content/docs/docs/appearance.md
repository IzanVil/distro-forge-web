---
title: Appearance
description: Theme, icons, font and wallpaper colour, and how each desktop applies them.
---

The Appearance step sets the theme, icon theme, interface font and wallpaper colour the live session starts with. Without a desktop there is nothing to style: the system starts at a text console.

## Names Distro Forge knows

Each desktop suggests names, and for these Distro Forge installs the package that provides them, because Debian's desktops do not all ship them and an absent theme, icon set or font is silently replaced:

| Desktop | Themes | Icons | Fonts |
|---|---|---|---|
| KDE Plasma | Breeze, Breeze Dark | breeze, breeze-dark | Noto Sans, DejaVu Sans |
| GNOME | Adwaita, Adwaita-dark | Adwaita | Cantarell, DejaVu Sans, Noto Sans |
| Xfce | Adwaita, Adwaita-dark, Greybird | Adwaita, elementary-xfce, elementary-xfce-dark | DejaVu Sans, Noto Sans |

You can type any other name. The wizard then warns that it does not know which package provides it: add that package in the Packages step, or the desktop uses its default.

## How each desktop applies them

- **KDE Plasma**: the theme is a colour scheme, applied at login. Breeze is Plasma's light scheme and Breeze Dark its dark one. The wallpaper is applied at login too.
- **GNOME**: a theme whose name ends in `-dark` also turns on GNOME's dark style, which GNOME's own apps follow.
- **Xfce**: the wallpaper is applied at login on every active monitor and for every workspace. A monitor plugged in later shows Xfce's own wallpaper until the next login.

The wallpaper is a plain colour, given as `#rrggbb`.

## Welcome windows

A live system starts with a fresh home folder on every boot, so the welcome windows of KDE Plasma and GNOME would open every time. Distro Forge marks them as already seen. Both apps stay installed and can be opened from the menu.
