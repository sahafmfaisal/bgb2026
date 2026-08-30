import React, { useState } from 'react';
import { UserCheck, Sparkles, X, Linkedin, Award, Info } from 'lucide-react';
import { SPEAKERS, Speaker } from '../data/eventData';

export const SpeakersSection: React.FC = () => {
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);

  return (
    <section id="speakers" className="py-20 md:py-28 relative bg-[#080614] border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold tracking-wide uppercase mb-3">
            <UserCheck className="w-3.5 h-3.5" />
            Distinguished Lineup
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Speakers & <span className="text-gradient-primary">Session Leaders</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Hear from visionary leaders, industry executives, and mental health pioneers driving change across technology and society.
          </p>
        </div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPEAKERS.map((speaker) => (
            <div
              key={speaker.id}
              onClick={() => setSelectedSpeaker(speaker)}
              className="relative rounded-2xl glass-card glass-card-hover border border-slate-800 overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              {/* Keynote / Chief Guest Tag */}
              {speaker.isKeynote && (
                <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-rose-600/90 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Chief Guest
                </div>
              )}

              {/* Speaker Image */}
              <div className="relative h-64 overflow-hidden bg-slate-900">
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B091A] via-[#0B091A]/30 to-transparent" />
                
                {/* Session Category Badge */}
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[11px] font-semibold text-rose-300 bg-rose-950/80 px-2.5 py-1 rounded-lg border border-rose-500/20 backdrop-blur-sm block truncate">
                    {speaker.sessionCategory}
                  </span>
                </div>
              </div>

              {/* Speaker Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-rose-300 transition-colors">
                    {speaker.name}
                  </h3>
                  <p className="text-xs font-semibold text-rose-400 mt-0.5">{speaker.role}</p>
                  <p className="text-xs text-slate-400 font-medium">{speaker.organization}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 group-hover:text-white transition-colors">
                  <span className="truncate pr-2 font-medium">{speaker.sessionTitle}</span>
                  <Info className="w-4 h-4 shrink-0 text-slate-500 group-hover:text-rose-400 transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Notice Banner for Additional Confirmed Speakers */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-purple-950/40 via-rose-950/30 to-slate-900/60 border border-rose-500/20 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-white font-bold text-base flex items-center gap-2">
              <Award className="w-5 h-5 text-rose-400" />
              More Speakers Being Confirmed!
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Our organizing committee is finalizing additional stellar speakers from engineering, academia, and startup leadership.
            </p>
          </div>
          <a
            href="#tickets"
            className="shrink-0 px-4 py-2.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 rounded-xl transition-colors shadow-md"
          >
            Reserve Your Pass Now
          </a>
        </div>

      </div>

      {/* Speaker Detail Modal */}
      {selectedSpeaker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-xl p-6 sm:p-8 rounded-3xl glass-card border border-rose-500/30 shadow-2xl bg-[#0B091A] overflow-hidden">
            <button
              onClick={() => setSelectedSpeaker(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <img
                src={selectedSpeaker.image}
                alt={selectedSpeaker.name}
                className="w-28 h-28 rounded-2xl object-cover border-2 border-rose-500/30 shrink-0"
              />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-500/20 inline-block mb-2">
                  {selectedSpeaker.sessionCategory}
                </span>
                <h3 className="text-2xl font-bold font-heading text-white">{selectedSpeaker.name}</h3>
                <p className="text-sm font-semibold text-rose-300">{selectedSpeaker.role}</p>
                <p className="text-xs text-slate-400 font-medium">{selectedSpeaker.organization}</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">Session Overview</h4>
              <p className="text-sm font-semibold text-white mb-3">{selectedSpeaker.sessionTitle}</p>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">{selectedSpeaker.bio}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  <span>IEEE WIE Guest Speaker</span>
                </div>
                <button
                  onClick={() => setSelectedSpeaker(null)}
                  className="px-4 py-2 text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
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
