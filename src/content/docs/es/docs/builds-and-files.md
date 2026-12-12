---
title: Builds y ficheros
description: Cómo se ejecutan las builds, dónde las guarda Distro Forge y cómo borrarlas.
---

## Cómo se ejecutan las builds

Distro Forge ejecuta una build a la vez; las demás esperan en cola. Cada build pasa por sus fases: Configurar escribe los ficheros de live-build, Construir ejecuta live-build en un contenedor de Podman sin root, y Prueba de arranque arranca la ISO en QEMU. Una build solo está Lista cuando pasa su [prueba de arranque](../boot-test/).

- **Cierra la pestaña** cuando quieras: la build sigue en marcha y su página guarda el progreso.
- **Cancelar build** la detiene a ella y a su contenedor. Los paquetes ya descargados se quedan en la caché.
- **Construir de nuevo**, en una build fallida, vuelve a lanzar la misma build. Una build cancelada lleva de vuelta al asistente.
- Si Distro Forge se para mientras una build está en marcha, la build queda como interrumpida. Vuelve a lanzarla cuando quieras.

## Cuánto tarda

Medido el 5 de diciembre de 2026 en Fedora con KVM, la caché de paquetes ya llena y el firmware no libre incluido, con la prueba de arranque:

| Imagen | Tiempo | Tamaño de la ISO |
|---|---|---|
| Sin escritorio | 5 minutos | 945 MB |
| KDE Plasma, la de por defecto | 16 minutos | 3,2 GB |

La prueba de arranque se llevó cerca de un minuto, y comprimir el sistema con zstd otro minuto en la de KDE. La primera build de una versión, con la caché vacía, tarda más.

## Tus builds

**Builds**, en la cabecera, lista todas las builds de este ordenador, de la más nueva a la más antigua, con **Descargar ISO** y **Borrar**. Borrar una build quita su ISO, su log y los ficheros que guardaba. Una build no se puede borrar mientras está en cola o en marcha.

## Dónde están los ficheros

Todo se guarda en la carpeta de datos, `~/.local/share/distro-forge` salvo que cambies `DISTRO_FORGE_DATA`:

```
jobs/<id de la build>/job.json         la build y sus ajustes
jobs/<id de la build>/log.txt          el log de la build
jobs/<id de la build>/out/             la ISO y el log serie de la prueba de arranque
cache/<versión>-<arq>-<hash>/          la caché de paquetes, una por versión y mirror
package-index/                         el índice de paquetes de Debian, que se guarda 24 horas
```

La carpeta de trabajo de live-build de cada build se borra cuando la build termina, sea cual sea el resultado.

Si falla el borrado de una build, su log lo dice. Los ficheros que quedan pertenecen al espacio de nombres de usuario de Podman, así que borra la carpeta de la build a mano con:

```sh
podman unshare rm -rf ~/.local/share/distro-forge/jobs/<id de la build>
```

Para liberar más espacio, `podman system prune` quita los contenedores y las imágenes que no se usan.
