---
title: Packages and firmware
description: Adding and removing Debian packages, and the non-free firmware real hardware needs.
---

## Non-free firmware

Many Wi-Fi, graphics and sound cards only work with firmware that Debian keeps in its `non-free-firmware` area, outside `main`. **Include non-free firmware**, in the Base step, is ticked by default, as in Debian's own live images, and adds about 500 MB to the ISO. Untick it for an image with only `main`.

With firmware included, firmware packages such as `firmware-iwlwifi` can also be found, added and removed by name in the Packages step.

## Adding and removing packages

The Packages step searches the Debian archive index of the release you chose, by name or description, and shows each package's size. Search under **Add** for software to put in the image, and under **Remove** for packages to take out of it. Without changes, the image keeps the default packages of Debian and of the desktop.

When the package list cannot be downloaded, for example offline, you can still add exact package names with **Add "…" anyway**; they are checked against the index before the build.

## What is checked before a build

Every package name is checked against the Debian index of the release, in `main` and, with firmware included, in `non-free-firmware`. A build does not start while one of these is in the list:

| Message | What it means |
|---|---|
| Package "…" does not exist in Debian … | The name is not in that release. Check the spelling, or whether the package has another name in that release. |
| Package "…" is virtual, provided by … | Several packages provide that name and apt would refuse to choose. Add one of the packages it lists. Removing a virtual name would remove nothing. |
| Package "…" is essential to Debian and cannot be removed | apt will not remove packages marked `Essential` or `Protected`. |
| Package "…" cannot be both added and removed | The same name is in both lists. |

Distro Forge keeps the Debian index for 24 hours, and downloads it again sooner when it cannot read it.

## Removing the login screen

If you remove the login screen you chose in the Desktop step, for example `sddm`, the image still boots to the desktop: live-config starts it and logs the live user in.
