import React from 'react';
import { AGENDA } from '../data/eventData';

export const AgendaSection: React.FC = () => {
  return (
    <section
      id="agenda"
      className="py-20 md:py-28 bg-slate-50 dark:bg-[#0B091A] transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-rose-600 dark:text-rose-400 mb-3">
            20 September 2026
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
            Event Schedule & Agenda
          </h2>

          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            From morning check-in to afternoon hands-on workshops and valedictory ceremonies.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical track line */}
          <div className="absolute left-[7.5rem] top-2 bottom-2 w-px bg-slate-200 dark:bg-white/[0.08] hidden sm:block" />

          <div className="space-y-5">
            {AGENDA.map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row gap-3 sm:gap-8 group"
              >

                {/* Time */}
                <div className="sm:w-28 shrink-0 flex sm:flex-col sm:items-end sm:pt-4">
                  <span className="text-xs sm:text-sm font-bold text-rose-600 dark:text-slate-400 font-mono tabular-nums">
                    {item.time}
                  </span>
                </div>

                {/* Node */}
                <div className="hidden sm:flex flex-col items-center pt-4 shrink-0">
                  <div className="w-3 h-3 rounded-full bg-white dark:bg-[#0B091A] border-2 border-rose-500 group-hover:scale-125 group-hover:bg-rose-500 transition-all duration-300" />
                </div>

                {/* Content */}
                <div className="flex-1 p-5 rounded-2xl bg-white dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/[0.04] border border-slate-200 dark:border-white/[0.07] hover:border-slate-300 dark:hover:border-white/[0.14] transition-all duration-300 shadow-sm dark:shadow-none">

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-300 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  {item.speaker && (
                    <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 mt-1">
                      {item.speaker}
                    </p>
                  )}

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};