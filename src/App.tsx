import React from 'react';
import confetti from 'canvas-confetti';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { HighlightsSection } from './components/HighlightsSection';
import { SpeakersSection } from './components/SpeakersSection';
import { AgendaSection } from './components/AgendaSection';
import { TicketsSection } from './components/TicketsSection';
import { GallerySection } from './components/GallerySection';
import { OrganizersSection } from './components/OrganizersSection';
import { VenueSection } from './components/VenueSection';
import { FaqSection } from './components/FaqSection';
import { StickyRegisterCTA } from './components/StickyRegisterCTA';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#E11D48', '#7C3AED', '#F472B6', '#38BDF8', '#F59E0B']
      });
    } catch {
      // Ignore if confetti fails
    }
  };

  return (
    <div className="min-h-screen bg-[#0B091A] text-slate-100 font-sans selection:bg-rose-500 selection:text-white">
      {/* Top Fixed Navbar */}
      <Navbar onRegisterClick={triggerConfetti} />

      {/* Main Content Sections */}
      <main>
        <HeroSection onRegisterClick={triggerConfetti} />
        <AboutSection />
        <HighlightsSection />
        <SpeakersSection />
        <AgendaSection />
        <TicketsSection onRegisterClick={triggerConfetti} />
        <GallerySection />
        <OrganizersSection />
        <VenueSection />
        <FaqSection />
      </main>

      {/* Floating Sticky Register CTA */}
      <StickyRegisterCTA onRegisterClick={triggerConfetti} />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
