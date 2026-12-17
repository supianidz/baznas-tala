/** Current page path without `.html`, as the build sees `/profil.html`. */
export function currentPath(url: URL): string {
  return url.pathname.replace(/(?:\/index)?\.html$/, '') || '/';
}

/** A menu item is active on its own page and on pages below it, e.g. /program/kategori/x. */
export function isActivePath(path: string, href: string): boolean {
  return href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`);
}
