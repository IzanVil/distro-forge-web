---
title: La comprobación del sistema
description: Qué comprueba Distro Forge en tu ordenador y las órdenes que arreglan cada punto.
---

![La comprobación del sistema con todo listo](../../../../assets/docs/es/1-doctor.png)

Distro Forge construye y prueba las ISO con herramientas instaladas en tu ordenador. La comprobación del sistema se ejecuta al abrir Distro Forge y enseña lo que ha encontrado. No se puede construir hasta que pasen todos los puntos; **Volver a comprobar** la repite después de un arreglo.

Cada punto que falla enseña las órdenes que lo arreglan: órdenes `apt` cuando el ordenador usa Ubuntu, Debian o una distribución basada en ellas, y órdenes `dnf` en los demás casos.

## Los puntos

| Punto | Para qué | Arreglo en Fedora | Arreglo en Ubuntu o Debian |
|---|---|---|---|
| Podman | Ejecuta live-build en un contenedor, así que no se instala nada en tu sistema. | `sudo dnf install podman` | `sudo apt install podman` |
| Podman sin root | Las builds se ejecutan con tu propio usuario. Distro Forge nunca pide root. | Ejecuta Distro Forge con tu usuario normal y dale IDs subordinados (abajo). | lo mismo |
| QEMU 9.1 o posterior | Arranca cada ISO nueva en una máquina virtual para comprobar que arranca. | `sudo dnf install qemu-system-x86` | `sudo apt install qemu-system-x86` |
| Aceleración KVM | Sin ella, la prueba de arranque no puede arrancar cada ISO a tiempo. | Activa la virtualización (VT-x o AMD-V) en el firmware, ejecuta `sudo usermod -aG kvm $USER` y cierra y abre la sesión. | lo mismo |
| Espacio libre en disco | Las builds necesitan al menos 20 GB libres en la carpeta de datos. | Borra las builds que ya no necesites y ejecuta `podman system prune`. | lo mismo |
| ShellCheck | Revisa los scripts de primer arranque antes de una build. | `sudo dnf install ShellCheck` | `sudo apt install shellcheck` |

IDs subordinados para Podman sin root:

```sh
sudo usermod --add-subuids 100000-165535 --add-subgids 100000-165535 $USER
podman system migrate
```

Ubuntu 24.04 solo ofrece QEMU 8.2; Ubuntu 26.04 ofrece uno lo bastante reciente.
