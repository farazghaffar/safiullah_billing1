import React, { useState } from 'react';
import { Modal } from './Modal';
import { DollarSign, ShieldCheck, TrendingUp, CheckCircle2, ArrowRight, X, ChevronRight } from 'lucide-react';
import { PILLARS, PillarItem } from '../data/billingData';

interface PillarsSectionProps {
  onOpenAuditModal: () => void;
}

export const PillarsSection: React.FC<PillarsSectionProps> = ({ onOpenAuditModal }) => {
  const [selectedPillar, setSelectedPillar] = useState<PillarItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'DollarSign': return DollarSign;
      case 'ShieldCheck': return ShieldCheck;
      case 'TrendingUp': return TrendingUp;
      default: return ShieldCheck;
    }
  };

  return (
    <section id="why-ehcs" className="py-8 sm:py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full neu-glass-pill mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-azure-600">
              Why Choose Elite Health Care Services (EHCS)
            </span>
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-navy tracking-tight mb-4">
            We Are Your Dedicated <br className="hidden sm:inline" />
            <span className="text-azure-600">
              Billing &amp; RCM Specialists
            </span>
          </h2>
          
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            We combine modern healthcare billing intelligence with genuine human attention, ensuring each decision protects your practice's cash flow and patient relationships.
          </p>
        </div>

        {/* 3 Core Pillar Cards with Tactile Spatial Clay Extrusion */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {PILLARS.map((pillar) => {
            const IconComponent = getIcon(pillar.iconName);
            return (
              <div
                key={pillar.id}
                onClick={() => setSelectedPillar(pillar)}
                className="p-5 rounded-2xl spatial-card flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl spatial-icon p-0.5 flex items-center justify-center">
                      <div className="w-full h-full bg-azure-600 rounded-[14px] flex items-center justify-center text-white">
                        <IconComponent className="w-6 h-6" />
                      </div>
                    </div>
                    <span className="text-sm font-bold text-slate-400 font-mono spatial-pill px-2.5 py-1 rounded-full">
                      Pillar {pillar.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-navy tracking-tight mb-1.5">
                    {pillar.title}
                  </h3>

                  <p className="text-xs font-semibold text-azure-600 mb-3">
                    {pillar.tagline}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed mb-5 font-normal">
                    {pillar.description}
                  </p>

                  {/* Bullet Points in Recessed Spatial Inset Tray */}
                  <div className="space-y-2 mb-6 p-3 rounded-2xl spatial-inset">
                    {pillar.bulletPoints.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-mint-500 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-700 leading-snug">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Highlight Stat with Raised Pill */}
                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
                  <div className="p-2 rounded-xl spatial-pill">
                    <span className="text-xl font-bold text-navy block leading-none">{pillar.stat}</span>
                    <p className="text-[11px] font-semibold text-slate-500 mt-0.5">{pillar.statLabel}</p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPillar(pillar);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl spatial-button text-xs font-bold text-azure-600 hover:text-azure-700 transition-colors cursor-pointer focus:outline-none"
                    aria-label={`View full details of ${pillar.title}`}
                  >
                    <span>Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="text-center">
          <button
            type="button"
            onClick={onOpenAuditModal}
            className="inline-flex items-center gap-2 max-w-full text-left text-xs font-semibold text-azure-600 hover:text-azure-700 spatial-pill px-4 py-2 rounded-2xl sm:rounded-full transition-colors"
          >
            <span>See how EHCS outperforms conventional in-house billing teams</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>

      </div>

      {/* Pillar Detail Modal with Smooth Backdrop Blur Transition */}
      <Modal open={Boolean(selectedPillar)} onClose={() => setSelectedPillar(null)} label={selectedPillar ? selectedPillar.title : ''}>
        {selectedPillar && (
          <>
              <button
                type="button"
                onClick={() => setSelectedPillar(null)}
                className="absolute top-5 right-5 p-1.5 rounded-full spatial-button text-slate-400 hover:text-navy transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-bold text-azure-600 spatial-pill px-2.5 py-0.5 rounded-full">
                  Strategic Pillar 0{selectedPillar.number}
                </span>
                <span className="text-[11px] font-semibold text-slate-600 spatial-pill px-2.5 py-0.5 rounded-full">
                  EHCS Core Foundation
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-navy tracking-tight mb-1">
                {selectedPillar.title}
              </h3>
              <p className="text-xs font-semibold text-azure-600 mb-3">
                {selectedPillar.tagline}
              </p>

              <div className="p-3.5 rounded-2xl spatial-inset mb-4">
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  {selectedPillar.description}
                </p>
              </div>

              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Proven Practice Advantages:
              </h4>
              <div className="space-y-2 mb-5">
                {selectedPillar.bulletPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2 p-2.5 rounded-xl spatial-pill">
                    <CheckCircle2 className="w-4 h-4 text-mint-500 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 font-medium">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-2xl spatial-pill clay-mint mb-5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase font-bold text-slate-500 block">Performance Metric</span>
                  <span className="text-xs font-semibold text-slate-700">{selectedPillar.statLabel}</span>
                </div>
                <span className="text-2xl font-bold text-navy">{selectedPillar.stat}</span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200/50">
                <button
                  type="button"
                  onClick={() => setSelectedPillar(null)}
                  className="px-4 py-2 rounded-xl spatial-button text-slate-600 hover:text-navy text-xs font-bold transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPillar(null);
                    onOpenAuditModal();
                  }}
                  className="px-4 py-2 rounded-xl btn-primary text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <span>Get Started with EHCS</span>
                </button>
              </div>
          </>
        )}
      </Modal>
    </section>
  );
};
