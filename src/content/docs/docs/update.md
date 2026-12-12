---
title: Update Distro Forge
description: Get the latest version of Distro Forge without losing your builds.
---

Distro Forge is installed from its Git repository, so updating means getting the latest code and starting it again.

1. Wait until your builds have finished, then stop Distro Forge with Ctrl+C in its terminal. A build that is still running when it stops is marked as interrupted.
2. In the `distro-forge` folder, run:

   ```sh
   git pull
   pnpm install
   pnpm start
   ```

   `pnpm start` builds the new version before it starts.

Your builds, ISOs and package caches stay where they were: they live in the data folder (`~/.local/share/distro-forge` unless you set `DISTRO_FORGE_DATA`), not in the code folder.

## The build container

live-build runs in a Podman container that Distro Forge builds itself. When that container is older than 30 days, Distro Forge builds it again on a freshly pulled Debian base with every update, so live-build and debootstrap get Debian's fixes without you doing anything. When it cannot do that, for example offline, the build goes on with the old container and says so in its log.

## What changed

Each version and what it brings is in the [changelog](https://github.com/IzanVil/distro-forge/blob/master/CHANGELOG.md) and on the [releases page](https://github.com/IzanVil/distro-forge/releases).
