---
title: Recipes
description: Save a design as a file, load one made by someone else, and what is checked when you do.
---

A recipe is a design saved as a file. It holds everything you chose in the wizard, so you can keep it, move it to another computer or give it to someone. The [recipe gallery](../../recipes/) has some to start from. Recipes need Distro Forge 0.3.0 or newer.

## Save your design

In the Review step, choose **Export recipe**. Your browser saves `distro-forge-<name>.json`. You can export a design that still has errors, but it cannot be imported until they are fixed.

The file holds every setting and every first-boot script in clear text. Do not put passwords, keys or tokens in it.

## Load a recipe

In the Base step, choose **Import recipe** or drop the file on the box. If you had changed the design you were editing, Distro Forge asks before replacing it.

The file is read in your browser and is not sent anywhere. Loading it runs nothing. Distro Forge checks it first:

- A file larger than 1 MiB, or one that is not a Distro Forge design, is refused.
- A design made by a newer version is refused, with a note to update.
- If a setting is wrong, nothing is loaded and the page lists the errors.
- Settings this version does not know are left out, and the page names them.

Package names are checked against Debian after loading, as in any design.

## Before you build someone else's recipe

First-boot scripts run as root on the live system. When a recipe has some, Distro Forge says how many, names them and offers to open the Scripts step. Read them there before you build.

Look at the mirror in the Base step too: the packages come from it.

## What the gallery promises

Each recipe in the gallery was built and booted in QEMU with the version and on the date it shows. That means the system starts, as the [boot test](../boot-test/) explains. It does not mean every program in it was tried, and Debian's packages change after that date.

All of them use the UTC time zone, a US keyboard and English. Change those in the System step.
