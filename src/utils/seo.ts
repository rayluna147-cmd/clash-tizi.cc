import { SITE } from '../data/site';

export function buildCanonical(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const normalized = clean === '/' || clean.endsWith('/') || clean.includes('.') ? clean : `${clean}/`;
  return new URL(normalized, SITE.url).toString();
}

export function buildPageTitle(title?: string, skipSuffix = false): string {
  if (!title) return SITE.defaultTitle;
  if (skipSuffix || title.includes(SITE.name)) return title;
  return `${title}｜${SITE.name}`;
}

export function formatDateCN(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return String(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
