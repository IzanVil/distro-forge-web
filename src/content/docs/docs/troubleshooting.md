---
title: Troubleshooting
description: The messages Distro Forge shows when something goes wrong, and what to do about each.
---

## Starting Distro Forge

**`pnpm install` or `pnpm start` stops and asks for a newer Node.js.** Distro Forge needs Node.js 22.18 or newer. Ubuntu 24.04 ships Node.js 18; see [install](../install/).

**"Port 8484 is already in use by another program."** Stop the other program, or start Distro Forge on another port, for example `DISTRO_FORGE_PORT=8485 pnpm start`.

**"Distro Forge is already running with the data directory …"** Another Distro Forge uses the same data folder. Stop it first. If none is running, delete the `server.lock` file the message names.

**"Distro Forge cannot reach its server."** The page lost the Distro Forge that served it. Check its terminal, and start it again with `pnpm start` if it stopped.

## The system check

**Building stays off.** An item of the system check fails. Each one shows the command that fixes it; see [the system check](../system-check/).

## Choices the wizard refuses

**A package is refused.** It does not exist in the release, it is a virtual name, Debian will not remove it, or it is in both lists. See [packages and firmware](../packages-and-firmware/).

**"The package list is not available right now."** Distro Forge could not download the Debian index, usually because it is offline. You can still add exact package names; they are checked before the build. Distro Forge tries the download again after 5 minutes.

**A time zone, keyboard layout or language is refused.** Only values from Debian's own lists are accepted, because the live system would silently replace any other. See [the Blueprint](../blueprint/).

**"Line 3: … (SC2086)" under a script.** ShellCheck found an error in a first-boot script. Fix that line; ShellCheck's wiki explains each code, such as SC2086.

## Builds that fail

**The build stops at `9900-check-live-user.chroot`.** A package in the image created an account or a group with the live user's name, such as `sddm` or `lightdm`. Choose another live user in the System step.

**The build stops at `9910-check-first-boot.chroot`.** A first-boot script needs an interpreter the image lacks, and the log names the script. Add its package, for example `python3`, in the Packages step.

**"The ISO was built but did not pass the boot test."** Look at what the screen showed and at the serial log on the build page. The test needs KVM to start the ISO in time; the [system check](../system-check/) shows whether KVM works. See [the boot test](../boot-test/).

**"Distro Forge stopped while this build was running."** The build was interrupted when Distro Forge stopped. Press **Build again** when you are ready.

## The image

**The theme, icons or font did not change.** Distro Forge did not know which package provides that name, and the wizard warned about it. Add the package in the Packages step. See [appearance](../appearance/).

**A second monitor shows Xfce's own wallpaper.** A monitor plugged in after login keeps Xfce's wallpaper until the next login.

**The first-boot scripts did not do anything.** Read their output on the live system with `journalctl -u distro-forge-first-boot`. See [first-boot scripts](../first-boot-scripts/).

## Disk space

**A build cannot be deleted.** Its files belong to Podman's user namespace. Remove the folder with `podman unshare rm -rf ~/.local/share/distro-forge/jobs/<build id>`.

**The disk is full.** Delete the builds you no longer need from **Builds**, and run `podman system prune` to remove unused containers and images.
