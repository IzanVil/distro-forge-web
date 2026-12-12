import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://izanvil.github.io',
  base: '/distro-forge-web',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Distro Forge',
      logo: { src: './public/favicon.svg', alt: 'Distro Forge' },
      favicon: '/favicon.svg',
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
      sidebar: [{ label: 'Start', translations: { es: 'Empezar' }, items: [{ slug: 'docs/install' }] }],
    }),
  ],
});
