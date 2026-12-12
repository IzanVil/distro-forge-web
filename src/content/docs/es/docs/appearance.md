---
title: Apariencia
description: Tema, iconos, fuente y color del fondo, y cómo los aplica cada escritorio.
---

El paso Apariencia elige el tema, el tema de iconos, la fuente de la interfaz y el color del fondo con los que empieza la sesión live. Sin escritorio no hay nada que cambiar: el sistema arranca en una consola de texto.

## Nombres que conoce Distro Forge

Cada escritorio sugiere nombres, y para estos Distro Forge instala el paquete que los trae, porque los escritorios de Debian no los traen todos y un tema, unos iconos o una fuente que faltan se sustituyen sin avisar:

| Escritorio | Temas | Iconos | Fuentes |
|---|---|---|---|
| KDE Plasma | Breeze, Breeze Dark | breeze, breeze-dark | Noto Sans, DejaVu Sans |
| GNOME | Adwaita, Adwaita-dark | Adwaita | Cantarell, DejaVu Sans, Noto Sans |
| Xfce | Adwaita, Adwaita-dark, Greybird | Adwaita, elementary-xfce, elementary-xfce-dark | DejaVu Sans, Noto Sans |

Puedes escribir cualquier otro nombre. Entonces el asistente avisa de que no sabe qué paquete lo trae: añade ese paquete en el paso Paquetes, o el escritorio usará el suyo por defecto.

## Cómo los aplica cada escritorio

- **KDE Plasma**: el tema es un esquema de color y se aplica al entrar en la sesión. Breeze es el esquema claro de Plasma y Breeze Dark el oscuro. El fondo también se aplica al entrar.
- **GNOME**: un tema cuyo nombre acaba en `-dark` también activa el estilo oscuro de GNOME, que siguen sus propias aplicaciones.
- **Xfce**: el fondo se aplica al entrar en todos los monitores activos y en todos los escritorios virtuales. Un monitor que se conecte después enseña el fondo de Xfce hasta el siguiente inicio de sesión.

El fondo es un color liso, escrito como `#rrggbb`.

## Ventanas de bienvenida

Un sistema live empieza con una carpeta personal nueva en cada arranque, así que las ventanas de bienvenida de KDE Plasma y GNOME se abrirían siempre. Distro Forge las marca como ya vistas. Las dos aplicaciones siguen instaladas y se pueden abrir desde el menú.
