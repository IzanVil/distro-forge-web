---
title: Paquetes y firmware
description: Añadir y quitar paquetes de Debian, y el firmware no libre que necesita el hardware real.
---

## Firmware no libre

Muchas tarjetas de Wi-Fi, gráficas y de sonido solo funcionan con firmware que Debian guarda en su área `non-free-firmware`, fuera de `main`. **Incluir firmware no libre**, en el paso Base, viene marcado por defecto, como en las imágenes live de Debian, y añade unos 500 MB a la ISO. Desmárcalo para una imagen solo con `main`.

Con el firmware incluido, los paquetes de firmware como `firmware-iwlwifi` también se pueden buscar, añadir y quitar por su nombre en el paso Paquetes.

## Añadir y quitar paquetes

El paso Paquetes busca en el índice del archivo de Debian de la versión que elegiste, por nombre o descripción, y enseña el tamaño de cada paquete. Busca en **Añadir** el software que quieras meter en la imagen, y en **Quitar** los paquetes que quieras sacar. Sin cambios, la imagen lleva los paquetes por defecto de Debian y del escritorio.

Si la lista de paquetes no se puede descargar, por ejemplo sin conexión, aún puedes añadir nombres exactos con **Añadir «…» de todos modos**; se comprueban con el índice antes de la build.

## Qué se comprueba antes de una build

Cada nombre de paquete se comprueba con el índice de Debian de la versión, en `main` y, con el firmware incluido, en `non-free-firmware`. La build no empieza mientras haya uno de estos en la lista:

| Mensaje | Qué significa |
|---|---|
| El paquete "…" no existe en Debian … | El nombre no está en esa versión. Revisa cómo se escribe, o si en esa versión el paquete se llama de otra forma. |
| El paquete "…" es virtual: lo proporcionan … | Varios paquetes dan ese nombre y apt se negaría a elegir. Añade uno de los paquetes que lista. Quitar un nombre virtual no quitaría nada. |
| El paquete "…" es imprescindible en Debian y no se puede quitar | apt no quita los paquetes marcados como `Essential` o `Protected`. |
| El paquete "…" no puede estar a la vez entre los que se añaden y los que se quitan | El mismo nombre está en las dos listas. |

Distro Forge guarda el índice de Debian 24 horas, y lo vuelve a descargar antes si no puede leerlo.

## Quitar la pantalla de inicio de sesión

Si quitas la pantalla de inicio de sesión que elegiste en el paso Escritorio, por ejemplo `sddm`, la imagen sigue arrancando en el escritorio: live-config lo arranca y entra con el usuario live.
