import React from 'react';
import { Wrench, Sparkles, HeartHandshake, Users, Award, Gift, Utensils, Zap } from 'lucide-react';
import { HIGHLIGHTS } from '../data/eventData';

export const HighlightsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench': return <Wrench className="w-6 h-6 text-rose-400" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-purple-400" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-pink-400" />;
      case 'Users': return <Users className="w-6 h-6 text-indigo-400" />;
      case 'Award': return <Award className="w-6 h-6 text-emerald-400" />;
      case 'Gift': return <Gift className="w-6 h-6 text-amber-400" />;
      case 'Utensils': return <Utensils className="w-6 h-6 text-orange-400" />;
      default: return <Zap className="w-6 h-6 text-rose-400" />;
    }
  };

  return (
    <section id="highlights" className="py-20 md:py-28 relative bg-[#0B091A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold tracking-wide uppercase mb-3">
            <Zap className="w-3.5 h-3.5" />
            What Attendees Expect
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Event <span className="text-gradient-primary">Highlights & Perks</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Experience a rich blend of practical skill-building, mental health discussions, high-level keynotes, and valuable networking.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl glass-card glass-card-hover border border-slate-800 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  {getIcon(item.icon)}
                </div>
                <h3 className="text-xl font-bold font-heading text-white mb-2 group-hover:text-rose-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs font-medium text-slate-500 group-hover:text-rose-400 transition-colors">
                <span>Included in Pass</span>
                <span>✓</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
