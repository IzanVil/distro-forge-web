import { Marked } from 'marked';

const marked = new Marked({
  gfm: true,
  walkTokens(token) {
    if (token.type === 'heading') token.depth = Math.min(6, Math.max(2, token.depth - 1));
  },
});

export const renderNotes = (markdown: string): string => marked.parse(markdown, { async: false });

export function formatDate(iso: string, lang: 'en' | 'es'): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
}
