import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventData';

interface StickyRegisterCTAProps {
  onRegisterClick?: () => void;
}

export const StickyRegisterCTA: React.FC<StickyRegisterCTAProps> = ({ onRegisterClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down past 400px and not near footer
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const bodyHeight = document.body.offsetHeight;
      
      const isPastHero = scrollPosition > 400;
      const isNearFooter = scrollPosition + windowHeight > bodyHeight - 400;

      if (isPastHero && !isNearFooter && !dismissed) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-5 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40 animate-in slide-in-from-bottom duration-300">
      <div className="p-4 rounded-2xl bg-[#0F0B24]/95 backdrop-blur-xl border border-rose-500/30 shadow-2xl shadow-rose-950/40 flex items-center justify-between gap-4">
        
        <button
          onClick={() => setDismissed(true)}
          className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-slate-900 text-slate-400 hover:text-white border border-slate-700 flex items-center justify-center text-xs"
          aria-label="Dismiss sticky registration banner"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-rose-400 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1.5">
              <span>BGB '26 Passes Available</span>
              <span className="text-[10px] text-rose-400 font-semibold bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">
                ₹150 / ₹200
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">
              20 Sept 2026 • GEC Palakkad
            </p>
          </div>
        </div>

        <a
          href={EVENT_DETAILS.registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onRegisterClick}
          className="px-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 rounded-xl shadow-lg shadow-rose-600/30 shrink-0 flex items-center gap-1 hover:scale-105 transition-all"
        >
          <span>Register</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>

      </div>
    </div>
  );
};
