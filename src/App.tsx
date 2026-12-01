import { ViewTransition } from 'react';
import { ProjectModal } from '@/components/features/ProjectModal';
import { FloatingNav } from '@/components/layout/FloatingNav';
import { Footer } from '@/components/layout/Footer';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { CredentialsTrio } from '@/components/sections/CredentialsTrio';
import { CVView } from '@/components/sections/CVView';
import { ExperienceCards } from '@/components/sections/ExperienceCards';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { HeroBio } from '@/components/sections/HeroBio';
import { Manifesto } from '@/components/sections/Manifesto';
import { ServicesList } from '@/components/sections/ServicesList';
import { WorkView } from '@/components/sections/WorkView';
import { PortfolioProvider, usePortfolio } from '@/context/PortfolioContext';

function PortfolioShell() {
  const { state } = usePortfolio();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F3] text-[#111111] relative">
      <div aria-hidden="true" className="paper-grain" />
      <FloatingNav />

      <main id="main-content" className="flex-1">
        {state.view === 'cv' ? (
          <ViewTransition
            key="view-cv"
            enter={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
            exit={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
            default="none"
          >
            <div>
              <CVView />
            </div>
          </ViewTransition>
        ) : state.view === 'work' ? (
          <ViewTransition
            key="view-work"
            enter={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
            exit={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
            default="none"
          >
            <div>
              <WorkView />
            </div>
          </ViewTransition>
        ) : (
          <ViewTransition
            key="view-home"
            enter={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
            exit={{ 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' }}
            default="none"
          >
            <div>
              <HeroBio />
              <Manifesto />
              <ServicesList />
              <FeaturedProjects />
              <ExperienceCards />
              <CertificationsSection />
              <CredentialsTrio />
              <ContactSection />
            </div>
          </ViewTransition>
        )}
      </main>

      <Footer />
      <ProjectModal />
    </div>
  );
}

export function App() {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  );
}

export default App;
