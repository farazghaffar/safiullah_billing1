import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KpiStrip } from './components/KpiStrip';
import { HomeHighlights } from './components/HomeHighlights';
import { PillarsSection } from './components/PillarsSection';
import { RoiCalculator } from './components/RoiCalculator';
import { ServicesSection } from './components/ServicesSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { WorkflowSection } from './components/WorkflowSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { AuditFormSection } from './components/AuditFormSection';
import { CtaBand } from './components/CtaBand';
import { Footer } from './components/Footer';
import { AuditModal } from './components/AuditModal';
import { FloatingActions } from './components/FloatingActions';
import { usePage } from './router';

interface AuditPrefill {
  specialty?: string;
  volume?: number;
  denialRate?: number;
}

export const App: React.FC = () => {
  const page = usePage();
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [auditPrefill, setAuditPrefill] = useState<AuditPrefill>({});

  // Each open starts from what was just clicked, so a specialty picked earlier
  // never leaks into a later, unrelated audit request.
  const openAudit = (data: AuditPrefill = {}) => {
    setAuditPrefill(data);
    setIsAuditModalOpen(true);
  };

  // Fade sections up once as they scroll into view.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section')).slice(1);
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    sections.forEach((section) => {
      section.classList.add('reveal');
      observer.observe(section);
    });
    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove('reveal', 'is-in'));
    };
  }, [page]);

  const cta = <CtaBand onOpenAuditModal={() => openAudit()} />;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar page={page} onOpenAuditModal={() => openAudit()} />

      <main className="flex-1 pt-16">
        {page === 'home' && (
          <>
            <Hero onOpenAuditModal={() => openAudit()} />
            <KpiStrip />
            <HomeHighlights />
            <TestimonialsSection />
            {cta}
          </>
        )}

        {page === 'services' && (
          <>
            <ServicesSection onOpenAuditModal={() => openAudit()} />
            {cta}
          </>
        )}

        {page === 'specialties' && (
          <>
            <SpecialtiesSection
              onSelectSpecialtyForAudit={(specialty) => openAudit({ specialty })}
              onOpenAuditModal={() => openAudit()}
            />
            {cta}
          </>
        )}

        {page === 'why-ehcs' && (
          <>
            <PillarsSection onOpenAuditModal={() => openAudit()} />
            <TestimonialsSection />
            {cta}
          </>
        )}

        {page === 'process' && (
          <>
            <WorkflowSection onOpenAuditModal={() => openAudit()} />
            {cta}
          </>
        )}

        {page === 'roi-calculator' && (
          <>
            <RoiCalculator onOpenAuditModalWithData={(roi) => openAudit(roi)} />
            {cta}
          </>
        )}

        {page === 'faq' && (
          <>
            <FaqSection />
            {cta}
          </>
        )}

        {page === 'audit' && <AuditFormSection />}
      </main>

      <Footer onOpenAuditModal={() => openAudit()} />

      <AuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
        initialSpecialty={auditPrefill.specialty}
        initialVolume={auditPrefill.volume}
        initialDenialRate={auditPrefill.denialRate}
      />

      <FloatingActions onOpenAuditModal={() => openAudit()} />
    </div>
  );
};

export default App;
