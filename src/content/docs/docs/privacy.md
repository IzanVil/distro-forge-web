---
title: Privacy
description: What this website and the Distro Forge program store, which servers they talk to, and what stays on your computer.
---

This page covers two things: this website, and the Distro Forge program you install. Neither has accounts, analytics, telemetry, advertising or cookies, and the author receives nothing from your visit or from your use of the program.

## This website

- **No tracking.** The pages carry no analytics, no advertising, no cookies and no scripts from other sites. Checked on the built site: every request a page makes goes to the site itself, and none sends data.
- **No outside fonts or media.** The typefaces, the screenshots and the build video are files of this site, so loading a page does not tell any other server that you came.
- **One thing in your browser.** If you pick a theme, light, dark or auto, the site keeps that choice in your browser's `localStorage` under the key `starlight-theme` so the next page uses it. It never leaves your computer. Clear the site data of this site to remove it.
- **The interactive wizard** on the home page runs entirely in your browser from a fixed snapshot of the real interface. It builds nothing and sends nothing.
- **The news pages** show the release notes that were read from GitHub when the site was last built. Your browser does not contact GitHub to show them.
- **The recipe gallery** works the same way: the recipes were read from GitHub when the site was last built, and a download comes from this site. Nothing counts the downloads.

### Who hosts it

The site is served by GitHub Pages. GitHub receives the requests your browser makes, including your IP address, and handles them under [its own privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). This site adds no logging of its own on top of that.

Links to GitHub, to Debian and to other sites take you away from this one. Those sites have their own policies.

## The Distro Forge program

The program runs on your computer. Its interface keeps your draft in your browser, and its server keeps your builds in a data folder, both only on your machine. The only servers it talks to are the Debian mirror and Docker Hub, which a Debian build needs. It makes no request to the author or to any service of its own.

The complete list, with every key it stores and every path it writes, is in its [privacy policy](https://github.com/IzanVil/distro-forge/blob/master/PRIVACY.md), so you can check it against the source code.

## Reporting a problem

Issues and pull requests on GitHub are public. Before you attach a build log, read it and remove your user name, your folder paths and anything in your scripts you do not want to publish. To report a security problem privately, see the [security notes](../security/).

## Changes

This page changes with the site. Its history is in the [Git log of the website](https://github.com/IzanVil/distro-forge-web/commits/main/src/content/docs/docs/privacy.md). It describes the site and the program and has not been reviewed by a lawyer.
