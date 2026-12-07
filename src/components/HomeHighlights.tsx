import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { SERVICES, PILLARS, SPECIALTIES } from '../data/billingData';
import { pageHref } from '../router';

// Home-page summary: the full detail lives on the Services, Specialties and
// Why EHCS pages, so the landing page stays short.
export const HomeHighlights: React.FC = () => {
  return (
    <section className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Services */}
        <div className="lg:col-span-7">
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-azure-600 mb-1">What we do</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-navy">
                {SERVICES.length} services, one accountable team
              </h2>
            </div>
            <a
              href={pageHref('services')}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-azure-600 hover:text-azure-700 whitespace-nowrap"
            >
              All services <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a
                  href={pageHref('services')}
                  className="flex items-center gap-3 px-3.5 py-3 rounded-xl spatial-card group"
                >
                  <span className="text-[11px] font-mono font-semibold text-azure-600 w-5 shrink-0">
                    {service.number}
                  </span>
                  <span className="text-[13px] font-semibold text-navy flex-1 min-w-0 truncate">
                    {service.title}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-azure-600 shrink-0 transition-colors" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Why EHCS */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-azure-600 mb-1">Why practices switch</p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-navy mb-4">Results you can measure</h2>

          <ul className="rounded-2xl spatial-stage divide-y divide-frost-300">
            {PILLARS.map((pillar) => (
              <li key={pillar.id} className="flex items-center gap-4 p-4">
                <span className="text-xl sm:text-2xl font-bold text-azure-600 tracking-tight w-24 shrink-0">
                  {pillar.stat}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-semibold text-navy">{pillar.title}</span>
                  <span className="block text-xs text-slate-600">{pillar.statLabel}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-xs font-semibold">
            <a href={pageHref('why-ehcs')} className="inline-flex items-center gap-1 text-azure-600 hover:text-azure-700">
              Why EHCS <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a href={pageHref('specialties')} className="inline-flex items-center gap-1 text-azure-600 hover:text-azure-700">
              {SPECIALTIES.length} specialties we bill for <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
