import React, { useRef } from 'react';
import { CardPhoto } from './CardPhoto';
import { ShowMoreButton, useColumns, useGridMotion, useShowMore } from './ShowMore';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  CreditCard,
  FileSpreadsheet,
  RefreshCw,
  Send,
  UserCheck,
} from './icons';
import type { Icon } from './icons';
import { WORKFLOW_STEPS } from '../data/billingData';

const STEP_ICONS: Record<string, Icon> = { UserCheck, FileSpreadsheet, Send, CreditCard, RefreshCw, BarChart3 };

const STEP_PHOTOS = ['reception-tablet', 'report-review', 'desk-laptop', 'receipts', 'document-review', 'charts'];

interface WorkflowSectionProps {
  onOpenAuditModal: () => void;
}

export const WorkflowSection: React.FC<WorkflowSectionProps> = ({ onOpenAuditModal }) => {
  // All six steps fit as two rows of three on laptops and up; phones and
  // tablets start with four.
  const columns = useColumns();
  const { shown, expanded, setExpanded, hidden } = useShowMore(WORKFLOW_STEPS, columns <= 2 ? 4 : WORKFLOW_STEPS.length);
  const gridRef = useGridMotion<HTMLOListElement>();
  const topRef = useRef<HTMLDivElement | null>(null);

  return (
    <section id="workflow" className="py-8 sm:py-12 relative">
      <div className="wrap" ref={topRef}>
        <ol ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {shown.map((stepItem, idx) => {
            const IconComponent = STEP_ICONS[stepItem.iconName] ?? CheckCircle2;

            return (
              <li key={stepItem.step} className="spatial-card overflow-hidden flex flex-col">
                <CardPhoto name={STEP_PHOTOS[stepItem.step - 1] ?? 'charts'} index={idx} className="aspect-[16/7]">
                  <span className="absolute left-4 bottom-4 flex items-center gap-2">
                    <span className="w-10 h-10 rounded-xl bg-white text-azure-600 flex items-center justify-center shadow-card">
                      <IconComponent className="w-5 h-5" weight="duotone" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-white">
                      Step {String(stepItem.step).padStart(2, '0')}
                    </span>
                  </span>
                  <span className="absolute top-3 right-3 flex items-center gap-1 text-[11px] font-semibold text-navy bg-white/95 px-2.5 py-0.5 rounded-full">
                    <Clock className="w-3 h-3 text-azure-600" weight="bold" />
                    {stepItem.sla}
                  </span>
                </CardPhoto>

                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <h3 className="text-base font-bold text-navy leading-snug mb-1.5">{stepItem.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{stepItem.description}</p>

                  <div className="mt-auto pt-2.5 border-t border-frost-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-mint-500 shrink-0" weight="fill" />
                    <span className="text-[11px] font-semibold text-slate-600">{stepItem.focus}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <ShowMoreButton
          expanded={expanded}
          hidden={hidden}
          noun="steps"
          onToggle={() => setExpanded((open) => !open)}
          anchorRef={topRef}
        />

        <div className="mt-6 p-5 sm:p-6 rounded-3xl spatial-stage flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h4 className="text-sm font-bold text-navy">7 to 14 days seamless transition</h4>
            <p className="text-xs text-slate-500">
              Zero interruption to existing billing streams. Direct EHR/clearinghouse integration.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAuditModal}
            className="group px-4 py-2 rounded-xl btn-primary text-white font-bold text-xs flex items-center gap-1.5 shrink-0"
          >
            <span>Review transition plan</span>
            <ArrowRight className="w-3.5 h-3.5 nudge" weight="bold" />
          </button>
        </div>
      </div>
    </section>
  );
};
