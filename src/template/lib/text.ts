import { standInOf } from './sample';

/** A real link: http(s), mailto or tel. "#" and empty values are placeholders, not links. */
export const isLink = (url: string): boolean => /^(https?:|mailto:|tel:)/i.test(url.trim());

export const isExternal = (url: string): boolean => /^https?:/i.test(url);

/** The address as people read it on paper: no protocol, no "www.", no trailing slash. */
export const written = (url: string): string =>
  url.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/[/?#]+$/, '');

const FILLER = new Set(['in', 'u', 'user', 'users', 'company', 'channel', 'c', 'pub', 'people', 'profile']);

/** "@samrivera" for a profile address (linkedin.com/in/samrivera, github.com/samrivera, x.com/@samrivera); "" if none. */
export const handleOf = (link: string): string => {
  const url = standInOf(link);
  let path: string[];
  try {
    path = new URL(/^https?:/i.test(url) ? url : `https://${url}`).pathname.split('/').filter(Boolean);
  } catch {
    return '';
  }
  const name = path.find((part) => !FILLER.has(part.toLowerCase()));
  return name ? `@${decodeURIComponent(name).replace(/^@/, '')}` : '';
};

export const telHref = (phone: string): string => `tel:${phone.replace(/[^\d+]/g, '')}`;

const escape = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// A number that carries a result: 40%, 3x, 20+, 1.5M+.
const METRIC = /(\d[\d.,]*\s?(?:%|[kKmM]\+?|x\b|\+))/g;

/** One bullet as HTML: escaped, `**bold**` and result numbers lifted out (still plain text for an ATS). */
export const richLine = (line: string): string =>
  line
    .split(/\*\*(.+?)\*\*/g)
    .map((part, index) =>
      index % 2 === 1
        ? `<strong class="metric">${escape(part)}</strong>`
        : escape(part).replace(METRIC, '<span class="metric">$1</span>'),
    )
    .join('');

/** A period that runs until today ("2021 — Present") marks the current job. */
export const isCurrent = (period: string): boolean =>
  /present|current|now|today|ongoing|halen|günümüz|devam/i.test(period);
