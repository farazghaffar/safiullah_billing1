import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Modal } from './Modal';
import { CardPhoto } from './CardPhoto';
import { CARD_GRID, ShowMoreButton, firstRows, useColumns, useGridMotion, useShowMore } from './ShowMore';
import {
  Ambulance,
  Aperture,
  ArrowRight,
  Baby,
  Bandaids,
  Bone,
  Brain,
  ChatsCircle,
  ChevronRight,
  Drop,
  Eye,
  FaceMask,
  Footprints,
  GenderFemale,
  Hand,
  HardHat,
  Heartbeat,
  Hospital,
  Microscope,
  Pill,
  Scan,
  Search,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Tag,
  Virus,
  X,
} from './icons';
import type { Icon } from './icons';
import { SPECIALTIES, SpecialtyItem } from '../data/billingData';

const SPECIALTY_ICONS: Record<string, Icon> = {
  asc: Hospital,
  'mental-health': ChatsCircle,
  'internal-medicine': Stethoscope,
  'allergy-immunology': Virus,
  pathology: Microscope,
  oncology: Syringe,
  obgyn: GenderFemale,
  neurology: Brain,
  podiatry: Footprints,
  pediatrics: Baby,
  psychiatry: Pill,
  'pain-management': Bone,
  cardiology: Heartbeat,
  anesthesia: FaceMask,
  gastroenterology: Aperture,
  radiology: Scan,
  ophthalmology: Eye,
  urology: Drop,
  'urgent-care': Ambulance,
  dermatology: Hand,
  'wound-care': Bandaids,
  'workers-comp': HardHat,
};

type TabId = 'all' | 'surgical' | 'primary' | 'diagnostics';

const inTab = (item: SpecialtyItem, tab: TabId): boolean => {
  if (tab === 'all') return true;
  if (tab === 'diagnostics') return item.category === 'diagnostics' || item.category === 'therapy';
  return item.category === tab;
};

const FILTER_TABS: Array<{ id: TabId; label: string }> = [
  { id: 'all', label: 'All specialties' },
  { id: 'surgical', label: 'Surgical & facility' },
  { id: 'primary', label: 'Primary & chronic' },
  { id: 'diagnostics', label: 'Diagnostics & therapy' },
];

interface SpecialtiesSectionProps {
  onSelectSpecialtyForAudit?: (specialtyName: string) => void;
  onOpenAuditModal: () => void;
}

