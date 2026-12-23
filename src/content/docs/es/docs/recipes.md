---
title: Recetas
description: Guarda un diseño como fichero, carga el de otra persona y qué se comprueba al hacerlo.
---

Una receta es un diseño guardado como fichero. Contiene todo lo que elegiste en el asistente, así que puedes conservarla, llevarla a otro ordenador o dársela a alguien. La [galería de recetas](../../recipes/) tiene algunas para empezar. Las recetas necesitan Distro Forge 0.3.0 o posterior.

## Guardar tu diseño

En el paso Revisar, elige **Exportar receta**. Tu navegador guarda `distro-forge-<nombre>.json`. Puedes exportar un diseño que todavía tenga errores, pero no se podrá importar hasta que se corrijan.

El fichero guarda todos los ajustes y todos los scripts de primer arranque en claro. No pongas contraseñas, claves ni tokens.

## Cargar una receta

En el paso Base, elige **Importar receta** o suelta el fichero sobre el recuadro. Si habías cambiado el diseño que estabas editando, Distro Forge pregunta antes de sustituirlo.

El fichero se lee en tu navegador y no se envía a ningún sitio. Cargarlo no ejecuta nada. Antes, Distro Forge lo comprueba:

- Un fichero de más de 1 MiB, o que no sea un diseño de Distro Forge, se rechaza.
- Un diseño hecho con una versión más nueva se rechaza, con un aviso para que actualices.
- Si algún ajuste está mal, no se carga nada y la página lista los errores.
- Los ajustes que esta versión no conoce se dejan fuera, y la página los nombra.

Los nombres de los paquetes se comprueban con Debian después de cargar, como en cualquier diseño.

## Antes de construir la receta de otra persona

Los scripts de primer arranque se ejecutan como root en el sistema live. Cuando una receta los trae, Distro Forge dice cuántos son, los nombra y te ofrece abrir el paso Scripts. Léelos ahí antes de construir.

Mira también el mirror en el paso Base: los paquetes vienen de él.

## Qué promete la galería

Cada receta de la galería se construyó y se arrancó en QEMU con la versión y en la fecha que muestra. Eso significa que el sistema arranca, como explica la [prueba de arranque](../boot-test/). No significa que se haya probado cada programa que contiene, y los paquetes de Debian cambian después de esa fecha.

Todas usan la zona horaria UTC, teclado de Estados Unidos e inglés. Cámbialo en el paso Sistema.
