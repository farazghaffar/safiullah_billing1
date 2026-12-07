import React from 'react';

const TRACE =
  'M0 16H40l6-3 6 3h10l4 4 6-18 7 26 5-12h12q8-8 16 0H150l6-3 6 3h10l4 4 6-18 7 26 5-12h12q8-8 16 0h18';

// Heart-monitor line. A faint trace stays still while a short bright segment
// travels along it. Colour comes from the text colour of the parent.
export const Ecg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 240 32" fill="none" aria-hidden="true" className={`ecg ${className}`}>
    <path d={TRACE} pathLength={1} className="ecg-base" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d={TRACE} pathLength={1} className="ecg-run" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
