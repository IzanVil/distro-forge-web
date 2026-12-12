---
title: Builds and files
description: How builds run, where Distro Forge keeps them and how to remove them.
---

## How builds run

Distro Forge runs one build at a time; the others wait in the queue. Each build goes through its phases: Configure writes the live-build files, Build runs live-build in a rootless Podman container, and Boot test starts the ISO in QEMU. A build is Ready only when its [boot test](../boot-test/) passes.

- **Close the tab** whenever you like: the build keeps running and its page keeps the progress.
- **Cancel build** stops it and its container. Packages already downloaded stay in the cache.
- **Build again**, on a failed build, starts the same build again. A cancelled build leads back to the wizard.
- If Distro Forge stops while a build is running, the build is marked as interrupted. Start it again when you are ready.

## How long it takes

Measured on 2026-12-05 on Fedora with KVM, a warm package cache and non-free firmware included, boot test included:

| Image | Time | ISO size |
|---|---|---|
| No desktop | 5 minutes | 945 MB |
| KDE Plasma, the default | 16 minutes | 3.2 GB |

The boot test took about a minute of that, and compressing the system with zstd another minute for KDE. The first build of a release, with an empty cache, takes longer.

## Your builds

**Builds**, in the header, lists every build on this computer, newest first, with **Download ISO** and **Delete**. Deleting a build removes its ISO, its log and the files it kept. A build cannot be deleted while it is queued or running.

## Where the files are

Everything is kept in the data folder, `~/.local/share/distro-forge` unless you set `DISTRO_FORGE_DATA`:

```
jobs/<build id>/job.json          the build and its settings
jobs/<build id>/log.txt           the build log
jobs/<build id>/out/              the ISO, and the boot test's serial log
cache/<release>-<arch>-<hash>/    the package cache, one per release and mirror
package-index/                    the Debian package index, kept for 24 hours
```

The live-build work folder of a build is removed when the build ends, whatever the result.

If removing a build fails, its log says so. The files left belong to Podman's user namespace, so remove the build folder by hand with:

```sh
podman unshare rm -rf ~/.local/share/distro-forge/jobs/<build id>
```

To free more space, `podman system prune` removes unused containers and images.
