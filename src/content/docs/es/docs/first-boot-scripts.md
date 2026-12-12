---
title: Scripts de primer arranque
description: Scripts de shell que se ejecutan al arrancar el sistema live, y cómo se revisan.
---

El paso Scripts guarda scripts de shell que se ejecutan como root cuando arranca el sistema live. Sirven para instalar extras, activar servicios o cambiar ajustes.

## Escribir un script

- **Nombre**: letras minúsculas, cifras, `_` y `-`. Los scripts se ejecutan en el orden de la lista; súbelos o bájalos para cambiarlo.
- **Script**: se ejecuta con `/bin/sh` salvo que empiece con su propia línea `#!`. Los finales de línea de Windows se arreglan solos. Un script puede tener como mucho 100.000 caracteres.

```sh
#!/bin/sh
apt-get install -y htop
```

## Qué se comprueba antes de una build

- **ShellCheck** revisa cada script antes de que empiece la build. Un error bloquea la build y enseña la línea, el mensaje de ShellCheck y su código, por ejemplo `Línea 3: … (SC2086)`.
- Un script cuya línea `#!` nombra otro intérprete que no es `/bin/sh`, como `#!/usr/bin/python3`, para la build cuando a la imagen le falta ese intérprete, y el log dice qué script es. Una imagen sin escritorio no tiene Python: añade `python3` en el paso Paquetes.

## Cuándo se ejecutan

Los scripts se ejecutan en orden cuando el sistema ha llegado a `multi-user.target` y hay red, así que un script lento nunca retrasa el arranque. Distro Forge espera hasta 120 segundos a tener una ruta de red y un servidor de nombres; pasado ese tiempo, los scripts se ejecutan igualmente. Si un script falla, se avisa y el siguiente se ejecuta igual.

Su salida va al journal del sistema live:

```sh
journalctl -u distro-forge-first-boot
```

Un sistema live sin persistencia lo olvida todo al apagarse, así que en la práctica los scripts se ejecutan en cada arranque.
