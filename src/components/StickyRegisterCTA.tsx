import React, { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventData';

interface StickyRegisterCTAProps {
  onRegisterClick?: () => void;
}

export const StickyRegisterCTA: React.FC<StickyRegisterCTAProps> = ({ onRegisterClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const bodyHeight = document.body.offsetHeight;
      const isPastHero = scrollPosition > 400;
      const isNearFooter = scrollPosition + windowHeight > bodyHeight - 400;
      setIsVisible(isPastHero && !isNearFooter && !dismissed);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
      <div className="flex items-center gap-3 pl-4 pr-3 py-3 rounded-2xl bg-[#10091F]/95 backdrop-blur-xl border border-white/[0.1] shadow-2xl shadow-black/40">
        <div>
          <p className="text-xs font-bold text-white whitespace-nowrap">BGB '26 Passes</p>
          <p className="text-[10px] text-slate-500">₹150 · ₹200 · 20 Sept</p>
        </div>
        <a
          href={EVENT_DETAILS.registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onRegisterClick}
          className="flex items-center gap-1 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white transition-colors shrink-0"
        >
          Register
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        <button
          onClick={() => setDismissed(true)}
          className="w-5 h-5 flex items-center justify-center rounded-full text-slate-600 hover:text-slate-300 transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
