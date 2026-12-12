---
title: Security notes
description: What Distro Forge exposes, what the live user can do, and how to report a vulnerability.
---

## Only your computer can use it

Distro Forge listens only on 127.0.0.1. Every request must be addressed to `localhost`, `127.0.0.1` or `[::1]`, and requests sent by other web sites are refused, including through DNS rebinding.

Builds run in a rootless Podman container as your own user. Distro Forge never asks for root.

## The live user

As in Debian's own live images, the live user's password is `live` and it can use `sudo` without a password. That is normal for a system that runs from a USB drive. But if you add `openssh-server` to an image, anyone on the same network can log in with that password and become root: change it with `passwd` as soon as the system starts.

## First-boot scripts

First-boot scripts run as root on the live system and do exactly what they say. Read a script before you add it to an image.

## Reporting a vulnerability

Do not open a public issue for a security problem. Report it privately on GitHub: open the [Security tab](https://github.com/IzanVil/distro-forge/security) of the repository and choose **Report a vulnerability**. Only the maintainer can see the report.

Say what an attacker can do, the steps to reproduce it, and the version or commit you tried. Only the latest release gets security fixes. Vulnerabilities in the Debian packages inside the images go to [Debian](https://www.debian.org/security/).
