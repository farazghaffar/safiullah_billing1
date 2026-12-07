import React from 'react';
import { ArrowRight, Phone, ShieldCheck, Star } from 'lucide-react';
import { COMPANY_INFO } from '../data/billingData';
import { BackgroundVideo } from './BackgroundVideo';

interface HeroProps {
  onOpenAuditModal: () => void;
}

const STATS = [
  { value: COMPANY_INFO.stats.cleanClaims, label: 'Clean claim rate' },
  { value: COMPANY_INFO.stats.dar, label: 'Average days in A/R' },
  { value: '35%', label: 'Average revenue lift in 90 days' },
  { value: COMPANY_INFO.stats.claimsVolume, label: 'Claims processed a year' },
];

export const Hero: React.FC<HeroProps> = ({ onOpenAuditModal }) => {
  const tel = `tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`;

  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      {/* Real footage of a physician consult, dimmed so the copy stays readable */}
      <BackgroundVideo
        src="/videos/doctors-team.mp4"
        poster="/videos/doctors-team.jpg"
        position="62% 30%"
        className="-z-20"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/35 max-md:from-navy-950/90 max-md:via-navy-950/85 max-md:to-navy-950/75"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-16 sm:pb-10 lg:pt-20">
        <div className="max-w-2xl hero-rise">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-azure-200 mb-4">
            <ShieldCheck className="w-4 h-4 text-mint shrink-0" />
            <span>HIPAA-compliant medical billing &amp; revenue cycle management</span>
          </p>

          <h1 className="text-[2rem] leading-[1.12] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] font-semibold mb-4">
            Your practice gets paid faster. We handle the billing.
          </h1>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl mb-6">
            {COMPANY_INFO.name} ({COMPANY_INFO.acronym}) takes over coding, claims, credentialing
            and A/R follow-up, so your team spends its day with patients instead of payers.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <button
              type="button"
              onClick={onOpenAuditModal}
              className="px-5 py-3 rounded-xl bg-white text-navy-900 hover:bg-azure-50 font-semibold text-sm flex items-center justify-center gap-2 transition-colors active:translate-y-px"
            >
              <span>Get a free practice audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={tel}
              className="px-5 py-3 rounded-xl border border-white/35 hover:bg-white/10 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {['michael-vance', 'sarah-jenkins', 'robert-sterling'].map((name) => (
                <img
                  key={name}
                  src={`/images/doctor-${name}.jpg`}
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full ring-2 ring-navy-900 object-cover"
                  decoding="async"
                />
              ))}
            </div>
            <div className="text-xs text-slate-200">
              <div className="flex items-center gap-0.5 mb-0.5" aria-label="Rated 4.9 out of 5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
                <span className="font-semibold text-white ml-1.5">4.9 / 5</span>
              </div>
              <span>Trusted by {COMPANY_INFO.stats.providers} healthcare providers</span>
            </div>
          </div>
        </div>

        {/* Key figures */}
        <dl className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden bg-white/15 border border-white/15">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-navy-950/75 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col-reverse justify-end">
              <dt className="text-[11px] sm:text-xs text-slate-300">{stat.label}</dt>
              <dd className="text-xl sm:text-2xl font-bold text-white tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
