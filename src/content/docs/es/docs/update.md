---
title: Actualizar Distro Forge
description: Consigue la última versión de Distro Forge sin perder tus builds.
---

Distro Forge se instala desde su repositorio de Git, así que actualizarlo es bajar el código nuevo y arrancarlo otra vez.

1. Espera a que terminen tus builds y para Distro Forge con Ctrl+C en su terminal. Una build que siga en marcha cuando se pare queda como interrumpida.
2. En la carpeta `distro-forge`, ejecuta:

   ```sh
   git pull
   pnpm install
   pnpm start
   ```

   `pnpm start` construye la versión nueva antes de arrancar.

Tus builds, tus ISO y las cachés de paquetes se quedan donde estaban: viven en la carpeta de datos (`~/.local/share/distro-forge` salvo que cambies `DISTRO_FORGE_DATA`), no en la carpeta del código.

## El contenedor de build

live-build se ejecuta en un contenedor de Podman que construye el propio Distro Forge. Cuando ese contenedor tiene más de 30 días, Distro Forge lo vuelve a construir sobre una base de Debian recién descargada y con todas las actualizaciones, así que live-build y debootstrap reciben los arreglos de Debian sin que hagas nada. Si no puede, por ejemplo sin conexión, la build sigue con el contenedor viejo y lo dice en su log.

## Qué ha cambiado

Cada versión y lo que trae están en el [changelog](https://github.com/IzanVil/distro-forge/blob/master/CHANGELOG.md), en inglés, y en la [página de releases](https://github.com/IzanVil/distro-forge/releases).
