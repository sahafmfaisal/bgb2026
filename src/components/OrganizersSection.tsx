import React from 'react';
import { Globe } from 'lucide-react';
import { ORGANIZERS } from '../data/eventData';

export const OrganizersSection: React.FC = () => {
  return (
    <section
      id="organizers"
      className="py-20 md:py-28 bg-slate-100/60 dark:bg-[#080614] border-t border-slate-200 dark:border-white/[0.05] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section Header */}
        <div className="mb-12 sm:mb-16 text-center">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-rose-600 dark:text-rose-400 mb-3">
            Behind The Flagship
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
            Organizers & Hosts
          </h2>

          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-sm mx-auto">
            Brought to you by IEEE Malabar Subsection and IEEE SB GEC Palakkad.
          </p>
        </div>

        {/* Organizers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {ORGANIZERS.map((org) => (
            <div
              key={org.id}
              className="group rounded-3xl overflow-hidden bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.07] hover:border-slate-300 dark:hover:border-white/[0.14] transition-all duration-300 shadow-sm dark:shadow-none flex flex-col justify-between"
            >
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={org.image}
                  alt={org.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-rose-600 text-[10px] font-bold text-white uppercase tracking-wider shadow-sm">
                  {org.badge}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-rose-600 dark:group-hover:text-rose-300 transition-colors leading-snug">
                    {org.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {org.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between">
                  <a
                    href={org.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Official Portal</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};