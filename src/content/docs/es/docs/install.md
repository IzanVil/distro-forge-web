---
title: Instalar Distro Forge
description: Qué necesita Distro Forge y cómo arrancarlo en Fedora o Ubuntu 26.04.
---

Distro Forge necesita Node.js 22.18 o posterior, pnpm 10, Podman, QEMU 9.1 o posterior, KVM, ShellCheck y 20 GB libres.

```sh
git clone https://github.com/IzanVil/distro-forge.git
cd distro-forge
pnpm install
pnpm start
```
