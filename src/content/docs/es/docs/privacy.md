---
title: Privacidad
description: Qué guardan esta web y el programa Distro Forge, con qué servidores hablan y qué se queda en tu ordenador.
---

Esta página trata dos cosas: esta web y el programa Distro Forge que instalas. Ninguna de las dos tiene cuentas, analíticas, telemetría, publicidad ni cookies, y el autor no recibe nada de tu visita ni de tu uso del programa.

## Esta web

- **Sin rastreo.** Las páginas no llevan analíticas, ni publicidad, ni cookies, ni scripts de otras webs. Comprobado en la web ya construida: todas las peticiones que hace una página van a la propia web, y ninguna envía datos.
- **Sin fuentes ni medios de fuera.** Las tipografías, las capturas y el vídeo de una build son ficheros de esta web, así que cargar una página no avisa a ningún otro servidor de que has venido.
- **Una sola cosa en tu navegador.** Si eliges un tema, claro, oscuro o automático, la web guarda esa elección en el `localStorage` de tu navegador con la clave `starlight-theme` para que la página siguiente la use. No sale de tu ordenador. Borra los datos de este sitio para quitarla.
- **El asistente interactivo** de la portada funciona entero en tu navegador a partir de una captura fija de la interfaz real. No construye nada y no envía nada.
- **Las páginas de novedades** muestran las notas de versión que se leyeron de GitHub la última vez que se construyó la web. Tu navegador no contacta con GitHub para mostrarlas.
- **La galería de recetas** funciona igual: las recetas se leyeron de GitHub la última vez que se construyó la web, y las descargas salen de esta misma web. Nada cuenta las descargas.

### Quién la aloja

La web la sirve GitHub Pages. GitHub recibe las peticiones que hace tu navegador, incluida tu dirección IP, y las trata según [su propia declaración de privacidad](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Esta web no añade ningún registro propio por encima de eso.

Los enlaces a GitHub, a Debian y a otras webs te sacan de esta. Esas webs tienen sus propias políticas.

## El programa Distro Forge

El programa se ejecuta en tu ordenador. Su interfaz guarda tu borrador en tu navegador y su servidor guarda tus builds en una carpeta de datos, las dos solo en tu máquina. Los únicos servidores con los que habla son el mirror de Debian y Docker Hub, que una build de Debian necesita. No hace ninguna petición al autor ni a ningún servicio propio.

La lista completa, con cada clave que guarda y cada ruta que escribe, está en su [política de privacidad](https://github.com/IzanVil/distro-forge/blob/master/PRIVACY.es.md), para que puedas comprobarla en el código fuente.

## Avisar de un problema

Los issues y los pull requests de GitHub son públicos. Antes de adjuntar el log de una build, léelo y quita tu nombre de usuario, las rutas de tus carpetas y lo que haya en tus scripts que no quieras publicar. Para avisar de un problema de seguridad en privado, mira las [notas de seguridad](../security/).

## Cambios

Esta página cambia con la web. Su historial está en el [registro de Git de la web](https://github.com/IzanVil/distro-forge-web/commits/main/src/content/docs/docs/privacy.md). Describe la web y el programa y no la ha revisado un abogado.
