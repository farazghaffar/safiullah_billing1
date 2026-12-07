import React, { useEffect, useState } from 'react';
import { Phone, Menu, X, ShieldCheck, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/billingData';
import { PAGES, PageId, pageHref } from '../router';
import { LogoMark } from './Logo';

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
    <>
      {/* Utility strip: scrolls away with the page, the menu bar below stays */}
      <div className="hidden md:block bg-navy-950 text-slate-300 text-xs">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between gap-6">
          <p className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-3.5 h-3.5 text-sun-400 shrink-0" />
            <span className="truncate">HIPAA-compliant billing &middot; AAPC-certified coders</span>
          </p>
          <a href={tel} className="flex items-center gap-2 font-semibold text-white hover:text-sun-300 transition-colors whitespace-nowrap">
            <Phone className="w-3.5 h-3.5 text-sun-400" />
            <span>24/7 helpline {COMPANY_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-frost-50 border-b border-frost-300">
        <nav
          className="max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3"
          aria-label="Main"
        >
          <a href={pageHref('home')} className="flex items-center gap-2.5 shrink-0 min-w-0" aria-label={`${COMPANY_INFO.name} home`}>
            <LogoMark className="w-10 h-10 shrink-0" />
            <span className="flex flex-col leading-none min-w-0">
              <span className="font-display font-semibold text-navy text-lg tracking-tight min-[460px]:hidden">
                {COMPANY_INFO.acronym}
              </span>
              <span className="font-display font-semibold text-navy text-[17px] tracking-tight whitespace-nowrap hidden min-[460px]:block">
                {COMPANY_INFO.name}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-azure-600 mt-1 whitespace-nowrap hidden min-[460px]:block">
                {COMPANY_INFO.acronym} &middot; Medical Billing
              </span>
            </span>
          </a>

          <div className="hidden lg:flex items-stretch h-full text-[13px] font-medium text-slate-600">
            {NAV_LINKS.map((link) => {
              const active = link.id === page;
              return (
                <a
                  key={link.id}
                  href={pageHref(link.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-2.5 xl:px-3.5 flex items-center whitespace-nowrap border-b-2 -mb-px transition-colors ${
                    active
                      ? 'border-sun-400 text-navy font-semibold'
                      : 'border-transparent hover:text-navy hover:border-frost-300'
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
              className="md:hidden p-2.5 rounded-lg spatial-button text-azure-600"
              aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onOpenAuditModal}
              className="px-4 py-2.5 rounded-lg text-[13px] font-semibold btn-primary whitespace-nowrap flex items-center gap-1.5"
            >
              <span>Free audit</span>
              <ArrowRight className="w-3.5 h-3.5 hidden sm:block" />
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
            className="lg:hidden absolute top-full inset-x-0 border-t border-b border-frost-300 bg-frost-50 shadow-lift max-h-[calc(100vh-4rem)] overflow-y-auto"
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
    </>
  );
};
