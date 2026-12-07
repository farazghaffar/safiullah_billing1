import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KpiStrip } from './components/KpiStrip';
import { ResultsBand } from './components/ResultsBand';
import { PageHeader } from './components/PageHeader';
import { Calculator, FileCheck2, HelpCircle, Layers, ShieldCheck, Stethoscope, Workflow } from './components/icons';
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

      {/* The key remounts the page wrapper on navigation so it fades in once. */}
      <main key={page} className="flex-1 page-in">
        {page === 'home' && (
          <>
            <Hero onOpenAuditModal={() => openAudit()} />
            <KpiStrip />
            <ServicesSection preview onOpenAuditModal={() => openAudit()} />
            <ResultsBand />
            <TestimonialsSection />
            {cta}
          </>
        )}

        {page === 'services' && (
          <>
            <PageHeader
              image="services"
              icon={Layers}
              eyebrow="Complete billing architecture"
              title={<>Core services <span className="text-sun-300">directory</span></>}
              text="From pre-visit eligibility screening to aggressive aging A/R recovery, explore our 10 specialized revenue cycle solutions engineered for practice growth."
              position="60% 22%"
            />
            <ServicesSection onOpenAuditModal={() => openAudit()} />
            {cta}
          </>
        )}

        {page === 'specialties' && (
          <>
            <PageHeader
              image="specialties"
              icon={Stethoscope}
              eyebrow="Cross-disciplinary medical billing"
              title={<>Specialized expertise for <span className="text-sun-300">22 healthcare disciplines</span></>}
              text="Every clinical specialty operates with unique modifier guidelines, CPT nuances, and payer fee schedules. Our AAPC-certified specialists protect every dollar."
              position="50% 18%"
            />
            <SpecialtiesSection
              onSelectSpecialtyForAudit={(specialty) => openAudit({ specialty })}
              onOpenAuditModal={() => openAudit()}
            />
            {cta}
          </>
        )}

        {page === 'why-ehcs' && (
          <>
            <PageHeader
              image="why-ehcs"
              icon={ShieldCheck}
              eyebrow="Why choose EHCS"
              title={<>Your dedicated <span className="text-sun-300">billing &amp; RCM specialists</span></>}
              text="We combine modern healthcare billing intelligence with genuine human attention, ensuring each decision protects your practice's cash flow and patient relationships."
              position="50% 25%"
            />
            <PillarsSection onOpenAuditModal={() => openAudit()} />
            <TestimonialsSection />
            {cta}
          </>
        )}

        {page === 'process' && (
          <>
            <PageHeader
              image="process"
              icon={Workflow}
              eyebrow="Battle-tested revenue engineering"
              title={<>The 6-step <span className="text-sun-300">revenue workflow</span></>}
              text="A synchronized, airtight lifecycle designed to accelerate cash flow velocity, eliminate denial lag, and maintain audit-proof billing compliance."
              position="60% 30%"
            />
            <WorkflowSection onOpenAuditModal={() => openAudit()} />
            {cta}
          </>
        )}

        {page === 'roi-calculator' && (
          <>
            <PageHeader
              image="roi-calculator"
              icon={Calculator}
              eyebrow="Interactive practice revenue simulator"
              title={<>Calculate your practice's <span className="text-sun-300">hidden revenue recovery</span></>}
              text="Adjust your monthly billing volume and current denial rate to see how much stalled cash flow EHCS can recover for your healthcare practice every year."
              position="70% 45%"
            />
            <RoiCalculator onOpenAuditModalWithData={(roi) => openAudit(roi)} />
            {cta}
          </>
        )}

        {page === 'faq' && (
          <>
            <PageHeader
              image="faq"
              icon={HelpCircle}
              eyebrow="Clear answers for healthcare providers"
              title={<>Frequently asked <span className="text-sun-300">questions</span></>}
              text="Everything you need to know about partnering with EHCS, integrating with your EHR, and our performance guarantees."
              position="50% 30%"
            />
            <FaqSection />
            {cta}
          </>
        )}

        {page === 'audit' && (
          <>
            <PageHeader
              image="audit"
              icon={FileCheck2}
              eyebrow="Zero obligation practice analysis"
              title={<>Schedule your free <span className="text-sun-300">practice revenue audit</span></>}
              text="Discover hidden revenue leaks, benchmark your specialty coding against national standards, and learn how EHCS can accelerate your cash flow."
              position="60% 55%"
            />
            <AuditFormSection />
          </>
        )}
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
