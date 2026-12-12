---
title: The boot test
description: How Distro Forge proves that each ISO starts, and what to do when it does not.
---

Every ISO is started in QEMU before the build counts as done. A build is Ready only when its boot test passes.

## How it works

1. QEMU starts the ISO without a window, with 2 GB of memory, 2 CPUs and KVM.
2. The boot menu counts down 5 seconds and starts the live system, with nobody pressing a key.
3. When the live system reaches `multi-user.target`, a service in the image prints `DISTRO-FORGE-BOOT-OK` on the serial console.
4. The test passes as soon as that marker appears. It waits up to 3 minutes.

With KVM, the marker appears about 30 seconds after the boot menu. QEMU is always stopped before the test ends, and it exits on its own if Distro Forge stops. That needs QEMU 9.1 or newer, which is why the system check asks for it.

## When it fails

The build page says "The ISO was built but did not pass the boot test". It shows what the screen showed when the test gave up and a link to the whole serial log, which are also kept in the build's `out/boot/` folder. The ISO stays in the build folder.

The most common causes are in [troubleshooting](../troubleshooting/).

## What it does not prove

The test shows that the system starts in a virtual machine. It does not test your hardware's drivers. On real hardware, the default KDE Plasma image with non-free firmware was checked by hand on one laptop, from a USB drive with Secure Boot on: the desktop, Wi-Fi, web browsing, video with sound, the keyboard, the touchpad, a mouse, USB drives and shutting down all worked. The wired network was not tried.