export const SpecialtiesSection: React.FC<SpecialtiesSectionProps> = ({
  onSelectSpecialtyForAudit,
  onOpenAuditModal,
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<SpecialtyItem | null>(null);

  const query = searchQuery.trim().toLowerCase();

  const filteredSpecialties = useMemo(
    () =>
      SPECIALTIES.filter(
        (item) =>
          inTab(item, activeTab) &&
          (!query ||
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            item.codes.some((code) => code.toLowerCase().includes(query)))
      ),
    [activeTab, query]
  );

  // A search shows every match; otherwise the first row or two, then "Show more".
  const columns = useColumns();
  const limit = query ? filteredSpecialties.length : firstRows(columns);
  const { shown, expanded, setExpanded, hidden } = useShowMore(filteredSpecialties, limit);
  const gridRef = useGridMotion<HTMLDivElement>();
  const topRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => setExpanded(false), [activeTab, setExpanded]);

  const handleAuditClick = (specName: string) => {
    if (onSelectSpecialtyForAudit) {
      onSelectSpecialtyForAudit(specName);
    } else {
      onOpenAuditModal();
    }
  };

  return (
    <section id="specialties" className="py-8 sm:py-12 relative">
      <div className="wrap" ref={topRef}>
        {/* Filter bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-5 p-2 rounded-3xl spatial-inset">
          <div className="flex flex-wrap items-center justify-center gap-1.5 w-full md:w-auto">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const count = SPECIALTIES.filter((item) => inTab(item, tab.id)).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-2xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
                    isActive ? 'spatial-pill clay-azure text-azure-600' : 'text-slate-600 hover:text-navy hover:bg-white/60'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-white text-azure-700 font-bold' : 'bg-slate-200/60 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search specialty or code..."
              aria-label="Search specialties"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl text-base sm:text-xs neu-glass-input placeholder-slate-400 text-slate-700"
            />
          </div>
        </div>

        {/* Specialty cards */}
        <div ref={gridRef} className={CARD_GRID}>
          {shown.map((spec, idx) => {
            const IconComponent = SPECIALTY_ICONS[spec.id] ?? Stethoscope;
            return (
              <article
                key={spec.id}
                onClick={() => setSelectedSpecialty(spec)}
                className="spatial-card overflow-hidden flex flex-col cursor-pointer group"
              >
                <CardPhoto name={spec.id} index={idx} className="aspect-[16/9]">
                  <span className="absolute left-3 bottom-3 w-10 h-10 rounded-xl bg-white text-azure-600 flex items-center justify-center shadow-card">
                    <IconComponent className="w-5 h-5" weight="duotone" />
                  </span>
                  <span className="absolute top-3 right-3 flex items-center gap-1 text-[11px] font-semibold text-navy bg-white/95 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-mint-light" />
                    {spec.cleanClaimRate} clean
                  </span>
                </CardPhoto>

                <div className="p-4 flex flex-col flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-azure-600 mb-1">
                    {spec.categoryLabel}
                  </p>

                  <h3 className="text-[15px] font-bold text-navy leading-snug mb-1.5 group-hover:text-azure-600 transition-colors">
                    {spec.name}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-3 line-clamp-2">{spec.description}</p>

                  <div className="mt-auto pt-2.5 border-t border-frost-300 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSpecialty(spec);
                      }}
                      className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-xs font-semibold text-azure-600 hover:text-azure-700 spatial-button px-2.5 py-1 rounded-xl cursor-pointer focus:outline-none"
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3.5 h-3.5" weight="bold" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAuditClick(spec.name);
                      }}
                      className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-xs font-semibold text-azure-600 hover:text-azure-700 spatial-button px-2.5 py-1 rounded-xl cursor-pointer focus:outline-none"
                    >
                      <span>Audit</span>
                      <ArrowRight className="w-3.5 h-3.5 nudge" weight="bold" />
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
          noun="specialties"
          onToggle={() => setExpanded((open) => !open)}
          anchorRef={topRef}
        />

        {filteredSpecialties.length === 0 && (
          <div className="text-center py-8 p-6 rounded-3xl spatial-stage max-w-sm mx-auto">
            <p className="text-xs text-slate-600 mb-2">No matching specialty found for "{searchQuery}".</p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setSearchQuery('');
              }}
              className="text-xs font-bold text-azure-600 hover:underline"
            >
              Reset search &amp; filters
            </button>
          </div>
        )}
      </div>

      {/* Specialty Detail Modal with Smooth Backdrop Blur Transition */}
      <Modal open={Boolean(selectedSpecialty)} onClose={() => setSelectedSpecialty(null)} label={selectedSpecialty ? selectedSpecialty.name : ''}>
        {selectedSpecialty && (
          <>
              <button
                type="button"
                onClick={() => setSelectedSpecialty(null)}
                aria-label="Close"
                className="absolute top-7 right-7 z-10 p-1.5 rounded-full spatial-button text-slate-500 hover:text-navy transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              <CardPhoto name={selectedSpecialty.id} className="h-32 sm:h-40 rounded-2xl mb-4" />

              <div className="flex items-center gap-2 mb-2">
                <span className="text-[11px] font-bold text-azure-600 spatial-pill px-2.5 py-0.5 rounded-full">
                  {selectedSpecialty.categoryLabel}
                </span>
                <span className="text-[11px] font-bold text-mint-500 spatial-pill clay-mint px-2 py-0.5 rounded-md flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-mint" />
                  {selectedSpecialty.cleanClaimRate} First-Pass Clean Rate
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-navy tracking-tight mb-2">
                {selectedSpecialty.name}
              </h3>

              <div className="p-3.5 rounded-2xl spatial-inset mb-4">
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  {selectedSpecialty.description}
                </p>
              </div>

              {/* Codes in Recessed Tray */}
              <div className="mb-4 p-3 rounded-2xl spatial-inset">
                <div className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  <Tag className="w-3.5 h-3.5 text-azure-600" />
                  <span>Clinical Coding &amp; Modifier Scope</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSpecialty.codes.map((code, cIdx) => (
                    <span 
                      key={cIdx}
                      className="text-xs font-mono font-bold text-navy spatial-pill px-2.5 py-1 rounded-lg"
                    >
                      {code}
                    </span>
                  ))}
                </div>
              </div>

              {/* Advantage */}
              <div className="p-3.5 rounded-2xl spatial-pill clay-azure mb-5">
                <div className="flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-4 h-4 text-azure-600" weight="duotone" />
                  <span className="text-xs font-bold text-azure-700 uppercase tracking-wide">
                    EHCS Specialization Advantage
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {selectedSpecialty.keyHighlight}
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200/50">
                <button
                  type="button"
                  onClick={() => setSelectedSpecialty(null)}
                  className="px-4 py-2 rounded-xl spatial-button text-slate-600 hover:text-navy text-xs font-bold transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedSpecialty.name;
                    setSelectedSpecialty(null);
                    handleAuditClick(name);
                  }}
                  className="px-4 py-2 rounded-xl btn-primary text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <span>Schedule Practice Audit for {selectedSpecialty.name}</span>
                </button>
              </div>
          </>
        )}
      </Modal>
    </section>
  );
};
