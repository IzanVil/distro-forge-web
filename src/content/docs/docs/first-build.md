---
title: Your first build
description: The seven steps of the wizard, from the Debian release to a downloaded ISO.
---

The wizard has seven steps: Base, Desktop, Packages, Appearance, System, Scripts and Review. Every step shows, on the right, the live-build files your choices produce under **Generated files**, updated as you edit. The wizard keeps your choices as a draft in this browser, so reloading the page does not lose them.

## Before you start: the system check

![The system check with every item ready](../../../assets/docs/en/1-doctor.png)

Distro Forge opens on the system check. Building stays off until every item passes; each failing item shows the command that fixes it. See [the system check](../system-check/).

## 1. Base

![The Base step](../../../assets/docs/en/2-base.png)

To start from a ready-made design, choose **Import recipe** or drop the file on the box. It fills in every step. See [recipes](../recipes/).

- **Name**: shown on the build screen and used for the ISO file name.
- **Debian release**: Debian 13 trixie, the current stable release and the default; Debian 14 forky, testing, with newer software that changes from day to day; or Debian 12 bookworm, the previous stable release.
- **Architecture**: amd64, 64-bit PCs. It is the only one in this version.
- **Mirror**: where packages are downloaded from. `deb.debian.org` picks a nearby server.
- **Include non-free firmware**: ticked by default. Many Wi-Fi, graphics and sound cards only work with firmware that Debian keeps outside `main`. It adds about 500 MB to the ISO. See [packages and firmware](../packages-and-firmware/).

## 2. Desktop

![The Desktop step](../../../assets/docs/en/3-desktop.png)

Choose KDE Plasma, GNOME, Xfce or no desktop, and the login screen that starts it: SDDM, made for KDE Plasma; GDM, made for GNOME; LightDM, which works with any desktop; or none, to start at a text console and launch the desktop by hand. Without a desktop the system boots to a text console: it is the smallest image and the fastest build.

## 3. Packages

![The Packages step](../../../assets/docs/en/4-packages.png)

Search the Debian archive of the release you chose, add software and remove packages you do not want. Names that do not exist, virtual names and packages Debian will not remove are refused before anything is built. See [packages and firmware](../packages-and-firmware/).

## 4. Appearance

![The Appearance step](../../../assets/docs/en/5-appearance.png)

Set the theme, icons, font and wallpaper colour that the live session starts with. See [appearance](../appearance/).

## 5. System

![The System step](../../../assets/docs/en/6-system.png)

- **Hostname**: the machine's name on the network. The default is `forge`.
- **Live user**: the account the live session logs in with. The default is `user`.
- **Time zone**, **keyboard layout** and **language and region**: for example `Europe/Madrid`, `es` and `es_ES.UTF-8`. The defaults are `UTC`, `us` and `en_US.UTF-8`.

Each value is checked against Debian's own lists, because the live system would silently replace an unknown one. See [the Blueprint](../blueprint/) for the exact rules.

## 6. Scripts

![The Scripts step](../../../assets/docs/en/7-scripts.png)

Shell scripts that run as root, in order, when the live system starts. ShellCheck checks each one before the build starts. See [first-boot scripts](../first-boot-scripts/).

## 7. Review

![The Review step](../../../assets/docs/en/8-review.png)

Check your choices; each part has an **Edit** link back to its step. **Build ISO** starts the build. It stays off while the system check fails or while a choice needs fixing, and the page lists what to fix with a link to its step.

**Export recipe** saves the design as a file, to keep it or share it. See [recipes](../recipes/).

## While it builds

![A build in progress](../../../assets/docs/en/9-progress.png)

The build page shows its phases (Queued, Configure, Build, Boot test, Ready) and the live-build log as it is written. Building the image is the longest part. You can close the tab: the build keeps running on this computer and its page keeps the progress. **Cancel build** stops it; packages already downloaded stay in the cache.

## When it is ready

![A finished build with its boot test passed](../../../assets/docs/en/10-done.png)

The ISO is ready when it has passed its [boot test](../boot-test/). **Download ISO** saves it. **Builds** in the header lists every build, newest first, so you can download an ISO again or delete a build. See [builds and files](../builds-and-files/).

The ISO is a hybrid image: you can start it in a virtual machine or write it to a USB drive.
