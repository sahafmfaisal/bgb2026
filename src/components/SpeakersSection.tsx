import React, { useState } from 'react';
import { X, Linkedin } from 'lucide-react';
import { SPEAKERS, Speaker } from '../data/eventData';

export const SpeakersSection: React.FC = () => {
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);

  return (
    <section id="speakers" className="py-20 md:py-28 bg-slate-100/60 dark:bg-[#080614] border-t border-slate-200 dark:border-white/[0.05] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="mb-12 sm:mb-16 text-center">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-rose-600 dark:text-rose-400 mb-3">
            Distinguished Lineup
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
            Speakers & Session Leaders
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-md mx-auto">
            Visionary leaders, industry pioneers, and wellness mentors driving positive change.
          </p>
        </div>

        {/* Speaker Grid (3 items centered/balanced) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {SPEAKERS.map((speaker) => (
            <div
              key={speaker.id}
              onClick={() => setSelectedSpeaker(speaker)}
              className="group text-left rounded-2xl overflow-hidden bg-white dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/[0.04] border border-slate-200 dark:border-white/[0.07] hover:border-rose-400/50 dark:hover:border-rose-500/30 transition-all duration-300 shadow-sm dark:shadow-none cursor-pointer flex flex-col justify-between"
            >
              {/* Image */}
              <div className="relative h-60 sm:h-64 bg-slate-900 overflow-hidden">
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {speaker.isKeynote && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-rose-600 text-[10px] font-bold text-white uppercase tracking-wider shadow-sm">
                    Chief Guest
                  </div>
                )}

                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[11px] font-medium text-white/90 bg-black/60 px-2.5 py-1 rounded-lg backdrop-blur-sm inline-block truncate max-w-full">
                    {speaker.sessionCategory}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-300 transition-colors leading-snug">
                    {speaker.name}
                  </h3>
                  <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 mt-0.5">{speaker.role}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{speaker.organization}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/[0.05] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="truncate pr-2 font-medium">{speaker.sessionTitle}</span>
                  <span className="text-rose-500 text-xs shrink-0 font-semibold group-hover:translate-x-0.5 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Speaker Modal */}
      {selectedSpeaker && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedSpeaker(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white dark:bg-[#0E0B20] border border-slate-200 dark:border-white/[0.1] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedSpeaker(null)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.07] dark:hover:bg-white/[0.12] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors z-10"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex gap-5 p-6 pb-0">
              <img
                src={selectedSpeaker.image}
                alt={selectedSpeaker.name}
                className="w-20 h-20 rounded-2xl object-cover border border-slate-200 dark:border-white/[0.1] shrink-0"
              />
              <div className="pt-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-200 dark:border-rose-500/20 inline-block mb-2">
                  {selectedSpeaker.sessionCategory}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{selectedSpeaker.name}</h3>
                <p className="text-sm text-rose-600 dark:text-rose-400 font-semibold">{selectedSpeaker.role}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{selectedSpeaker.organization}</p>
              </div>
            </div>

            <div className="p-6 mt-4 border-t border-slate-100 dark:border-white/[0.06]">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">Session Overview</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white mb-3">{selectedSpeaker.sessionTitle}</p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{selectedSpeaker.bio}</p>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Linkedin className="w-3.5 h-3.5 text-blue-500" />
                  <span>Guest Speaker</span>
                </div>
                <button
                  onClick={() => setSelectedSpeaker(null)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-white/[0.1] hover:bg-slate-800 dark:hover:bg-white/[0.18] rounded-xl transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
