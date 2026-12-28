---
title: Solución de problemas
description: Los mensajes que enseña Distro Forge cuando algo va mal, y qué hacer con cada uno.
---

Los mensajes del terminal salen en inglés; aquí van tal cual, con lo que significan.

## Arrancar Distro Forge

**`pnpm install` o `pnpm start` se paran y piden un Node.js más nuevo.** Distro Forge necesita Node.js 22.18 o posterior. Ubuntu 24.04 trae Node.js 18; mira [instalar](../install/).

**"Port 8484 is already in use by another program."** Otro programa usa el puerto. Páralo, o arranca Distro Forge en otro puerto, por ejemplo `DISTRO_FORGE_PORT=8485 pnpm start`.

**"Distro Forge is already running with the data directory …"** Otro Distro Forge usa la misma carpeta de datos. Páralo primero. Si no hay ninguno en marcha, borra el fichero `server.lock` que nombra el mensaje.

**«Distro Forge no puede contactar con su servidor.»** La página perdió el Distro Forge que la servía. Mira su terminal y vuelve a arrancarlo con `pnpm start` si se paró.

## La comprobación del sistema

**No se puede construir.** Falla un punto de la comprobación del sistema. Cada uno enseña la orden que lo arregla; mira [la comprobación del sistema](../system-check/).

## Elecciones que el asistente rechaza

**Se rechaza un paquete.** No existe en la versión, es un nombre virtual, Debian no deja quitarlo o está en las dos listas. Mira [paquetes y firmware](../packages-and-firmware/).

**«La lista de paquetes no está disponible ahora mismo.»** Distro Forge no pudo descargar el índice de Debian, normalmente porque no hay conexión. Aún puedes añadir nombres exactos de paquetes; se comprueban antes de la build. Distro Forge vuelve a intentar la descarga a los 5 minutos.

**Se rechaza una zona horaria, una distribución de teclado o un idioma.** Solo se aceptan valores de las listas de Debian, porque el sistema live cambiaría cualquier otro sin avisar. Mira [el Blueprint](../blueprint/).

**«Línea 3: … (SC2086)» debajo de un script.** ShellCheck encontró un error en un script de primer arranque. Corrige esa línea; la wiki de ShellCheck explica cada código, como SC2086.

## Builds que fallan

**La build se para en `9900-check-live-user.chroot`.** Un paquete de la imagen creó una cuenta o un grupo con el nombre del usuario live, como `sddm` o `lightdm`. Elige otro usuario live en el paso Sistema.

**La build se para en `9910-check-first-boot.chroot`.** Un script de primer arranque necesita un intérprete que la imagen no tiene, y el log dice qué script es. Añade su paquete, por ejemplo `python3`, en el paso Paquetes.

**«La ISO se construyó, pero no pasó la prueba de arranque.»** Mira lo que mostraba la pantalla y el log serie en la página de la build. La prueba necesita KVM para arrancar la ISO a tiempo; la [comprobación del sistema](../system-check/) dice si KVM funciona. Mira [la prueba de arranque](../boot-test/).

**«Distro Forge se detuvo mientras esta build estaba en marcha.»** La build se interrumpió cuando Distro Forge se paró. Pulsa **Construir de nuevo** cuando quieras.

## La imagen

**El tema, los iconos o la fuente no cambiaron.** Distro Forge no sabía qué paquete trae ese nombre, y el asistente avisó. Añade el paquete en el paso Paquetes. Mira [apariencia](../appearance/).

**Un segundo monitor enseña el fondo de Xfce.** Un monitor conectado después de entrar en la sesión mantiene el fondo de Xfce hasta el siguiente inicio de sesión.

**Los scripts de primer arranque no hicieron nada.** Lee su salida en el sistema live con `journalctl -u distro-forge-first-boot`. Mira [scripts de primer arranque](../first-boot-scripts/).

## Espacio en disco

**No se puede borrar una build.** Sus ficheros pertenecen al espacio de nombres de usuario de Podman. Borra la carpeta con `podman unshare rm -rf ~/.local/share/distro-forge/jobs/<id de la build>`.

**El disco está lleno.** Borra desde **Builds** las builds que ya no necesites, y ejecuta `podman system prune` para quitar los contenedores y las imágenes que no se usan.
