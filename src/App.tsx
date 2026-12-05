import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollBusTrack } from './components/illustrations/ScrollBusTrack';
import { CareersPage } from './components/pages/CareersPage';
import { AppShowcaseSection } from './components/sections/AppShowcaseSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { FinalCtaAndFormSection } from './components/sections/FinalCtaAndFormSection';
import { Footer } from './components/sections/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { MapDemoSection } from './components/sections/MapDemoSection';
import { Navbar } from './components/sections/Navbar';
import { RolesSection } from './components/sections/RolesSection';
import { SafetySection } from './components/sections/SafetySection';
import { TestimonialsAndFaqSection } from './components/sections/TestimonialsAndFaqSection';
import { TrustStrip } from './components/sections/TrustStrip';
import { FloatingWhatsAppButton } from './components/ui/FloatingWhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

function isCareersPath() {
  return window.location.pathname.replace(/\/+$/, '') === '/careers';
}

export function App() {
  const [showCareers, setShowCareers] = useState<boolean>(isCareersPath);

  useEffect(() => {
    const onPopState = () => setShowCareers(isCareersPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (showCareers) return;
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);
    return () => window.clearTimeout(refreshId);
  }, [showCareers]);

  const navigateTo = (path: '/' | '/careers') => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setShowCareers(path === '/careers');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (showCareers) {
    return <CareersPage onBackHome={() => navigateTo('/')} />;
  }

  return (
    <div className="min-h-screen bg-white text-[#0B1F4B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#FFC20E] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0B1F4B]"
      >
        Skip to main content
      </a>

      <Navbar />
      <ScrollBusTrack />

      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <RolesSection />
        <FeaturesSection />
        <HowItWorksSection />
        <SafetySection />
        <AppShowcaseSection />
        <MapDemoSection />
        <TestimonialsAndFaqSection />
        <FinalCtaAndFormSection />
      </main>

      <Footer onOpenCareers={() => navigateTo('/careers')} />
      <FloatingWhatsAppButton />
    </div>
  );
}

export default App;
