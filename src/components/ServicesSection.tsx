import React, { useRef, useState } from 'react';
import { Modal } from './Modal';
import { CardPhoto } from './CardPhoto';
import { CARD_GRID, ShowMoreButton, firstRows, useColumns, useGridMotion, useShowMore } from './ShowMore';
import {
  Activity,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  Globe,
  Headphones,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from './icons';
import type { Icon } from './icons';
import { SERVICES, ServiceItem } from '../data/billingData';
import { pageHref } from '../router';

const SERVICE_ICONS: Record<string, Icon> = {
  FileCheck2,
  Activity,
  ShieldCheck,
  Award,
  TrendingUp,
  Headphones,
  Clock,
  CheckCircle2,
  Users,
  Globe,
};

const getServiceIcon = (iconName: string): Icon => SERVICE_ICONS[iconName] ?? Sparkles;

interface ServicesSectionProps {
  onOpenAuditModal: () => void;
  /** Home page version: short heading, link to the full page, no closing banner. */
  preview?: boolean;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenAuditModal, preview = false }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const columns = useColumns();
  const { shown, expanded, setExpanded, hidden } = useShowMore(SERVICES, firstRows(columns));
  const gridRef = useGridMotion<HTMLDivElement>();
  const topRef = useRef<HTMLDivElement | null>(null);

  return (
    <section id="services" className="py-8 sm:py-12 relative">
      <div className="wrap" ref={topRef}>
        {preview && (
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-azure-600 mb-1">What we do</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-navy">
                {SERVICES.length} services, one accountable team
              </h2>
            </div>
            <a
              href={pageHref('services')}
              className="group hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-azure-600 hover:text-azure-700 whitespace-nowrap"
            >
              All services <ArrowRight className="w-3.5 h-3.5 nudge" weight="bold" />
            </a>
          </div>
        )}

        {/* Service cards: one row of 4 to 6 first, the rest behind "Show more" */}
        <div ref={gridRef} className={CARD_GRID}>
          {shown.map((service, idx) => {
            const IconComponent = getServiceIcon(service.iconName);
            return (
              <article
                id={`service-${service.id}`}
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="spatial-card overflow-hidden flex flex-col cursor-pointer group"
              >
                <CardPhoto name={service.id} index={idx} className="aspect-[16/9]">
                  <span className="absolute left-3 bottom-3 w-10 h-10 rounded-xl bg-white text-azure-600 flex items-center justify-center shadow-card">
                    <IconComponent className="w-5 h-5" weight="duotone" />
                  </span>
                  <span className="absolute right-3 bottom-3 text-[11px] font-mono font-semibold text-white/90">
                    {service.number} / {SERVICES.length}
                  </span>
                  {service.badge && (
                    <span className="absolute top-3 right-3 text-[11px] font-semibold text-navy bg-white/95 px-2.5 py-0.5 rounded-full">
                      {service.badge}
                    </span>
                  )}
                </CardPhoto>

                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-[15px] font-bold text-navy leading-snug mb-1.5 group-hover:text-azure-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">{service.shortDesc}</p>

                  <div className="mt-auto pt-3 border-t border-frost-300 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-medium text-slate-500 min-w-0 leading-snug">{service.sla}</span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedService(service);
                      }}
                      className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-xs font-semibold text-azure-600 hover:text-azure-700 spatial-button px-3 py-1.5 rounded-xl cursor-pointer focus:outline-none"
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3.5 h-3.5 nudge" weight="bold" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <ShowMoreButton
          expanded={expanded}
          hidden={hidden}
          noun="services"
          onToggle={() => setExpanded((open) => !open)}
          anchorRef={topRef}
        />

        {!preview && (
          <div className="mt-8 p-6 sm:p-7 rounded-3xl spatial-stage flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="max-w-xl text-center md:text-left">
              <h3 className="text-lg font-bold text-navy mb-1">Need a customized billing combination?</h3>
              <p className="text-xs text-slate-600">
                We bundle specific services (e.g. credentialing + A/R clean-up + coding) to match your practice's exact bottlenecks.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAuditModal}
              className="group px-5 py-2.5 rounded-xl btn-primary text-white font-bold text-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <span>Request practice proposal</span>
              <ArrowRight className="w-3.5 h-3.5 nudge" weight="bold" />
            </button>
          </div>
        )}
      </div>

      {/* Expandable Service Detail Modal with Smooth Backdrop Blur Transition */}
      <Modal open={Boolean(selectedService)} onClose={() => setSelectedService(null)} label={selectedService ? selectedService.title : ''}>
        {selectedService && (
          <>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close"
                className="absolute top-7 right-7 z-10 p-1.5 rounded-full spatial-button text-slate-500 hover:text-navy transition-colors focus:outline-none cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <CardPhoto name={selectedService.id} className="h-32 sm:h-40 rounded-2xl mb-4" />

              {/* Modal Header with Graphic Banner */}
              <div className="flex items-center gap-4 mb-4 p-3 rounded-2xl spatial-inset">
                {(() => {
                  const ModalIcon = getServiceIcon(selectedService.iconName);
                  return (
                    <div className="w-12 h-12 rounded-xl spatial-icon shrink-0 flex items-center justify-center text-azure-600">
                      <ModalIcon className="w-6 h-6" weight="duotone" />
                    </div>
                  );
                })()}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold text-azure-600 spatial-pill px-2.5 py-0.5 rounded-full">
                      Service {selectedService.number} of {SERVICES.length}
                    </span>
                    {selectedService.badge && (
                      <span className="text-[11px] font-semibold text-slate-600 spatial-pill px-2.5 py-0.5 rounded-full">
                        {selectedService.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-navy tracking-tight">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl spatial-inset mb-4">
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  {selectedService.fullCopy}
                </p>
              </div>

              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Included Deliverables:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                {selectedService.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 p-2 rounded-xl spatial-pill">
                    <CheckCircle2 className="w-3.5 h-3.5 text-mint-500 shrink-0 mt-0.5" weight="fill" />
                    <span className="text-xs text-slate-700 font-medium">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2.5 p-3 rounded-2xl spatial-inset mb-5 text-xs">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase block">Execution SLA</span>
                  <span className="font-bold text-navy">{selectedService.sla}</span>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase block">Deliverables</span>
                  <span className="font-bold text-navy">{selectedService.deliverables}</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200/50">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2 rounded-xl spatial-button text-slate-600 hover:text-navy text-xs font-bold transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedService(null);
                    onOpenAuditModal();
                  }}
                  className="px-4 py-2 rounded-xl btn-primary text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Request Audit for This Service</span>
                </button>
              </div>
          </>
        )}
      </Modal>
    </section>
  );
};