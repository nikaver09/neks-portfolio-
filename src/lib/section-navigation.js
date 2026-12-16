// URL paths are separate from DOM IDs, which remain available to animations and accessibility.
export const sectionRoutes = {
  '/': 'hero',
  '/about': 'about',
  '/project': 'projects',
  '/process': 'process',
  '/skills': 'skills',
  '/experience': 'experience',
  '/details': 'details',
  '/contact': 'contact',
};

export function resolveSectionRoute(href, base) {
  try {
    const url = new URL(href, base);
    if (url.origin !== new URL(base).origin) return null;
    const path = url.pathname.replace(/\/+$/, '') || '/';
    if (!Object.hasOwn(sectionRoutes, path)) return null;
    const id = url.hash ? decodeURIComponent(url.hash.slice(1)) : sectionRoutes[path];
    const match = Object.entries(sectionRoutes).find(([, sectionId]) => sectionId === id);
    return match ? { id, href: match[0] + url.search } : null;
  } catch {
    return null;
  }
}
