import React from 'react';
import confetti from 'canvas-confetti';
import { ThemeProvider } from './context/ThemeContext';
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
import { Footer } from './components/Footer';

export const AppContent: React.FC = () => {
  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E11D48', '#7C3AED', '#F472B6', '#38BDF8', '#F59E0B']
      });
    } catch {
      // Ignore if confetti fails
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B091A] text-slate-900 dark:text-slate-100 font-sans selection:bg-rose-500 selection:text-white transition-colors duration-300">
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

      {/* Footer */}
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
