---
title: Install Distro Forge
description: What Distro Forge needs and how to start it on Fedora or Ubuntu 26.04.
---

Distro Forge runs on your own computer and opens in your browser. It is developed and tested on Fedora (KDE Plasma) and also works on Ubuntu 26.04 LTS, where the default KDE build passed its boot test on 2026-12-03.

## Requirements

| Need | On Fedora | On Ubuntu 26.04 |
|---|---|---|
| Node.js 22.18 or newer | `sudo dnf install nodejs` | `sudo apt install nodejs` |
| pnpm 10 | see [pnpm.io/installation](https://pnpm.io/installation) | see [pnpm.io/installation](https://pnpm.io/installation) |
| Podman, run as your normal user | `sudo dnf install podman` | `sudo apt install podman` |
| QEMU 9.1 or newer | `sudo dnf install qemu-system-x86` | `sudo apt install qemu-system-x86` |
| KVM, so the boot test can start each ISO in time | virtualization on in the firmware, and `sudo usermod -aG kvm $USER` | the same |
| ShellCheck, which checks first-boot scripts | `sudo dnf install ShellCheck` | `sudo apt install shellcheck` |
| 20 GB free where Distro Forge keeps its data | | |

Ubuntu 24.04 LTS is not enough: its QEMU 8.2 cannot run the boot test and its Node.js is 18. With an older Node.js, pnpm stops at `pnpm install` or `pnpm start` and says which version is needed.

## Start

```sh
git clone https://github.com/IzanVil/distro-forge.git
cd distro-forge
pnpm install
pnpm start
```

`pnpm start` builds everything, starts Distro Forge on `http://127.0.0.1:8484` and opens it in your browser. The first screen is the [system check](../system-check/): it looks for Podman, QEMU, KVM, ShellCheck and free space, and shows the command that fixes anything missing.

Press Ctrl+C in the terminal to stop Distro Forge. A build that is still running stops too and shows as interrupted.

## Port and data folder

| Variable | Meaning | Default |
|---|---|---|
| `DISTRO_FORGE_PORT` | Port of the web interface | `8484` |
| `DISTRO_FORGE_DATA` | Where builds, ISOs and caches are kept. It must be on a Linux file system: exFAT and FAT cannot hold the links a build needs | `~/.local/share/distro-forge` |

For example, to use another port:

```sh
DISTRO_FORGE_PORT=8485 pnpm start
```

Distro Forge only listens on 127.0.0.1 and only answers pages addressed to this computer. One Distro Forge at a time can use a data folder.

Next: [your first build](../first-build/).
