import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://izanvil.github.io',
  base: '/distro-forge-web',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Distro Forge',
      disable404Route: true,
      head: [{ tag: 'meta', attrs: { property: 'og:image', content: 'https://izanvil.github.io/distro-forge-web/share.jpg' } }],
      logo: { src: './public/favicon.svg', alt: 'Distro Forge' },
      favicon: '/favicon.svg',
      components: {
        Header: './src/components/starlight/Header.astro',
        Footer: './src/components/starlight/Footer.astro',
        MobileMenuFooter: './src/components/starlight/MobileMenuFooter.astro',
      },
      customCss: [
        '@fontsource-variable/archivo/wdth.css',
        '@fontsource-variable/martian-mono/wdth.css',
        './src/styles/tokens.css',
        './src/styles/starlight.css',
      ],
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español', lang: 'es' },
      },
      sidebar: [
        { label: 'Start', translations: { es: 'Empezar' }, items: [{ slug: 'docs/install' }, { slug: 'docs/update' }, { slug: 'docs/first-build' }] },
        { label: 'Guides', translations: { es: 'Guías' }, items: [{ slug: 'docs/packages-and-firmware' }, { slug: 'docs/appearance' }, { slug: 'docs/first-boot-scripts' }, { slug: 'docs/recipes' }, { slug: 'docs/builds-and-files' }] },
        { label: 'Reference', translations: { es: 'Referencia' }, items: [{ slug: 'docs/blueprint' }, { slug: 'docs/boot-test' }, { slug: 'docs/system-check' }] },
        { label: 'Help', translations: { es: 'Ayuda' }, items: [{ slug: 'docs/troubleshooting' }, { slug: 'docs/security' }, { slug: 'docs/privacy' }, { slug: 'docs/license' }] },
      ],
    }),
  ],
});
