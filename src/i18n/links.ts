import { landing, type Lang } from './landing';

export const repo = 'https://github.com/IzanVil/distro-forge';

export const homePath = (lang: Lang, base: string): string => (lang === 'en' ? base : `${base}es/`);

export const installPath = (lang: Lang, base: string): string => `${homePath(lang, base)}docs/install/`;

export const privacyPath = (lang: Lang, base: string): string => `${homePath(lang, base)}docs/privacy/`;

export const recipesPath = (lang: Lang, base: string): string => `${homePath(lang, base)}recipes/`;

export const newsPath = (lang: Lang, base: string): string => `${homePath(lang, base)}news/`;

export function navLinks(lang: Lang, base: string): [string, string][] {
  const t = landing[lang];
  const home = homePath(lang, base);
  return [
    [`${home}#wizard`, t.nav.product],
    [`${home}#compare`, t.nav.compare],
    [installPath(lang, base), t.nav.docs],
    [recipesPath(lang, base), t.nav.recipes],
    [newsPath(lang, base), t.nav.news],
    [repo, t.nav.source],
  ];
}

export function footerColumns(lang: Lang, base: string): { title: string; links: [string, string][] }[] {
  const t = landing[lang];
  const home = homePath(lang, base);
  return [
    {
      title: t.footer.product,
      links: [
        [`${home}#wizard`, t.nav.links.wizard.label],
        [`${home}#checks`, t.nav.links.checks.label],
        [`${home}#desktops`, t.nav.links.desktops.label],
        [`${home}#compare`, t.nav.compare],
      ],
    },
    {
      title: t.footer.docs,
      links: [
        [installPath(lang, base), t.footer.install],
        [recipesPath(lang, base), t.nav.recipes],
        [newsPath(lang, base), t.nav.news],
      ],
    },
    {
      title: t.footer.project,
      links: [
        [repo, t.footer.source],
        [`${repo}/releases`, t.footer.releases],
        [`${repo}/blob/master/LICENSE`, t.footer.license],
        [`${repo}/blob/master/SECURITY.md`, t.footer.security],
        [privacyPath(lang, base), t.footer.privacy],
      ],
    },
  ];
}
