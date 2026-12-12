---
title: La prueba de arranque
description: Cómo demuestra Distro Forge que cada ISO arranca, y qué hacer cuando no lo hace.
---

Cada ISO se arranca en QEMU antes de que la build cuente como terminada. Una build solo está Lista cuando pasa su prueba de arranque.

## Cómo funciona

1. QEMU arranca la ISO sin ventana, con 2 GB de memoria, 2 CPU y KVM.
2. El menú de arranque cuenta 5 segundos y arranca el sistema live sin que nadie pulse una tecla.
3. Cuando el sistema live llega a `multi-user.target`, un servicio de la imagen escribe `DISTRO-FORGE-BOOT-OK` en la consola serie.
4. La prueba pasa en cuanto aparece esa marca. Espera hasta 3 minutos.

Con KVM, la marca aparece unos 30 segundos después del menú de arranque. QEMU siempre se detiene antes de que acabe la prueba, y se cierra solo si Distro Forge se para. Eso necesita QEMU 9.1 o posterior, y por eso lo pide la comprobación del sistema.

## Cuando falla

La página de la build dice «La ISO se construyó, pero no pasó la prueba de arranque». Enseña lo que mostraba la pantalla cuando la prueba se rindió y un enlace al log serie completo, que también se guardan en la carpeta `out/boot/` de la build. La ISO se queda en la carpeta de la build.

Las causas más habituales están en [solución de problemas](../troubleshooting/).

## Lo que no demuestra

La prueba demuestra que el sistema arranca en una máquina virtual. No prueba los drivers de tu hardware. En hardware real, la imagen KDE Plasma por defecto con firmware no libre se probó a mano en un portátil, desde un USB y con Secure Boot activado: el escritorio, el Wi-Fi, navegar por la web, vídeo con sonido, el teclado, el touchpad, un ratón, las memorias USB y el apagado funcionaron. La red por cable no se probó.
