---
title: El Blueprint
description: Cada ajuste de una distro, sus reglas y su valor por defecto.
---

Un Blueprint es la descripción de una distro: todo lo que eliges en el asistente. Distro Forge lo comprueba antes de cada build y lo convierte en ficheros de live-build. Cada build guarda su Blueprint en `jobs/<id de la build>/job.json`, dentro de la carpeta de datos. Para guardarlo como fichero o compartirlo, mira [Recetas](../recipes/).

## Campos

| Campo | Reglas | Por defecto |
|---|---|---|
| `name` | De 1 a 64 caracteres. Da nombre al fichero de la ISO. | `Distro Forge` |
| `base.release` | Una versión de Debian: `trixie`, `forky` o `bookworm`. | `trixie` |
| `base.arch` | Solo `amd64`. | `amd64` |
| `base.mirror` | Una dirección http o https. | `http://deb.debian.org/debian` |
| `base.nonFreeFirmware` | Añade el área `non-free-firmware` de Debian. | activado |
| `desktop.environment` | `kde`, `gnome`, `xfce` o `none`. | `kde` |
| `desktop.displayManager` | `sddm`, `gdm3`, `lightdm` o `none`; `none` si no hay escritorio. | `sddm` |
| `packages.add`, `packages.remove` | Nombres de paquetes de Debian que existan en la versión; nunca el mismo nombre en las dos. | vacías |
| `appearance.theme`, `appearance.icons`, `appearance.font` | Letras, cifras, espacios y `. _ + -`, hasta 64 caracteres. | `Breeze`, `breeze-dark`, `Noto Sans` |
| `appearance.wallpaperColor` | Un color escrito como `#rrggbb`. | `#1e1e2e` |
| `system.hostname` | Letras minúsculas, cifras y guiones, separados por puntos, hasta 63 caracteres. | `forge` |
| `system.liveUser` | Letras minúsculas, cifras, `_` y `-`, empezando por una letra, hasta 32 caracteres. Nunca `root`, ni una cuenta o un grupo que tenga todo sistema Debian, como `www-data`, `staff` o `video`. | `user` |
| `system.timezone` | Una zona horaria del `tzdata` de Debian, como `Europe/Madrid`. | `UTC` |
| `system.keyboard` | Una distribución de teclado del `xkb-data` de Debian, como `es`. | `us` |
| `system.locale` | Un locale que admita Debian, como `es_ES.UTF-8`. | `en_US.UTF-8` |
| `firstBoot.scripts` | Scripts en orden, cada uno con un nombre de letras minúsculas, cifras, `_` y `-`, y hasta 100.000 caracteres. | ninguno |

## Por qué los valores del sistema son estrictos

El sistema live cambia sin avisar una zona horaria, una distribución de teclado o un locale desconocidos: una zona horaria mal escrita se convierte en UTC y un locale desconocido deja el sistema en `C`. Por eso Distro Forge solo acepta valores de las listas de Debian.

El usuario live se comprueba dos veces. Un nombre que ya usa Debian se rechaza en el asistente, y la build se para si un paquete instalado en la imagen crea una cuenta o un grupo con ese nombre, como `sddm` o `lightdm`, porque entonces live-config no crearía el usuario live.

## En qué se convierte

El panel **Ficheros generados** del asistente enseña los ficheros de live-build del Blueprint actual: `auto/config` con la versión, el mirror y los ajustes de arranque, las listas de paquetes, los hooks que ponen la zona horaria y la pantalla de inicio de sesión, los ficheros de apariencia y los scripts de primer arranque. Sin escritorio, el árbol tiene ocho ficheros.
