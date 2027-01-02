export type Lang = 'en' | 'es';

export interface Link {
  label: string;
  hint: string;
}

export interface Card {
  h3: string;
  p: string;
}

export interface LandingCopy {
  meta: { title: string; description: string };
  nav: {
    skip: string;
    main: string;
    product: string;
    build: string;
    see: string;
    links: { wizard: Link; checks: Link; how: Link; video: Link; times: Link; desktops: Link };
    card: { title: string; line: string; alt: string };
    compare: string;
    docs: string;
    recipes: string;
    news: string;
    source: string;
    menu: string;
    expand: string;
    language: string;
    theme: { label: string; dark: string; light: string; auto: string };
  };
  main: string;
  hero: {
    h1: string;
    lead: string;
    secondary: string;
    fact: string;
    art: string;
    card: { title: string; size: string; steps: [string, string, string]; status: string };
  };
  wizard: { h2: string; p: string; label: string };
  checks: {
    h2: string;
    p: string;
    packages: Card & { query: string; group: string; error: string; match: string; matchSub: string };
    scripts: Card & { notes: { title: string; code: string; body: string }[] };
    firmware: Card & {
      title: string;
      rows: { label: string; value: string }[];
      toggle: { label: string; sub: string };
    };
    files: Card & { status: string };
  };
  how: { h2: string; p: string; marker: string; alt: string; steps: { label: string; sub: string }[] };
  video: { h2: string; p: string; label: string; pause: string; play: string };
  times: { h2: string; figures: { value: string; unit: string; label: string }[]; note: string };
  desktops: { h2: string; p: string; label: string; items: { name: string; body: string; alt: string }[] };
  compare: { h2: string; p: string; tool: string; notStated: string };
  install: {
    h2: string;
    p: string;
    steps: { h3: string; p: string }[];
    copy: string;
    copied: string;
    copyFailed: string;
    guide: string;
  };
  faq: { h2: string; p: string; link: string; items: { q: string; a: string }[] };
  close: { h2: string; p: string };
  news: { title: string; lead: string; published: string; github: string; onlyEnglish: string };
  recipes: {
    title: string;
    lead: string;
    how: string;
    importLabel: string;
    guide: string;
    desktop: string;
    noDesktop: string;
    add: string;
    remove: string;
    size: string;
    tested: string;
    scripts: string;
    showScript: string;
    download: string;
  };
  notFound: { title: string; h1: string; p: string; home: string; docs: string };
  footer: {
    lede: string;
    product: string;
    docs: string;
    project: string;
    install: string;
    source: string;
    releases: string;
    license: string;
    security: string;
    privacy: string;
    copyright: string;
    trademarks: string;
    footnote: string;
  };
}

export const measuredOn = '2026-12-05';

