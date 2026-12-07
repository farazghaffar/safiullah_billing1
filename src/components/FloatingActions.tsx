import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

interface FloatingActionsProps {
  onOpenAuditModal: () => void;
}

// The header already carries the phone number and the audit button on every
// page, so the only floating control left is "back to top" on long pages.
export const FloatingActions: React.FC<FloatingActionsProps> = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-4 right-4 z-40 w-11 h-11 rounded-full spatial-button text-azure-600 flex items-center justify-center shadow-lift"
      aria-label="Back to top"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};
