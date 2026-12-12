---
title: The system check
description: What Distro Forge checks on your computer and the commands that fix each item.
---

![The system check with every item ready](../../../assets/docs/en/1-doctor.png)

Distro Forge builds and tests ISOs with tools installed on your computer. The system check runs when Distro Forge opens and shows what it found. Building stays off until every item passes; **Check again** runs it once more after a fix.

Each failing item shows the commands that fix it: `apt` commands when the computer runs Ubuntu, Debian or a distribution based on them, and `dnf` commands otherwise.

## The checks

| Item | Why | Fix on Fedora | Fix on Ubuntu or Debian |
|---|---|---|---|
| Podman | Runs live-build in a container, so nothing gets installed on your system. | `sudo dnf install podman` | `sudo apt install podman` |
| Podman without root | Builds run as your own user. Distro Forge never asks for root. | Run Distro Forge as your normal user, and give it subordinate IDs (below). | the same |
| QEMU 9.1 or newer | Boots every new ISO in a virtual machine to check that it starts. | `sudo dnf install qemu-system-x86` | `sudo apt install qemu-system-x86` |
| KVM acceleration | Without it the boot test cannot start each ISO in time. | Turn on virtualization (VT-x or AMD-V) in the firmware settings, run `sudo usermod -aG kvm $USER`, then log out and back in. | the same |
| Free disk space | Builds need at least 20 GB free in the data folder. | Delete builds you no longer need, and run `podman system prune`. | the same |
| ShellCheck | Checks first-boot scripts before a build starts. | `sudo dnf install ShellCheck` | `sudo apt install shellcheck` |

Subordinate IDs for rootless Podman:

```sh
sudo usermod --add-subuids 100000-165535 --add-subgids 100000-165535 $USER
podman system migrate
```

Ubuntu 24.04 only offers QEMU 8.2; Ubuntu 26.04 offers a recent enough one.
