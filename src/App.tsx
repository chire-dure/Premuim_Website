import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PhilosophyStory } from './components/PhilosophyStory';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { TreatmentMenu } from './components/TreatmentMenu';
import { TheSuites } from './components/TheSuites';
import { DentistProfile } from './components/DentistProfile';
import { TestimonialsPress } from './components/TestimonialsPress';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FloatingConcierge } from './components/FloatingConcierge';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ServicesDirectoryPage } from './pages/ServicesDirectoryPage';
import { ServicePageLayout } from './components/ServicePageLayout';
import { DENTAL_SERVICES } from './data/servicesData';
import { RouterProvider, useRouter } from './utils/router';
import { useLenisScroll, scrollToSection } from './utils/useLenisScroll';

const DEFAULT_SERVICE = 'General Dentistry & Comprehensive Checkup';

const AppShell: React.FC = () => {
  const { pathname } = useRouter();
  const [selectedService, setSelectedService] = useState<string>(() => {
    if (typeof window !== 'undefined' && pathname.startsWith('/services/')) {
      const slug = pathname.replace(/^\/services\//, '').replace(/\/$/, '');
      const service = DENTAL_SERVICES[slug];
      if (service) return service.appointmentServiceValue;
    }
    return DEFAULT_SERVICE;
  });

  useLenisScroll();

  useEffect(() => {
    if (pathname.startsWith('/services/')) {
      const slug = pathname.replace(/^\/services\//, '').replace(/\/$/, '');
      const service = DENTAL_SERVICES[slug];
      if (service) {
        setSelectedService(service.appointmentServiceValue);
      }
    }
  }, [pathname]);

  const handleOpenBooking = (service?: string) => {
    if (service) {
      setSelectedService(service);
    }
    scrollToSection('booking');
  };

  const handleSelectServiceFromMenu = (serviceName: string) => {
    setSelectedService(serviceName);
    scrollToSection('booking');
  };

  const renderRouteView = () => {
    if (pathname === '/about/') {
      return <AboutPage onOpenBooking={handleOpenBooking} />;
    }
    if (pathname === '/experience/') {
      return <ExperiencePage onOpenBooking={handleOpenBooking} />;
    }
    if (pathname === '/services/') {
      return <ServicesDirectoryPage onOpenBooking={handleOpenBooking} />;
    }
    if (pathname.startsWith('/services/')) {
      const slug = pathname.replace(/^\/services\//, '').replace(/\/$/, '');
      const service = DENTAL_SERVICES[slug];
      if (service) {
        return <ServicePageLayout service={service} onOpenBooking={handleOpenBooking} />;
      }
    }

    return (
      <>
        <Hero onOpenBooking={() => handleOpenBooking()} />
        <PhilosophyStory />
        <BeforeAfterSlider />
        <TreatmentMenu onSelectService={handleSelectServiceFromMenu} />
        <TheSuites />
        <DentistProfile />
        <TestimonialsPress />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] bg-ivory-gold-dust text-[#24211D] selection:bg-[#C5A869] selection:text-[#24211D] font-sans overflow-x-clip">
      <Navbar onOpenBooking={handleOpenBooking} />

      <main>
        <div key={pathname} className="animate-pageEnter">
          {renderRouteView()}
        </div>

        <BookingSection
          preselectedService={selectedService}
          onClearPreselect={() => setSelectedService(DEFAULT_SERVICE)}
        />
      </main>

      <Footer />

      <FloatingConcierge onOpenBooking={() => handleOpenBooking()} />
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
