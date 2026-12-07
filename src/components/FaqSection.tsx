import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS, COMPANY_INFO } from '../data/billingData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-8 sm:py-12 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full neu-glass-pill mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-azure-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-azure-600">
              Clear Answers for Healthcare Providers
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-navy tracking-tight mb-3">
            Frequently Asked <span className="text-azure-600">Questions</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 font-normal">
            Everything you need to know about partnering with EHCS, integrating with your EHR, and our performance guarantees.
          </p>
        </div>

        {/* Accordion List with Raised Spatial Clay Modules */}
        <div className="space-y-2.5">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className="rounded-3xl spatial-card overflow-hidden transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-controls={`${faq.id}-answer`}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-navy leading-snug">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${isOpen ? 'bg-azure-600 text-white rotate-180' : 'spatial-button text-azure-600'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div id={`${faq.id}-answer`} className="px-4 sm:px-5 pb-4 sm:pb-5">
                    <div className="p-4 rounded-2xl spatial-inset text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {faq.answer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Support Callout */}
        <div className="mt-8 text-center p-4 rounded-3xl spatial-stage clay-azure">
          <p className="text-xs font-semibold text-slate-700">
            Have a specialized question regarding payer contracts or ASC carve-outs?
          </p>
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`}
            className="text-xs font-bold text-azure-600 hover:underline mt-0.5 inline-block"
          >
            Speak with a senior billing specialist: {COMPANY_INFO.phoneDisplay}
          </a>
        </div>

      </div>
    </section>
  );
};
