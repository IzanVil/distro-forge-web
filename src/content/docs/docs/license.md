---
title: License
description: Distro Forge is free software under the GNU GPL version 3, with three additional terms.
---

Distro Forge is free software under the [GNU General Public License, version 3](https://github.com/IzanVil/distro-forge/blob/master/LICENSE), with three additional terms written in [NOTICE](https://github.com/IzanVil/distro-forge/blob/master/NOTICE), as section 7 of the license allows:

- A modified version, or a work based on Distro Forge, must keep the line "Based on Distro Forge by Izan Vilchez Alcantara" where it shows its legal notices, like the About page in the interface.
- It must say clearly that it is not the original, and it cannot be called Distro Forge.
- The license gives no right to use the name Distro Forge, its logo or the author's name, except for that attribution.

You can use, study, change and share Distro Forge. If you distribute a modified version, its source code has to be available under the same license.

## Your images

The ISO images you build are yours: the license does not apply to them, and the software inside them keeps its own licenses.

## Sharing an image

For your own use there is nothing to do. If you share an image you built:

- **Give it its own name.** [Debian's trademark policy](https://www.debian.org/trademark) does not allow a derivative to be called Debian or to use that name for a product. Distro Forge labels its ISOs "Distro Forge", not "Debian".
- **Check the firmware.** The firmware included by default comes from Debian's `non-free-firmware` area, and each package has its own license. Read them before you share the image, or untick the option in the Base step. See [packages and firmware](../packages-and-firmware/).
- **Keep the licenses of what is inside.** Many of them require that the source code stay available.

This is a guide and not legal advice.

## Earlier versions

Versions 0.1.0 to 0.2.2 were first published under a license that only allowed reading the code and running it unmodified for personal use. They are now also available under the GNU GPL version 3 with the same additional terms.

The additional terms in NOTICE have not been reviewed by a lawyer.
