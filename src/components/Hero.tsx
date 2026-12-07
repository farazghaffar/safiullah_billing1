import React from 'react';
import { ArrowRight, Heartbeat, Phone, ShieldCheck, Star, TrendingUp } from './icons';
import { COMPANY_INFO } from '../data/billingData';
import { BackgroundVideo } from './BackgroundVideo';
import { CountUp } from './CountUp';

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
    <section className="relative overflow-hidden bg-navy-900 text-white">
      {/* One static wash of jade light behind the footage; no animation, no blur */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(55% 75% at 88% 8%, rgba(23,112,95,0.55), transparent 70%), radial-gradient(40% 60% at 0% 100%, rgba(233,177,68,0.10), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="wrap relative pt-8 pb-8 sm:pt-12 sm:pb-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-y-0 lg:gap-x-12">
          {/* Copy */}
          <div className="lg:col-span-6 lg:row-start-1 lg:self-end hero-rise">
            <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-slate-100 mb-5">
              <Heartbeat className="w-3.5 h-3.5 text-sun-300 beat shrink-0" weight="fill" />
              <span>Medical billing &amp; revenue cycle management</span>
            </p>

            <h1 className="text-[2.1rem] leading-[1.1] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06] 3xl:text-6xl font-semibold mb-4">
              Your practice gets paid faster.{' '}
              <span className="text-sun-300">We handle the billing.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl lg:mb-6">
              {COMPANY_INFO.name} ({COMPANY_INFO.acronym}) takes over coding, claims, credentialing
              and A/R follow-up, so your team spends its day with patients instead of payers.
            </p>
          </div>

          {/* Framed footage of a physician consult. In the page order it sits between
              the copy and the buttons, which is where it shows on phones and tablets;
              on desktop the grid places it in the right-hand column. */}
          <div className="relative lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:self-center">
            <div className="relative overflow-hidden rounded-[1.75rem] aspect-[16/10] sm:aspect-[16/8] lg:aspect-[5/4] 2xl:aspect-[16/11] bg-navy-800 ring-1 ring-white/15 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
              <BackgroundVideo
                src="/videos/doctors-team.mp4"
                poster="/videos/doctors-team.jpg"
                position="55% 30%"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"
                aria-hidden="true"
              />

              <p className="absolute top-3 right-3 sm:top-4 sm:right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-950/80 border border-white/15 text-[11px] font-semibold text-white">
                <ShieldCheck className="w-3.5 h-3.5 text-mint" weight="fill" />
                <span>HIPAA &amp; HITECH compliant</span>
              </p>

              <div className="absolute left-3 bottom-3 sm:left-4 sm:bottom-4 w-52 sm:w-60 p-3.5 rounded-2xl bg-white text-navy shadow-lift">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-medium text-slate-500">Clean claim rate</span>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-azure-600 whitespace-nowrap">
                    <TrendingUp className="w-3 h-3" weight="bold" />
                    +14.2%
                  </span>
                </div>
                <div className="flex items-end justify-between gap-3">
                  <span className="text-2xl font-bold tracking-tight leading-none">
                    <CountUp value={COMPANY_INFO.stats.cleanClaims} />
                  </span>
                  <svg className="w-24 h-8" viewBox="0 0 200 40" fill="none" aria-hidden="true">
                    <path
                      className="spark-line"
                      d="M2,32 Q30,28 60,22 T120,15 T160,9 T198,5"
                      stroke="#17705F"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <circle cx="198" cy="5" r="4.5" fill="#E9B144" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start hero-rise">
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                type="button"
                onClick={onOpenAuditModal}
                className="group px-5 py-3 rounded-xl btn-accent font-semibold text-sm flex items-center justify-center gap-2"
              >
                <span>Get a free practice audit</span>
                <ArrowRight className="w-4 h-4 nudge" weight="bold" />
              </button>
              <a
                href={tel}
                className="px-5 py-3 rounded-xl border border-white/30 hover:bg-white/10 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-sun-300" weight="fill" />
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
                    <Star key={i} className="w-3.5 h-3.5 text-sun-400" weight="fill" />
                  ))}
                  <span className="font-semibold text-white ml-1.5">4.9 / 5</span>
                </div>
                <span>Trusted by {COMPANY_INFO.stats.providers} healthcare providers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key figures */}
        <dl className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden bg-white/10 border border-white/10">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-navy-900 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col-reverse justify-end">
              <dt className="text-[11px] sm:text-xs text-slate-300">{stat.label}</dt>
              <dd className="text-xl sm:text-2xl 2xl:text-3xl font-bold text-sun-300 tracking-tight">
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
