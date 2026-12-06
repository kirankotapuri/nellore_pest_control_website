import { useState, lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroPipingSection } from './components/HeroPipingSection';
import { BookingModal } from './components/BookingModal';
import { FloatingActions } from './components/FloatingActions';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PestService } from './data/services';

const PipingEngineeringSection = lazy(() =>
  import('./components/PipingEngineeringSection').then((m) => ({
    default: m.PipingEngineeringSection,
  }))
);
const CustomerGuideWizard = lazy(() =>
  import('./components/CustomerGuideWizard').then((m) => ({
    default: m.CustomerGuideWizard,
  }))
);
const ServicesShowcase = lazy(() =>
  import('./components/ServicesShowcase').then((m) => ({
    default: m.ServicesShowcase,
  }))
);
const ProcessStatsFaqSection = lazy(() =>
  import('./components/ProcessStatsFaqSection').then((m) => ({
    default: m.ProcessStatsFaqSection,
  }))
);
const TrustAndFooter = lazy(() =>
  import('./components/TrustAndFooter').then((m) => ({
    default: m.TrustAndFooter,
  }))
);

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [preselectedNotes, setPreselectedNotes] = useState<string | undefined>(undefined);
  const [selectedService, setSelectedService] = useState<PestService | null>(null);

  const handleOpenBooking = (serviceName?: string, notes?: string) => {
    setPreselectedService(serviceName);
    setPreselectedNotes(notes);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-950 text-slate-100 pb-24 md:pb-0">
        {/* Skip to content link for keyboard & screen reader users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-teal-500 focus:text-slate-950 focus:font-bold"
        >
          Skip to content
        </a>

        <Navbar onOpenBooking={(svc) => handleOpenBooking(svc)} />

        <main id="main-content">
          <HeroPipingSection onOpenBooking={(svc) => handleOpenBooking(svc)} />

          <ErrorBoundary>
            <Suspense
              fallback={
                <div className="py-20 text-center text-slate-300 text-sm">Loading section...</div>
              }
            >
              <PipingEngineeringSection onOpenBooking={handleOpenBooking} />
              <CustomerGuideWizard
                onSelectService={(svc) => setSelectedService(svc)}
                onOpenBooking={(svc) => handleOpenBooking(svc)}
              />
              <ServicesShowcase
                selectedService={selectedService}
                onSelectService={setSelectedService}
                onOpenBooking={(svc) => handleOpenBooking(svc)}
              />
              <ProcessStatsFaqSection />
              <TrustAndFooter onOpenBooking={(svc) => handleOpenBooking(svc)} />
            </Suspense>
          </ErrorBoundary>
        </main>

        <FloatingActions />

        <BookingModal
          isOpen={bookingOpen}
          initialService={preselectedService}
          initialNotes={preselectedNotes}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
