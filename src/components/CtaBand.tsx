import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/billingData';
import { BackgroundVideo } from './BackgroundVideo';

interface CtaBandProps {
  onOpenAuditModal: () => void;
}

export const CtaBand: React.FC<CtaBandProps> = ({ onOpenAuditModal }) => {
  return (
    <section className="px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
      <div className="relative isolate overflow-hidden max-w-7xl mx-auto rounded-3xl bg-navy-900 text-white">
        <BackgroundVideo
          src="/videos/doctor-laptop.mp4"
          poster="/videos/doctor-laptop.jpg"
          position="70% 25%"
          className="-z-20"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/40 max-md:from-navy-950/90 max-md:to-navy-950/80"
          aria-hidden="true"
        />

        <div className="px-5 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-2">
              Find out what your practice is leaving unpaid
            </h2>
            <p className="text-sm text-slate-200">
              A free audit of your aging A/R, denials and coding, delivered in 48 hours. No obligation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenAuditModal}
              className="px-5 py-3 rounded-xl bg-white text-navy-900 hover:bg-azure-50 font-semibold text-sm flex items-center justify-center gap-2 transition-colors active:translate-y-px"
            >
              <span>Request free audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`}
              className="px-5 py-3 rounded-xl border border-white/35 hover:bg-white/10 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
