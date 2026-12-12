import type { Release } from './releases';

export function newsSidebar(releases: Release[], title: string) {
  return [
    { label: title, link: '/news/' },
    ...releases.map((release) => ({ label: `Distro Forge ${release.name}`, link: `/news/${release.tag}/` })),
  ];
}