export const landing: Record<Lang, LandingCopy> = {
  en: {
    meta: {
      title: 'Distro Forge: custom Debian live ISOs from a web wizard',
      description:
        'Pick a desktop, packages and settings in your browser. Distro Forge builds the Debian live ISO in rootless Podman and boots it in QEMU to test it.',
    },
    nav: {
      skip: 'Skip to content',
      main: 'Site',
      product: 'Product',
      build: 'Build',
      see: 'See it',
      links: {
        wizard: { label: 'Wizard', hint: 'Seven steps, from release to review' },
        checks: { label: 'Checks', hint: 'Mistakes caught before the build' },
        how: { label: 'Pipeline', hint: 'From Blueprint to booted ISO' },
        video: { label: 'Build video', hint: 'A KDE Plasma build, sped up' },
        times: { label: 'Build times', hint: 'Measured on Fedora with KVM' },
        desktops: { label: 'Desktops', hint: 'KDE Plasma, GNOME and Xfce' },
      },
      card: {
        title: 'Watch a real build',
        line: 'From the wizard to a booted desktop',
        alt: 'The Distro Forge build screen after a KDE Plasma build, with the boot test passed',
      },
      compare: 'Compare',
      docs: 'Docs',
      recipes: 'Recipes',
      news: 'News',
      source: 'GitHub',
      menu: 'Menu',
      expand: 'Show {label} links',
      language: 'Español',
      theme: { label: 'Select theme', dark: 'Dark', light: 'Light', auto: 'Auto' },
    },
    main: 'Install Distro Forge',
    hero: {
      h1: 'Custom Debian live ISOs, built and boot-tested',
      lead: 'Choose a desktop, packages and settings in a seven-step wizard. Distro Forge writes the live-build files, builds the image in rootless Podman and boots it in QEMU.',
      secondary: 'Watch a build',
      fact: 'A KDE Plasma image takes 16 minutes with a warm cache, boot test included.¹',
      art: 'The Distro Forge wizard on its Desktop step, with a finished 3.2\u00a0GB ISO that passed its boot test',
      card: {
        title: 'distro-forge-amd64.iso',
        size: '3.2\u00a0GB',
        steps: ['Built in Podman', 'Booted in QEMU', 'Ready to download'],
        status: 'Passed',
      },
    },
    wizard: {
      h2: 'The wizard, from Debian release to review',
      p: 'Seven steps: Base, Desktop, Packages, Appearance, System, Scripts and Review. In Distro Forge, each change updates the live-build files it will write. This copy is for looking through the steps: it builds nothing.',
      label: 'A copy of the Distro Forge wizard to look through. Only the buttons that change the step are on, and nothing you type is sent or built.',
    },
    checks: {
      h2: 'Mistakes caught before the ISO build starts',
      p: 'A misspelt package stops live-build halfway through. Distro Forge checks names, scripts and firmware while you are still choosing.',
      packages: {
        h3: 'Checks every Debian package name',
        p: 'The search reads the Debian archive index of your release and flags a name that does not exist.',
        query: 'neofetch',
        group: 'Debian trixie',
        error: 'Package "neofetch" does not exist in Debian trixie (main, non-free-firmware)',
        match: 'fastfetch',
        matchSub: 'neofetch-like tool for fetching system information',
      },
      scripts: {
        h3: 'Lints the live system’s first-boot scripts',
        p: 'ShellCheck reads each script before it goes into the image.',
        notes: [
          { title: 'welcome, line 3', code: 'SC2086', body: 'Double quote to prevent globbing and word splitting.' },
          { title: 'welcome, line 4', code: 'SC2164', body: "Use 'cd ... || exit' or 'cd ... || return' in case cd fails." },
        ],
      },
      firmware: {
        h3: 'Adds Debian firmware for real hardware',
        p: 'Wi-Fi, graphics and sound firmware comes from non-free-firmware, unless you untick it.',
        title: 'Base',
        rows: [
          { label: 'Debian release', value: 'Debian 13 trixie' },
          { label: 'Architecture', value: 'amd64, 64-bit PC' },
        ],
        toggle: {
          label: 'Include non-free firmware',
          sub: 'Wi-Fi, graphics and sound, about 500\u00a0MB',
        },
      },
      files: {
        h3: 'Shows the live-build files it will write',
        p: 'auto/config, the package lists and the hooks, updated as you change them.',
        status: '18 files',
      },
    },
    how: {
      h2: 'From Blueprint to booted ISO',
      p: 'Your choices are saved as a Blueprint. Distro Forge turns it into live-build files, runs live-build in a rootless Podman container and starts the ISO in QEMU without a window.',
      marker: 'The test passes when the live system reaches multi-user.target and prints a marker on the serial console.',
      alt: 'A Blueprint becomes live-build files, Podman builds the ISO with a package cache shared between builds, QEMU boots it, and the ISO is ready to download.',
      steps: [
        { label: 'Blueprint', sub: 'your choices' },
        { label: 'live-build files', sub: 'auto/config' },
        { label: 'Podman', sub: 'shared package cache' },
        { label: 'ISO', sub: 'hybrid image' },
        { label: 'QEMU boot test', sub: 'serial console' },
        { label: 'Download', sub: 'from the build page' },
      ],
    },
    video: {
      h2: 'A KDE Plasma build, start to finish',
      p: 'Recorded on Fedora and sped up: the wizard, the build log and the first boot in QEMU.',
      label: 'A KDE Plasma build in the Distro Forge wizard, sped up, then the new ISO starting in QEMU',
      pause: 'Pause the video',
      play: 'Play the video',
    },
    times: {
      h2: 'ISO build times, measured',
      figures: [
        { value: '5', unit: 'min', label: 'for a minimal image without a desktop' },
        { value: '16', unit: 'min', label: 'for the default KDE Plasma image' },
        { value: '945', unit: 'MB', label: 'is the size of the minimal ISO' },
        { value: '3.2', unit: 'GB', label: 'is the size of the KDE Plasma ISO' },
      ],
      note: '¹ Measured on {date} on Fedora with KVM and a warm package cache, non-free firmware included. The first build, with an empty cache, takes longer.',
    },
    desktops: {
      h2: 'KDE Plasma, GNOME, Xfce or no desktop',
      p: 'Each desktop comes with its display manager. These are the live systems on their first start, untouched but for one open menu.',
      label: 'Desktops',
      items: [
        {
          name: 'KDE Plasma',
          body: 'A taskbar along the bottom and settings for almost everything. It comes with SDDM, the login screen made for KDE Plasma.',
          alt: 'The KDE Plasma desktop of a Distro Forge ISO on its first start',
        },
        {
          name: 'GNOME',
          body: 'A clean top bar and an overview for windows and apps. It comes with GDM, the login screen made for GNOME.',
          alt: 'The GNOME desktop of a Distro Forge ISO on its first start',
        },
        {
          name: 'Xfce',
          body: 'Light and quick, a good fit for older hardware. It comes with LightDM, a small login screen that works with any desktop.',
          alt: 'The Xfce desktop of a Distro Forge ISO on its first start',
        },
      ],
    },
    compare: {
      h2: 'Other ways to make a live ISO',
      p: 'Distro Forge builds a new image from Debian packages. Other tools change an existing ISO or copy the system you are running.',
      tool: 'Tool',
      notStated: 'Not stated',
    },
    install: {
      h2: 'Install on Fedora or Ubuntu 26.04',
      p: 'Distro Forge needs Node.js 22.18, pnpm 10, Podman, QEMU 9.1, KVM, ShellCheck and 20\u00a0GB of free space.',
      steps: [
        { h3: 'Install what it needs', p: 'From your distribution, plus pnpm from pnpm.io.' },
        { h3: 'Get the code', p: 'Clone the repository and install its packages.' },
        { h3: 'Start it', p: 'It checks your system and opens in your browser.' },
      ],
      copy: 'Copy the commands',
      copied: 'Copied',
      copyFailed: 'Could not copy. Select the commands and copy them by hand.',
      guide: 'Read the install guide',
    },
    faq: {
      h2: 'Questions about Distro Forge',
      p: 'Short answers from the README.',
      link: 'Read the full README',
      items: [
        { q: 'Can Distro Forge install to a disk?', a: 'No. Version 1 builds live systems that run from a USB drive or a virtual machine.' },
        {
          q: 'What is the live user’s password?',
          a: 'It is live, with sudo and no password, as in Debian’s own live images. Change it with passwd if you add an SSH server.',
        },
        { q: 'Does it run on Ubuntu 24.04?', a: 'No. Its QEMU 8.2 cannot run the boot test, and its Node.js is version 18.' },
        { q: 'Does it build ISOs of other distributions or for ARM?', a: 'No. It builds Debian for 64-bit PCs (amd64) only.' },
        {
          q: 'Where are my ISOs kept?',
          a: 'In ~/.local/share/distro-forge/jobs, one folder per build. The build page also has a download button.',
        },
        { q: 'What is the Distro Forge license?', a: 'The GNU GPL version 3. The ISOs you build are yours.' },
      ],
    },
    close: { h2: 'Your own Debian live ISO', p: 'One command starts Distro Forge in your browser.' },
    news: {
      title: 'News',
      lead: 'What each version of Distro Forge brings, from its releases on GitHub.',
      published: 'Published on {date}',
      github: 'View this release on GitHub',
      onlyEnglish: 'The notes of this release are only in English.',
    },
    recipes: {
      title: 'Recipes',
      lead: 'Ready-made designs you can load in Distro Forge, change and build.',
      how: 'Download a recipe, open Distro Forge and choose {import} in the Base step.',
      importLabel: 'Import recipe',
      guide: 'How recipes work',
      desktop: 'Desktop',
      noDesktop: 'None',
      add: 'Adds',
      remove: 'Removes',
      size: 'ISO size',
      tested: 'Last built and boot-tested with {version} on {date}',
      scripts: 'This recipe has first-boot scripts. They run as root on the live system.',
      showScript: 'Read {name}',
      download: 'Download recipe',
    },
    notFound: {
      title: 'Page not found',
      h1: 'This page does not exist',
      p: 'The address may be mistyped, or the page moved when the docs changed.',
      home: 'Go to the home page',
      docs: 'Read the docs',
    },
    footer: {
      lede: 'A web wizard that builds Debian live ISOs and boot-tests them in QEMU.',
      product: 'Product',
      docs: 'Docs',
      project: 'Project',
      install: 'Install guide',
      source: 'Source code',
      releases: 'Releases',
      license: 'License',
      security: 'Security',
      privacy: 'Privacy',
      copyright: '© 2026-2027 Izan Vilchez Alcantara. Distro Forge is free software under the GNU GPL version 3.',
      trademarks:
        'Distro Forge is not affiliated with or endorsed by the Debian Project. Debian is a registered trademark of Software in the Public Interest, Inc. Other product names and logos are trademarks of their owners.',
      footnote: '¹ Measured on {date} on Fedora with KVM and a warm package cache.',
    },
  },
  es: {
    meta: {
      title: 'Distro Forge: ISOs live de Debian a medida desde un asistente web',
      description:
        'Elige escritorio, paquetes y ajustes en el navegador. Distro Forge construye la ISO live de Debian en Podman sin root y la arranca en QEMU para probarla.',
    },
    nav: {
      skip: 'Ir al contenido',
      main: 'Sitio web',
      product: 'Producto',
      build: 'Construir',
      see: 'Verlo',
      links: {
        wizard: { label: 'Asistente', hint: 'Siete pasos, de la versión a la revisión' },
        checks: { label: 'Comprobaciones', hint: 'Errores detectados antes de construir' },
        how: { label: 'Proceso', hint: 'Del Blueprint a la ISO arrancada' },
        video: { label: 'Vídeo de una build', hint: 'Una build de KDE Plasma, acelerada' },
        times: { label: 'Tiempos de build', hint: 'Medidos en Fedora con KVM' },
        desktops: { label: 'Escritorios', hint: 'KDE Plasma, GNOME y Xfce' },
      },
      card: {
        title: 'Mira una build real',
        line: 'Del asistente a un escritorio arrancado',
        alt: 'La pantalla de build de Distro Forge tras una build de KDE Plasma, con la prueba de arranque superada',
      },
      compare: 'Comparar',
      docs: 'Docs',
      recipes: 'Recetas',
      news: 'Novedades',
      source: 'GitHub',
      menu: 'Menú',
      expand: 'Mostrar los enlaces de {label}',
      language: 'English',
      theme: { label: 'Seleccionar tema', dark: 'Oscuro', light: 'Claro', auto: 'Automático' },
    },
    main: 'Instalar Distro Forge',
    hero: {
      h1: 'ISOs live de Debian a medida, construidas y probadas al arrancar',
      lead: 'Elige escritorio, paquetes y ajustes en un asistente de siete pasos. Distro Forge escribe los ficheros de live-build, construye la imagen en Podman sin root y la arranca en QEMU.',
      secondary: 'Ver una build',
      fact: 'Una imagen con KDE Plasma tarda 16 minutos con la caché llena, prueba de arranque incluida.¹',
      art: 'El asistente de Distro Forge en el paso Escritorio, con una ISO de 3,2\u00a0GB terminada que pasó su prueba de arranque',
      card: {
        title: 'distro-forge-amd64.iso',
        size: '3,2\u00a0GB',
        steps: ['Construida en Podman', 'Arrancada en QEMU', 'Lista para descargar'],
        status: 'Superada',
      },
    },
    wizard: {
      h2: 'El asistente, de la versión de Debian a la revisión',
      p: 'Siete pasos: Base, Escritorio, Paquetes, Apariencia, Sistema, Scripts y Revisar. En Distro Forge, cada cambio actualiza los ficheros de live-build que escribirá. Esta copia es para recorrer los pasos: no construye nada.',
      label: 'Una copia del asistente de Distro Forge para recorrer sus pasos. Solo están activos los botones que cambian de paso, y nada de lo que escribas se envía ni se construye.',
    },
    checks: {
      h2: 'Errores detectados antes de construir la ISO',
      p: 'Un paquete mal escrito detiene live-build a mitad de camino. Distro Forge revisa nombres, scripts y firmware mientras todavía estás eligiendo.',
      packages: {
        h3: 'Comprueba cada nombre de paquete de Debian',
        p: 'El buscador lee el índice del archivo de Debian de tu versión y marca los nombres que no existen.',
        query: 'neofetch',
        group: 'Debian trixie',
        error: 'El paquete "neofetch" no existe en Debian trixie (main, non-free-firmware)',
        match: 'fastfetch',
        matchSub: 'neofetch-like tool for fetching system information',
      },
      scripts: {
        h3: 'Revisa los scripts de primer arranque del sistema live',
        p: 'ShellCheck lee cada script antes de que entre en la imagen.',
        notes: [
          { title: 'welcome, línea 3', code: 'SC2086', body: 'Double quote to prevent globbing and word splitting.' },
          { title: 'welcome, línea 4', code: 'SC2164', body: "Use 'cd ... || exit' or 'cd ... || return' in case cd fails." },
        ],
      },
      firmware: {
        h3: 'Añade el firmware de Debian para hardware real',
        p: 'El firmware de Wi-Fi, gráficos y sonido sale de non-free-firmware, salvo que lo desmarques.',
        title: 'Base',
        rows: [
          { label: 'Versión de Debian', value: 'Debian 13 trixie' },
          { label: 'Arquitectura', value: 'amd64, PC de 64 bits' },
        ],
        toggle: {
          label: 'Incluir firmware no libre',
          sub: 'Wi-Fi, gráficos y sonido, unos 500\u00a0MB',
        },
      },
      files: {
        h3: 'Enseña los ficheros de live-build que escribirá',
        p: 'auto/config, las listas de paquetes y los hooks, al día mientras los cambias.',
        status: '18 ficheros',
      },
    },
    how: {
      h2: 'Del Blueprint a la ISO arrancada',
      p: 'Lo que eliges se guarda como un Blueprint. Distro Forge lo convierte en ficheros de live-build, ejecuta live-build en un contenedor de Podman sin root y arranca la ISO en QEMU sin ventana.',
      marker: 'La prueba se supera cuando el sistema live llega a multi-user.target y escribe una marca en la consola serie.',
      alt: 'Un Blueprint se convierte en ficheros de live-build, Podman construye la ISO con una caché de paquetes compartida entre builds, QEMU la arranca y la ISO queda lista para descargar.',
      steps: [
        { label: 'Blueprint', sub: 'lo que eliges' },
        { label: 'Ficheros live-build', sub: 'auto/config' },
        { label: 'Podman', sub: 'caché compartida' },
        { label: 'ISO', sub: 'imagen híbrida' },
        { label: 'Prueba en QEMU', sub: 'consola serie' },
        { label: 'Descarga', sub: 'desde la build' },
      ],
    },
    video: {
      h2: 'Una build de KDE Plasma, de principio a fin',
      p: 'Grabada en Fedora y acelerada: el asistente, el log de la build y el primer arranque en QEMU.',
      label: 'Una build de KDE Plasma en el asistente de Distro Forge, acelerada, y la ISO nueva arrancando en QEMU',
      pause: 'Pausar el vídeo',
      play: 'Reproducir el vídeo',
    },
    times: {
      h2: 'Tiempos de build de la ISO, medidos',
      figures: [
        { value: '5', unit: 'min', label: 'para una imagen mínima sin escritorio' },
        { value: '16', unit: 'min', label: 'para la imagen con KDE Plasma por defecto' },
        { value: '945', unit: 'MB', label: 'ocupa la ISO mínima' },
        { value: '3,2', unit: 'GB', label: 'ocupa la ISO con KDE Plasma' },
      ],
      note: '¹ Medido el {date} en Fedora con KVM y la caché de paquetes llena, con firmware no libre. La primera build, con la caché vacía, tarda más.',
    },
    desktops: {
      h2: 'KDE Plasma, GNOME, Xfce o sin escritorio',
      p: 'Cada escritorio llega con su gestor de inicio de sesión. Estos son los sistemas live en su primer arranque, sin tocar salvo un menú abierto.',
      label: 'Escritorios',
      items: [
        {
          name: 'KDE Plasma',
          body: 'Barra de tareas abajo y ajustes para casi todo. Viene con SDDM, la pantalla de inicio de sesión pensada para KDE Plasma.',
          alt: 'El escritorio KDE Plasma de una ISO de Distro Forge en su primer arranque',
        },
        {
          name: 'GNOME',
          body: 'Una barra superior limpia y una vista general de ventanas y aplicaciones. Viene con GDM, la pantalla de inicio de sesión pensada para GNOME.',
          alt: 'El escritorio GNOME de una ISO de Distro Forge en su primer arranque',
        },
        {
          name: 'Xfce',
          body: 'Ligero y rápido, ideal para equipos antiguos. Viene con LightDM, una pantalla de inicio de sesión ligera que sirve para cualquier escritorio.',
          alt: 'El escritorio Xfce de una ISO de Distro Forge en su primer arranque',
        },
      ],
    },
    compare: {
      h2: 'Otras formas de hacer una ISO live',
      p: 'Distro Forge construye una imagen nueva a partir de paquetes de Debian. Otras herramientas cambian una ISO que ya existe o copian el sistema que estás usando.',
      tool: 'Herramienta',
      notStated: 'No lo dice',
    },
    install: {
      h2: 'Instalar en Fedora o Ubuntu 26.04',
      p: 'Distro Forge necesita Node.js 22.18, pnpm 10, Podman, QEMU 9.1, KVM, ShellCheck y 20\u00a0GB libres.',
      steps: [
        { h3: 'Instala lo que necesita', p: 'Desde tu distribución, y pnpm desde pnpm.io.' },
        { h3: 'Descarga el código', p: 'Clona el repositorio e instala sus paquetes.' },
        { h3: 'Arráncalo', p: 'Revisa tu sistema y se abre en tu navegador.' },
      ],
      copy: 'Copiar las órdenes',
      copied: 'Copiadas',
      copyFailed: 'No se pudieron copiar. Selecciona las órdenes y cópialas a mano.',
      guide: 'Leer la guía de instalación',
    },
    faq: {
      h2: 'Preguntas sobre Distro Forge',
      p: 'Respuestas cortas sacadas del README.',
      link: 'Leer el README completo',
      items: [
        { q: '¿Distro Forge puede instalar en un disco?', a: 'No. La versión 1 construye sistemas live que funcionan desde un USB o una máquina virtual.' },
        {
          q: '¿Cuál es la contraseña del usuario live?',
          a: 'Es live, con sudo sin contraseña, como en las imágenes live de Debian. Cámbiala con passwd si añades un servidor SSH.',
        },
        { q: '¿Funciona en Ubuntu 24.04?', a: 'No. Su QEMU 8.2 no puede hacer la prueba de arranque y su Node.js es la versión 18.' },
        { q: '¿Construye ISOs de otras distribuciones o para ARM?', a: 'No. Solo construye Debian para PC de 64 bits (amd64).' },
        {
          q: '¿Dónde se guardan mis ISOs?',
          a: 'En ~/.local/share/distro-forge/jobs, una carpeta por build. La página de la build también tiene un botón de descarga.',
        },
        { q: '¿Qué licencia tiene Distro Forge?', a: 'La GNU GPL versión 3. Las ISOs que construyes son tuyas.' },
      ],
    },
    close: { h2: 'Tu propia ISO live de Debian', p: 'Una orden arranca Distro Forge en tu navegador.' },
    news: {
      title: 'Novedades',
      lead: 'Lo que trae cada versión de Distro Forge, sacado de sus releases en GitHub.',
      published: 'Publicada el {date}',
      github: 'Ver esta release en GitHub',
      onlyEnglish: 'Las notas de esta release solo están en inglés.',
    },
    recipes: {
      title: 'Recetas',
      lead: 'Diseños listos para cargar en Distro Forge, cambiar y construir.',
      how: 'Descarga una receta, abre Distro Forge y elige {import} en el paso Base.',
      importLabel: 'Importar receta',
      guide: 'Cómo funcionan las recetas',
      desktop: 'Escritorio',
      noDesktop: 'Ninguno',
      add: 'Añade',
      remove: 'Quita',
      size: 'Tamaño de la ISO',
      tested: 'Construida y arrancada por última vez con la {version} el {date}',
      scripts: 'Esta receta trae scripts de primer arranque. Se ejecutan como root en el sistema live.',
      showScript: 'Leer {name}',
      download: 'Descargar receta',
    },
    notFound: {
      title: 'Página no encontrada',
      h1: 'Esta página no existe',
      p: 'Puede que la dirección esté mal escrita o que la página se moviera al cambiar la documentación.',
      home: 'Ir a la portada',
      docs: 'Leer la documentación',
    },
    footer: {
      lede: 'Un asistente web que construye ISOs live de Debian y las prueba al arrancar en QEMU.',
      product: 'Producto',
      docs: 'Docs',
      project: 'Proyecto',
      install: 'Guía de instalación',
      source: 'Código fuente',
      releases: 'Versiones',
      license: 'Licencia',
      security: 'Seguridad',
      privacy: 'Privacidad',
      copyright: '© 2026-2027 Izan Vilchez Alcantara. Distro Forge es software libre con la GNU GPL versión 3.',
      trademarks:
        'Distro Forge no está afiliado al Proyecto Debian ni cuenta con su respaldo. Debian es una marca registrada de Software in the Public Interest, Inc. Los demás nombres y logos de productos son marcas de sus dueños.',
      footnote: '¹ Medido el {date} en Fedora con KVM y la caché de paquetes llena.',
    },
  },
};
