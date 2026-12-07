import React from 'react';
import { ArrowRight, ShieldCheck } from './icons';
import { CountUp } from './CountUp';
import { PILLARS, SPECIALTIES } from '../data/billingData';
import { pageHref } from '../router';

// Home page: a photograph beside the three headline figures. The detail lives
// on the Why EHCS page.
export const ResultsBand: React.FC = () => (
  <section className="py-8 sm:py-12 bg-white border-y border-frost-300">
    <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
      <div className="lg:col-span-6">
        <div
          className="card-photo is-live rounded-3xl aspect-[16/10] lg:aspect-[16/9]"
          style={{ '--drift-time': '24s' } as React.CSSProperties}
        >
          <img
            src="/images/pages/results-1600.webp"
            srcSet="/images/pages/results-800.webp 800w, /images/pages/results-1600.webp 1600w"
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt="A physician talking with a patient in her office"
            width={1600}
            height={800}
            loading="lazy"
            decoding="async"
          />
          <div className="card-photo-shade" aria-hidden="true" />
          <p className="absolute left-4 bottom-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[11px] font-semibold text-navy">
            <ShieldCheck className="w-3.5 h-3.5 text-azure-600" weight="fill" />
            <span>More time with patients, less with payers</span>
          </p>
        </div>
      </div>

      <div className="lg:col-span-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-azure-600 mb-1">Why practices switch</p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-navy mb-5">Results you can measure</h2>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          {PILLARS.map((pillar) => (
            <div key={pillar.id} className="rounded-2xl spatial-inset p-4 flex flex-col-reverse justify-end">
              <dt className="text-xs text-slate-600 leading-snug mt-1">
                <span className="block font-semibold text-navy">{pillar.statLabel}</span>
                {pillar.title}
              </dt>
              <dd className="text-2xl sm:text-3xl font-bold text-azure-600 tracking-tight">
                <CountUp value={pillar.stat} />
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-[13px] font-semibold">
          <a href={pageHref('why-ehcs')} className="group inline-flex items-center gap-1 text-azure-600 hover:text-azure-700">
            Why EHCS <ArrowRight className="w-3.5 h-3.5 nudge" weight="bold" />
          </a>
          <a href={pageHref('specialties')} className="group inline-flex items-center gap-1 text-azure-600 hover:text-azure-700">
            {SPECIALTIES.length} specialties we bill for <ArrowRight className="w-3.5 h-3.5 nudge" weight="bold" />
          </a>
          <a href={pageHref('process')} className="group inline-flex items-center gap-1 text-azure-600 hover:text-azure-700">
            How onboarding works <ArrowRight className="w-3.5 h-3.5 nudge" weight="bold" />
          </a>
        </div>
      </div>
    </div>
  </section>
);
