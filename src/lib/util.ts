import { site } from '../config';

// Turns [label](url) in plain text into links. Everything else is escaped.
export function inlineMd(text: string) {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc(text).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
}

// Bolds your name in an author list.
export function authorsHtml(authors: string) {
  const esc = authors.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return esc.replace(site.name, `<strong>${site.name}</strong>`);
}

// With placeholders switched off, anything still marked placeholder that is
// only template text (case-study pages, beliefs, quotes) is left out.
export const visible = (flag?: boolean) => site.showPlaceholders || !flag;

export const showPh = (flag?: boolean) => Boolean(flag && site.showPlaceholders);

export function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
