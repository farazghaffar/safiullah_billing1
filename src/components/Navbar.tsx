import React, { useEffect, useState } from 'react';
import { Phone, Activity, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/billingData';
import { PAGES, PageId, pageHref } from '../router';

interface NavbarProps {
  page: PageId;
  onOpenAuditModal: () => void;
}

const NAV_IDS: PageId[] = ['services', 'specialties', 'why-ehcs', 'process', 'roi-calculator', 'faq'];
const NAV_LINKS = PAGES.filter((p) => NAV_IDS.includes(p.id));

export const Navbar: React.FC<NavbarProps> = ({ page, onOpenAuditModal }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const tel = `tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`;

  // Close the mobile menu whenever the page changes or Escape is pressed.
  useEffect(() => setMenuOpen(false), [page]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-frost-300">
      <nav
        className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3"
        aria-label="Main"
      >
        <a href={pageHref('home')} className="flex items-center gap-2.5 shrink-0 min-w-0">
          <span className="w-9 h-9 rounded-xl bg-azure-600 flex items-center justify-center text-white shrink-0">
            <Activity className="w-5 h-5" />
          </span>
          <span className="flex flex-col leading-none min-w-0">
            <span className="font-bold text-navy text-base tracking-tight">{COMPANY_INFO.acronym}</span>
            <span className="text-[11px] font-medium text-slate-500 truncate hidden min-[400px]:block">
              {COMPANY_INFO.name}
            </span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-0.5 text-[13px] font-medium text-slate-600">
          {NAV_LINKS.map((link) => {
            const active = link.id === page;
            return (
              <a
                key={link.id}
                href={pageHref(link.id)}
                aria-current={active ? 'page' : undefined}
                className={`px-2.5 xl:px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  active ? 'text-azure-700 bg-azure-50 font-semibold' : 'hover:text-navy hover:bg-frost-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={tel}
            className="hidden md:flex lg:hidden xl:flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-semibold text-navy whitespace-nowrap hover:bg-frost-100 transition-colors"
          >
            <Phone className="w-4 h-4 text-azure-600" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>
          <a
            href={tel}
            className="md:hidden lg:block xl:hidden p-2.5 rounded-lg spatial-button text-azure-600"
            aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
          >
            <Phone className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onOpenAuditModal}
            className="px-4 py-2.5 rounded-lg text-[13px] font-semibold btn-primary whitespace-nowrap"
          >
            Free audit
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden p-2.5 rounded-lg spatial-button text-navy"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-frost-300 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 grid grid-cols-1 sm:grid-cols-2 gap-1 text-sm font-medium text-navy">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={pageHref(link.id)}
                onClick={() => setMenuOpen(false)}
                aria-current={link.id === page ? 'page' : undefined}
                className={`px-3 py-3 rounded-lg ${
                  link.id === page ? 'bg-azure-50 text-azure-700 font-semibold' : 'hover:bg-frost-100'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={tel}
              className="sm:col-span-2 mt-1 px-3 py-3 rounded-lg spatial-button flex items-center justify-center gap-2 font-semibold"
            >
              <Phone className="w-4 h-4 text-azure-600" />
              <span>Call {COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
