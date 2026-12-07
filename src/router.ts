import { useEffect, useState } from 'react';

// Small History API router: pages live at /services, /faq and so on, with no
// "#" in the address. The host has to answer those paths with index.html; the
// rules for that are in public/_redirects, public/.htaccess and vercel.json.
export const PAGES = [
  { id: 'home', path: '', label: 'Home', title: 'Medical Billing & Revenue Cycle Management' },
  { id: 'services', path: 'services', label: 'Services', title: 'Services' },
  { id: 'specialties', path: 'specialties', label: 'Specialties', title: 'Specialties' },
  { id: 'why-ehcs', path: 'why-ehcs', label: 'Why EHCS', title: 'Why EHCS' },
  { id: 'process', path: 'process', label: 'Process', title: 'Our Process' },
  { id: 'roi-calculator', path: 'roi-calculator', label: 'ROI Calculator', title: 'ROI Calculator' },
  { id: 'faq', path: 'faq', label: 'FAQ', title: 'FAQ' },
  { id: 'audit', path: 'audit', label: 'Free Audit', title: 'Free Practice Audit' },
] as const;

export type PageId = (typeof PAGES)[number]['id'];

// '' when the site is served from the domain root, '/sub' when Vite's `base`
// puts it in a sub-folder.
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

// Names from the old single-page layout still land on the right page.
const LEGACY: Record<string, PageId> = {
  workflow: 'process',
  faqs: 'faq',
  testimonials: 'home',
};

export const pageHref = (id: PageId): string => {
  const page = PAGES.find((p) => p.id === id);
  return `${BASE}/${page ? page.path : ''}`;
};

const slugOf = (pathname: string): string => {
  const rest = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return rest.replace(/^\/+|\/+$/g, '').toLowerCase();
};

// The page a path points at, or null when it is not one of ours.
const matchPath = (pathname: string): PageId | null => {
  const slug = slugOf(pathname);
  if (!slug) return 'home';
  const match = PAGES.find((p) => p.path === slug);
  return match ? match.id : null;
};

const fromSlug = (slug: string): PageId => {
  const first = slug.split(/[/?]/)[0];
  if (!first) return 'home';
  const match = PAGES.find((p) => p.path === first);
  if (match) return match.id;
  if (first.startsWith('service-')) return 'services';
  return LEGACY[first] ?? 'home';
};

// Reads the address once on load. Old "#/services" links, trailing slashes and
// unknown paths are rewritten in place to the clean address.
const readLocation = (): PageId => {
  const { pathname, hash, search } = window.location;
  const oldHash = hash.replace(/^#\/?/, '').toLowerCase();
  const id = oldHash && matchPath(pathname) === 'home' ? fromSlug(oldHash) : fromSlug(slugOf(pathname));
  const clean = pageHref(id);
  if (pathname !== clean || hash) window.history.replaceState(null, '', clean + search);
  return id;
};

const listeners = new Set<() => void>();

export const navigate = (id: PageId) => {
  const href = pageHref(id);
  if (window.location.pathname === href) {
    window.scrollTo(0, 0);
    return;
  }
  window.history.pushState(null, '', href);
  listeners.forEach((fn) => fn());
};

// Plain <a href="/services"> links stay real links (open in new tab, copy
// address, work without JS routing) but a normal click swaps the page in place.
const onLinkClick = (e: MouseEvent) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = e.target instanceof Element ? e.target.closest('a') : null;
  if (!(link instanceof HTMLAnchorElement)) return;
  if ((link.target && link.target !== '_self') || link.hasAttribute('download')) return;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin || url.hash) return;
  const id = matchPath(url.pathname);
  if (!id) return;
  e.preventDefault();
  navigate(id);
};

export const usePage = (): PageId => {
  const [page, setPage] = useState<PageId>(readLocation);

  useEffect(() => {
    const sync = () => setPage(matchPath(window.location.pathname) ?? 'home');
    listeners.add(sync);
    window.addEventListener('popstate', sync);
    document.addEventListener('click', onLinkClick);
    return () => {
      listeners.delete(sync);
      window.removeEventListener('popstate', sync);
      document.removeEventListener('click', onLinkClick);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const entry = PAGES.find((p) => p.id === page);
    document.title = `${entry ? entry.title : 'Home'} | Elite Health Care Services (EHCS)`;
  }, [page]);

  return page;
};
