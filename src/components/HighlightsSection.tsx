import React from 'react';
import { Wrench, Sparkles, HeartHandshake, Users, Award, Utensils, Zap } from 'lucide-react';
import { HIGHLIGHTS } from '../data/eventData';

export const HighlightsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    const cls = 'w-5 h-5';
    switch (iconName) {
      case 'Wrench': return <Wrench className={cls} />;
      case 'Sparkles': return <Sparkles className={cls} />;
      case 'HeartHandshake': return <HeartHandshake className={cls} />;
      case 'Users': return <Users className={cls} />;
      case 'Award': return <Award className={cls} />;
      case 'Utensils': return <Utensils className={cls} />;
      default: return <Zap className={cls} />;
    }
  };

  const accentColors = [
    'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10',
    'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10',
    'text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-500/10',
    'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10',
    'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10',
    'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10',
  ];

  return (
    <section id="highlights" className="py-20 md:py-28 bg-slate-50 dark:bg-[#0B091A] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-violet-600 dark:text-violet-400 mb-3">
              What to expect
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Event Highlights
            </h2>
          </div>
          <p className="max-w-md text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed md:text-right">
            A curated mix of practical workshops, wellness panels, expert keynotes, and peer networking.
          </p>
        </div>

        {/* Grid of 6 items (3 columns on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HIGHLIGHTS.map((item, index) => {
            const colorScheme = accentColors[index % accentColors.length];
            return (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-white dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/[0.04] border border-slate-200 dark:border-white/[0.07] hover:border-slate-300 dark:hover:border-white/[0.14] transition-all duration-300 shadow-sm dark:shadow-none flex flex-col justify-between"
              >
                <div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 ${colorScheme}`}>
                    {getIcon(item.icon)}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-rose-600 dark:group-hover:text-rose-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/[0.05] text-[11px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-600 flex items-center justify-between">
                  <span>Included in pass</span>
                  <span>✓</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
