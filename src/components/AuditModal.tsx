import React from 'react';
import { X } from 'lucide-react';
import { AuditForm } from './AuditForm';
import { Modal } from './Modal';

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSpecialty?: string;
  initialVolume?: number;
  initialDenialRate?: number;
}

export const AuditModal: React.FC<AuditModalProps> = ({
  isOpen,
  onClose,
  initialSpecialty,
  initialVolume,
  initialDenialRate
}) => {
  return (
    <Modal open={isOpen} onClose={onClose} label="Schedule a free practice revenue audit">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 p-1.5 rounded-full spatial-button text-slate-500 hover:text-navy"
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="mb-5 pr-8">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-azure-600">
          Complimentary practice audit
        </span>
        <h3 className="text-xl font-bold text-navy tracking-tight mt-1">
          Schedule your free practice revenue audit
        </h3>
        <p className="text-xs text-slate-600 mt-1">
          Find out where revenue is leaking and how EHCS can speed up your cash flow.
        </p>
      </div>

      <AuditForm
        initialSpecialty={initialSpecialty}
        initialVolume={initialVolume}
        initialDenialRate={initialDenialRate}
        onSuccess={onClose}
      />
    </Modal>
  );
};
