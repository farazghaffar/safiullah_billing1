import { useEffect, useState } from 'react';

// Small hash router: pages live at #/services, #/faq and so on. Hash URLs work
// on any static host without server rewrite rules.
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

// Links from the old single-page layout still land on the right page.
const LEGACY: Record<string, PageId> = {
  services: 'services',
  specialties: 'specialties',
  workflow: 'process',
  faqs: 'faq',
  testimonials: 'home',
};

export const pageHref = (id: PageId): string => {
  const page = PAGES.find((p) => p.id === id);
  return `#/${page ? page.path : ''}`;
};

const parse = (hash: string): PageId => {
  const raw = hash.replace(/^#\/?/, '').split(/[/?]/)[0].toLowerCase();
  if (!raw) return 'home';
  const match = PAGES.find((p) => p.path === raw);
  if (match) return match.id;
  if (raw.startsWith('service-')) return 'services';
  return LEGACY[raw] ?? 'home';
};

export const navigate = (id: PageId) => {
  window.location.hash = pageHref(id);
};

export const usePage = (): PageId => {
  const [page, setPage] = useState<PageId>(() => parse(window.location.hash));

  useEffect(() => {
    const onChange = () => setPage(parse(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const entry = PAGES.find((p) => p.id === page);
    document.title = `${entry ? entry.title : 'Home'} | Elite Health Care Services (EHCS)`;
  }, [page]);

  return page;
};
