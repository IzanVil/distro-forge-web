---
title: Instalar Distro Forge
description: Qué necesita Distro Forge y cómo arrancarlo en Fedora o Ubuntu 26.04.
---

Distro Forge funciona en tu propio ordenador y se abre en tu navegador. Se desarrolla y se prueba en Fedora (KDE Plasma) y también funciona en Ubuntu 26.04 LTS, donde la build KDE por defecto pasó su prueba de arranque el 3 de diciembre de 2026.

## Requisitos

| Necesitas | En Fedora | En Ubuntu 26.04 |
|---|---|---|
| Node.js 22.18 o posterior | `sudo dnf install nodejs` | `sudo apt install nodejs` |
| pnpm 10 | mira [pnpm.io/installation](https://pnpm.io/installation) | mira [pnpm.io/installation](https://pnpm.io/installation) |
| Podman, ejecutado con tu usuario normal | `sudo dnf install podman` | `sudo apt install podman` |
| QEMU 9.1 o posterior | `sudo dnf install qemu-system-x86` | `sudo apt install qemu-system-x86` |
| KVM, para que la prueba de arranque arranque cada ISO a tiempo | virtualización activada en el firmware y `sudo usermod -aG kvm $USER` | lo mismo |
| ShellCheck, que revisa los scripts de primer arranque | `sudo dnf install ShellCheck` | `sudo apt install shellcheck` |
| 20 GB libres donde Distro Forge guarda sus datos | | |

Ubuntu 24.04 LTS no basta: su QEMU 8.2 no puede hacer la prueba de arranque y su Node.js es la 18. Con un Node.js más antiguo, pnpm se para en `pnpm install` o `pnpm start` y dice qué versión hace falta.

## Arrancar

```sh
git clone https://github.com/IzanVil/distro-forge.git
cd distro-forge
pnpm install
pnpm start
```

`pnpm start` lo construye todo, arranca Distro Forge en `http://127.0.0.1:8484` y lo abre en tu navegador. La primera pantalla es la [comprobación del sistema](../system-check/): busca Podman, QEMU, KVM, ShellCheck y espacio libre, y enseña la orden que arregla lo que falte.

Pulsa Ctrl+C en la terminal para parar Distro Forge. Si hay una build en marcha, también se para y queda como interrumpida.

## Puerto y carpeta de datos

| Variable | Qué es | Por defecto |
|---|---|---|
| `DISTRO_FORGE_PORT` | Puerto de la interfaz web | `8484` |
| `DISTRO_FORGE_DATA` | Dónde se guardan las builds, las ISO y las cachés. Tiene que estar en un sistema de ficheros de Linux: exFAT y FAT no admiten los enlaces que necesita una build | `~/.local/share/distro-forge` |

Por ejemplo, para usar otro puerto:

```sh
DISTRO_FORGE_PORT=8485 pnpm start
```

Distro Forge solo escucha en 127.0.0.1 y solo responde a páginas dirigidas a este ordenador. Solo un Distro Forge a la vez puede usar una carpeta de datos.

Siguiente: [tu primera build](../first-build/).
