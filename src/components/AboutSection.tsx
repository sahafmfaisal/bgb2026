import React from 'react';
import { EVENT_DETAILS } from '../data/eventData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-slate-100/70 dark:bg-[#090716] border-t border-b border-slate-200 dark:border-white/[0.05] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Comprehensive Narrative */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-rose-600 dark:text-rose-400 mb-4">
              About The Flagship Event
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12] mb-6">
              Shattering limits,<br />
              <span className="text-slate-500 dark:text-slate-400 font-semibold">empowering tomorrow's leaders.</span>
            </h2>

            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                <strong className="text-slate-900 dark:text-white font-semibold">{EVENT_DETAILS.name}</strong> is the premier annual flagship symposium organized by the <strong className="text-rose-600 dark:text-rose-400 font-semibold">IEEE WIE AG Malabar Subsection</strong> and proudly hosted by <strong className="text-violet-600 dark:text-violet-400 font-semibold">IEEE SB GEC Palakkad</strong> on <strong>{EVENT_DETAILS.date}</strong> at Government Engineering College Palakkad.
              </p>

              <p>
                The focus of BGB is to inspire, empower, and lead budding students and professionals in the area of engineering and technology. The Inspiring women who have carved their own paths across diverse fields will join us to share their journeys, insights, and experiences, encouraging participants to explore possibilities beyond conventional boundaries.Eminent female personalities from engineering, academia, and industry will be joining us and delivering sessions on various topics, including professional leadership, personal branding, entrepreneurship, and mental health etc.
              </p>

            </div>
          </div>

          {/* Right Column: Visual Feature Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[4/3] lg:aspect-[4/5] bg-slate-900 shadow-xl dark:shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000"
                alt="Women leaders in engineering"
                className="w-full h-full object-cover object-center filter brightness-95 dark:brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Floating Overlay Badge */}
              <div className="absolute bottom-5 left-5 right-5 p-4 sm:p-5 rounded-2xl bg-white/90 dark:bg-[#0B091A]/90 backdrop-blur-md border border-slate-200 dark:border-white/[0.1] shadow-lg">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    20 September 2026 · GEC Palakkad
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                  "Step beyond barriers. Discover your potential and lead the future."
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
