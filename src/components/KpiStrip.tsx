import React from 'react';
import { Layers } from 'lucide-react';
import { EHR_PLATFORMS } from '../data/billingData';

// The headline figures now sit in the hero, so this strip only carries the
// EHR/EMR platforms the team works inside.
export const KpiStrip: React.FC = () => {
  return (
    <section className="bg-white border-b border-frost-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-8">
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 rounded-xl spatial-icon flex items-center justify-center text-azure-600 shrink-0">
            <Layers className="w-4 h-4" />
          </span>
          <div>
            <h2 className="font-sans text-[13px] font-semibold text-navy tracking-normal">
              Works inside your EHR
            </h2>
            <p className="text-xs text-slate-600">No migration, no retraining</p>
          </div>
        </div>

        <ul className="flex flex-wrap gap-1.5">
          {EHR_PLATFORMS.map((platform) => (
            <li
              key={platform}
              className="px-2.5 py-1 rounded-full text-xs font-medium text-slate-700 bg-frost-100 border border-frost-300"
            >
              {platform}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
