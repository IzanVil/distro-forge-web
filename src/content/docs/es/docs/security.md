---
title: Notas de seguridad
description: Qué expone Distro Forge, qué puede hacer el usuario live y cómo avisar de una vulnerabilidad.
---

## Solo lo puede usar tu ordenador

Distro Forge solo escucha en 127.0.0.1. Cada petición tiene que ir dirigida a `localhost`, `127.0.0.1` o `[::1]`, y se rechazan las peticiones que envían otras webs, también mediante DNS rebinding.

Las builds se ejecutan en un contenedor de Podman sin root, con tu propio usuario. Distro Forge nunca pide root.

## El usuario live

Como en las imágenes live de Debian, la contraseña del usuario live es `live` y puede usar `sudo` sin contraseña. Es lo normal en un sistema que arranca desde un USB. Pero si añades `openssh-server` a una imagen, cualquiera en la misma red puede entrar con esa contraseña y hacerse root: cámbiala con `passwd` en cuanto arranque el sistema.

## Scripts de primer arranque

Los scripts de primer arranque se ejecutan como root en el sistema live y hacen exactamente lo que dicen. Lee un script antes de añadirlo a una imagen.

## Avisar de una vulnerabilidad

No abras un issue público para un problema de seguridad. Avisa en privado en GitHub: abre la [pestaña Security](https://github.com/IzanVil/distro-forge/security) del repositorio y elige **Report a vulnerability**. Solo el mantenedor puede ver el aviso.

Di qué puede hacer un atacante, los pasos para reproducirlo y la versión o el commit que probaste. Solo la última versión recibe arreglos de seguridad. Las vulnerabilidades de los paquetes de Debian que van dentro de las imágenes se avisan a [Debian](https://www.debian.org/security/).
