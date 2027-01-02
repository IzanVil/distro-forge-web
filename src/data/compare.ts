export interface Cell {
  en: string;
  es: string;
  source: string;
}

export const COLUMNS = ['startsFrom', 'interface', 'needsRoot', 'bootCheck', 'builds'] as const;

export type Column = (typeof COLUMNS)[number];

export type Tool = { id: string; name: string; url: string } & { [K in Column]?: Cell };

export const columnLabels: Record<Column, { en: string; es: string }> = {
  startsFrom: { en: 'Starts from', es: 'Parte de' },
  interface: { en: 'Interface', es: 'Interfaz' },
  needsRoot: { en: 'Root to build', es: 'Root para construir' },
  bootCheck: { en: 'Boot check', es: 'Prueba de arranque' },
  builds: { en: 'Builds', es: 'Construye' },
};

const FORGE = 'https://github.com/IzanVil/distro-forge';
const MANUAL = 'https://live-team.pages.debian.net/live-manual/';
const CUBIC = 'https://github.com/PJ-Singh-001/Cubic';
const EGGS = 'https://github.com/pieroproietti/penguins-eggs';
const MKOSI = 'https://github.com/systemd/mkosi';
const MKOSI_MAN = `${MKOSI}/blob/main/mkosi/resources/man/mkosi.1.md`;

export const tools: Tool[] = [
  {
    id: 'distro-forge',
    name: 'Distro Forge',
    url: FORGE,
    startsFrom: {
      en: 'Settings picked in a web page, built with live-build',
      es: 'Ajustes elegidos en una página web, construidos con live-build',
      source: `${FORGE}#distro-forge`,
    },
    interface: { en: 'A web page on your own computer', es: 'Una página web en tu propio ordenador', source: `${FORGE}#quick-start` },
    needsRoot: { en: 'No: rootless Podman', es: 'No: Podman sin root', source: `${FORGE}#what-it-does` },
    bootCheck: {
      en: 'Automatic, in QEMU, after every build',
      es: 'Automática, en QEMU, tras cada construcción',
      source: `${FORGE}#what-it-does`,
    },
    builds: { en: 'Debian live ISOs for amd64', es: 'ISOs live de Debian para amd64', source: `${FORGE}#status` },
  },
  {
    id: 'live-build',
    name: 'live-build by hand',
    url: MANUAL,
    startsFrom: {
      en: 'A config/ directory written by lb config',
      es: 'Un directorio config/ que escribe lb config',
      source: `${MANUAL}html/live-manual/overview-of-tools.en.html#live-build`,
    },
    interface: {
      en: 'Command line: lb config, lb build',
      es: 'Línea de órdenes: lb config, lb build',
      source: `${MANUAL}html/live-manual/overview-of-tools.en.html#live-build`,
    },
    needsRoot: { en: 'Yes: superuser access', es: 'Sí: acceso de superusuario', source: `${MANUAL}html/live-manual/installation.en.html` },
    bootCheck: {
      en: 'By hand: the manual shows QEMU and VirtualBox',
      es: 'A mano: el manual enseña QEMU y VirtualBox',
      source: `${MANUAL}html/live-manual/the-basics.en.html#testing-iso-with-qemu`,
    },
    builds: {
      en: 'ISO hybrid, hard disk and netboot images',
      es: 'Imágenes ISO híbridas, de disco duro y de arranque por red',
      source: `${MANUAL}html/live-manual/the-basics.en.html`,
    },
  },
  {
    id: 'cubic',
    name: 'Cubic',
    url: CUBIC,
    startsFrom: { en: 'An existing live ISO you pick', es: 'Una ISO live existente que eliges', source: `${CUBIC}/wiki/Project-Page` },
    interface: { en: 'Graphical wizard', es: 'Asistente gráfico', source: CUBIC },
    needsRoot: { en: 'No: it may not run as root', es: 'No: no se puede ejecutar como root', source: `${CUBIC}/wiki/Run-Cubic` },
    bootCheck: {
      en: 'On request: its Test button boots it in QEMU',
      es: 'Cuando la pides: su botón Test la arranca en QEMU',
      source: `${CUBIC}/wiki/Emulator`,
    },
    builds: {
      en: 'Live ISOs of Ubuntu- and Debian-based systems',
      es: 'ISOs live de sistemas basados en Ubuntu y Debian',
      source: CUBIC,
    },
  },
  {
    id: 'penguins-eggs',
    name: 'penguins-eggs',
    url: EGGS,
    startsFrom: { en: 'The system it runs on', es: 'El sistema en el que se ejecuta', source: EGGS },
    interface: {
      en: 'Command line, or a wizard in the terminal',
      es: 'Línea de órdenes, o un asistente en la terminal',
      source: `${EGGS}#installed-tools`,
    },
    needsRoot: {
      en: 'Yes: sudo eggs produce',
      es: 'Sí: sudo eggs produce',
      source: `${EGGS}#quick-usage`,
    },
    builds: {
      en: 'Hybrid live ISOs (UEFI and BIOS) of many distributions',
      es: 'ISOs live híbridas (UEFI y BIOS) de muchas distribuciones',
      source: `${EGGS}#installed-tools`,
    },
  },
  {
    id: 'mkosi',
    name: 'mkosi',
    url: MKOSI,
    startsFrom: {
      en: 'Distribution packages listed in config files',
      es: 'Paquetes de la distribución listados en ficheros de configuración',
      source: `${MKOSI_MAN}#content-section`,
    },
    interface: {
      en: 'Command line with config files',
      es: 'Línea de órdenes con ficheros de configuración',
      source: `${MKOSI_MAN}#command-line-verbs`,
    },
    needsRoot: { en: 'No, except with RepartOffline=no', es: 'No, salvo con RepartOffline=no', source: `${MKOSI_MAN}#build-section` },
    bootCheck: {
      en: 'On request: mkosi vm boots it in QEMU',
      es: 'Cuando la pides: mkosi vm la arranca en QEMU',
      source: `${MKOSI_MAN}#command-line-verbs`,
    },
    builds: {
      en: 'Disk images, directories and archives; no ISO format',
      es: 'Imágenes de disco, directorios y archivos; sin formato ISO',
      source: `${MKOSI_MAN}#output-section`,
    },
  },
];
