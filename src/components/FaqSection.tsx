import React, { useState } from 'react';
import { ChevronDown, Clock, Phone, ShieldCheck } from './icons';
import { Ecg } from './Ecg';
import { FAQS, COMPANY_INFO } from '../data/billingData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const tel = `tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`;

  return (
    <section id="faqs" className="py-8 sm:py-12 relative">
      <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
        {/* Questions */}
        <div className="lg:col-span-8 space-y-2.5">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div key={faq.id} className="spatial-card overflow-hidden">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-controls={`${faq.id}-answer`}
                    aria-expanded={isOpen}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 focus:outline-none"
                  >
                    <span className="font-sans text-sm sm:text-base font-bold text-navy leading-snug">{faq.question}</span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? 'bg-azure-600 text-white rotate-180' : 'spatial-button text-azure-600'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" weight="bold" />
                    </span>
                  </button>
                </h3>

                <div id={`${faq.id}-answer`} className={`acc ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
                  <div>
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                      <p className="p-4 rounded-2xl spatial-inset text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Talk to a person */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl bg-navy-900 text-white p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-sun-300 mb-2">Still have a question?</p>
          <h2 className="text-xl sm:text-2xl font-semibold mb-2">Speak with a senior billing specialist</h2>
          <p className="text-sm text-slate-200 mb-4">
            Payer contracts, ASC carve-outs or anything specific to your specialty: get a straight answer on the phone.
          </p>
          <Ecg className="h-5 w-36 text-sun-300 mb-5" />

          <a
            href={tel}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl btn-accent font-semibold text-sm mb-4"
          >
            <Phone className="w-4 h-4" weight="fill" />
            <span>{COMPANY_INFO.phoneDisplay}</span>
          </a>

          <ul className="space-y-2 text-xs text-slate-200">
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-sun-300 shrink-0" weight="duotone" />
              <span>24/7 helpline</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-sun-300 shrink-0" weight="duotone" />
              <span>HIPAA-compliant, AAPC-certified team</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
};
