---
title: Tu primera build
description: Los siete pasos del asistente, de la versión de Debian a la ISO descargada.
---

El asistente tiene siete pasos: Base, Escritorio, Paquetes, Apariencia, Sistema, Scripts y Revisar. Cada paso enseña a la derecha, en **Ficheros generados**, los ficheros de live-build que salen de lo que eliges, y se actualizan mientras editas. El asistente guarda lo que eliges como borrador en este navegador, así que recargar la página no lo pierde.

## Antes de empezar: la comprobación del sistema

![La comprobación del sistema con todo listo](../../../../assets/docs/es/1-doctor.png)

Distro Forge se abre en la comprobación del sistema. No se puede construir hasta que pasen todos los puntos; cada punto que falla enseña la orden que lo arregla. Mira [la comprobación del sistema](../system-check/).

## 1. Base

![El paso Base](../../../../assets/docs/es/2-base.png)

Para partir de un diseño ya hecho, elige **Importar receta** o suelta el fichero sobre el recuadro. Rellena todos los pasos. Mira [recetas](../recipes/).

- **Nombre**: aparece en la pantalla de la build y da nombre al fichero de la ISO.
- **Versión de Debian**: Debian 13 trixie, la estable actual y la que viene por defecto; Debian 14 forky, testing, con software más nuevo que cambia cada día; o Debian 12 bookworm, la estable anterior.
- **Arquitectura**: amd64, PC de 64 bits. Es la única en esta versión.
- **Mirror**: de dónde se descargan los paquetes. `deb.debian.org` elige un servidor cercano.
- **Incluir firmware no libre**: marcado por defecto. Muchas tarjetas de Wi-Fi, gráficas y de sonido solo funcionan con firmware que Debian guarda fuera de `main`. Añade unos 500 MB a la ISO. Mira [paquetes y firmware](../packages-and-firmware/).

## 2. Escritorio

![El paso Escritorio](../../../../assets/docs/es/3-desktop.png)

Elige KDE Plasma, GNOME, Xfce o sin escritorio, y la pantalla de inicio de sesión que lo arranca: SDDM, hecha para KDE Plasma; GDM, hecha para GNOME; LightDM, que funciona con cualquier escritorio; o ninguna, para arrancar en una consola de texto y lanzar el escritorio a mano. Sin escritorio el sistema arranca en una consola de texto: es la imagen más pequeña y la build más rápida.

## 3. Paquetes

![El paso Paquetes](../../../../assets/docs/es/4-packages.png)

Busca en el archivo de Debian de la versión que elegiste, añade software y quita los paquetes que no quieras. Los nombres que no existen, los nombres virtuales y los paquetes que Debian no deja quitar se rechazan antes de construir nada. Mira [paquetes y firmware](../packages-and-firmware/).

## 4. Apariencia

![El paso Apariencia](../../../../assets/docs/es/5-appearance.png)

Elige el tema, los iconos, la fuente y el color del fondo con los que empieza la sesión live. Mira [apariencia](../appearance/).

## 5. Sistema

![El paso Sistema](../../../../assets/docs/es/6-system.png)

- **Nombre de la máquina**: el nombre del equipo en la red. Por defecto es `forge`.
- **Usuario live**: la cuenta con la que entra la sesión live. Por defecto es `user`.
- **Zona horaria**, **distribución del teclado** e **idioma y región**: por ejemplo `Europe/Madrid`, `es` y `es_ES.UTF-8`. Por defecto son `UTC`, `us` y `en_US.UTF-8`.

Cada valor se comprueba con las listas de Debian, porque el sistema live cambiaría uno desconocido sin avisar. Las reglas exactas están en [el Blueprint](../blueprint/).

## 6. Scripts

![El paso Scripts](../../../../assets/docs/es/7-scripts.png)

Scripts de shell que se ejecutan como root, en orden, cuando arranca el sistema live. ShellCheck revisa cada uno antes de que empiece la build. Mira [scripts de primer arranque](../first-boot-scripts/).

## 7. Revisar

![El paso Revisar](../../../../assets/docs/es/8-review.png)

Repasa lo que has elegido; cada parte tiene un enlace **Editar** a su paso. **Construir ISO** lanza la build. Está desactivado mientras falle la comprobación del sistema o haya algo que corregir, y la página dice qué corregir con un enlace a su paso.

**Exportar receta** guarda el diseño como fichero, para conservarlo o compartirlo. Mira [recetas](../recipes/).

## Mientras se construye

![Una build en marcha](../../../../assets/docs/es/9-progress.png)

La página de la build enseña sus fases (En cola, Configurar, Construir, Prueba de arranque, Lista) y el log de live-build mientras se escribe. Construir la imagen es lo más largo. Puedes cerrar la pestaña: la build sigue en este ordenador y su página guarda el progreso. **Cancelar build** la detiene; los paquetes ya descargados se quedan en la caché.

## Cuando está lista

![Una build terminada con la prueba de arranque superada](../../../../assets/docs/es/10-done.png)

La ISO está lista cuando pasa su [prueba de arranque](../boot-test/). **Descargar ISO** la guarda. **Builds**, en la cabecera, lista todas las builds, de la más nueva a la más antigua, para volver a descargar una ISO o borrar una build. Mira [builds y ficheros](../builds-and-files/).

La ISO es una imagen híbrida: puedes arrancarla en una máquina virtual o grabarla en un USB.
