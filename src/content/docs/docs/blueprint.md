---
title: The Blueprint
description: Every setting of a distro, its rules and its default.
---

A Blueprint is the description of one distro: everything you choose in the wizard. Distro Forge checks it before every build and turns it into live-build files. Each build keeps its Blueprint in `jobs/<build id>/job.json` inside the data folder. To keep one as a file or share it, see [Recipes](../recipes/).

## Fields

| Field | Rules | Default |
|---|---|---|
| `name` | 1 to 64 characters. Names the ISO file. | `Distro Forge` |
| `base.release` | A Debian release: `trixie`, `forky` or `bookworm`. | `trixie` |
| `base.arch` | `amd64` only. | `amd64` |
| `base.mirror` | An http or https address. | `http://deb.debian.org/debian` |
| `base.nonFreeFirmware` | Adds Debian's `non-free-firmware` area. | on |
| `desktop.environment` | `kde`, `gnome`, `xfce` or `none`. | `kde` |
| `desktop.displayManager` | `sddm`, `gdm3`, `lightdm` or `none`; `none` without a desktop. | `sddm` |
| `packages.add`, `packages.remove` | Debian package names that exist in the release; never the same name in both. | empty |
| `appearance.theme`, `appearance.icons`, `appearance.font` | Letters, digits, spaces and `. _ + -`, up to 64 characters. | `Breeze`, `breeze-dark`, `Noto Sans` |
| `appearance.wallpaperColor` | A colour as `#rrggbb`. | `#1e1e2e` |
| `system.hostname` | Lowercase letters, digits and hyphens, dot-separated, up to 63 characters. | `forge` |
| `system.liveUser` | Lowercase letters, digits, `_` and `-`, starting with a letter, up to 32 characters. Never `root`, nor an account or group every Debian system has, such as `www-data`, `staff` or `video`. | `user` |
| `system.timezone` | A time zone of Debian's `tzdata`, such as `Europe/Madrid`. | `UTC` |
| `system.keyboard` | A keyboard layout of Debian's `xkb-data`, such as `es`. | `us` |
| `system.locale` | A locale Debian supports, such as `es_ES.UTF-8`. | `en_US.UTF-8` |
| `firstBoot.scripts` | Scripts in order, each with a name of lowercase letters, digits, `_` and `-`, and up to 100,000 characters. | none |

## Why the system values are strict

The live system replaces an unknown time zone, keyboard layout or locale without saying so: a misspelt time zone becomes UTC and an unknown locale leaves the system in `C`. So Distro Forge accepts only values from Debian's own lists.

The live user is checked twice. A name Debian already uses is refused in the wizard, and the build stops if a package installed into the image creates an account or a group with that name, such as `sddm` or `lightdm`, because live-config would then create no live user.

## What it becomes

The **Generated files** panel in the wizard shows the live-build files for the current Blueprint: `auto/config` with the release, mirror and boot settings, the package lists, the hooks that set the time zone and the login screen, the appearance files and the first-boot scripts. Without a desktop the tree has eight files.
