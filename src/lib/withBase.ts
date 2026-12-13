// Root-relative paths ("/images/a.webp") must include the site's base path
// when the site is served from a sub-path. Absolute URLs are left as they are.
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}
