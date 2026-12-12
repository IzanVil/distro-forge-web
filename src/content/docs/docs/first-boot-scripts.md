---
title: First-boot scripts
description: Shell scripts that run when the live system starts, and how they are checked.
---

The Scripts step holds shell scripts that run as root when the live system starts. Use them to install extras, enable services or change settings.

## Writing a script

- **Name**: lowercase letters, digits, `_` and `-`. Scripts run in list order; move them up and down to change it.
- **Script**: runs with `/bin/sh` unless it starts with its own `#!` line. Windows line endings are fixed for you. A script can have at most 100,000 characters.

```sh
#!/bin/sh
apt-get install -y htop
```

## What is checked before a build

- **ShellCheck** checks every script before the build starts. An error blocks the build and shows the line, ShellCheck's message and its code, for example `Line 3: … (SC2086)`.
- A script whose `#!` line names another interpreter than `/bin/sh`, such as `#!/usr/bin/python3`, stops the build when the image lacks that interpreter, and the log names the script. An image without a desktop has no Python: add `python3` in the Packages step.

## When they run

The scripts run in order once the system has reached `multi-user.target` and the network is up, so a slow script never holds up the boot. Distro Forge waits up to 120 seconds for a network route and a name server; past that, the scripts run anyway. A failing script is reported and the next one still runs.

Their output goes to the system journal of the live system:

```sh
journalctl -u distro-forge-first-boot
```

A live system without persistence forgets everything on shutdown, so in practice the scripts run on every boot.
