import React, { useState } from 'react';
import { Clock, MapPin, Sparkles } from 'lucide-react';
import { AGENDA, AgendaItem } from '../data/eventData';

export const AgendaSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { key: 'all', label: 'All Schedule' },
    { key: 'talk', label: 'Talk Sessions' },
    { key: 'wellness', label: 'Mental Wellness' },
    { key: 'workshop', label: 'Hands-on Workshop' },
    { key: 'ceremony', label: 'Ceremonies' },
  ];

  const filteredAgenda = activeCategory === 'all'
    ? AGENDA
    : AGENDA.filter(item => item.category === activeCategory || (activeCategory === 'ceremony' && item.category === 'inauguration'));

  const getCategoryBadge = (category: AgendaItem['category']) => {
    switch (category) {
      case 'talk':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/10 text-rose-300 border border-rose-500/20">Talk Session</span>;
      case 'wellness':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-pink-500/10 text-pink-300 border border-pink-500/20">Mental Wellness</span>;
      case 'workshop':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20">Hands-on Workshop</span>;
      case 'inauguration':
      case 'ceremony':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">Ceremony</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-400">General</span>;
    }
  };

  return (
    <section id="agenda" className="py-20 md:py-28 relative bg-[#0B091A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold tracking-wide uppercase mb-3">
            <Clock className="w-3.5 h-3.5" />
            20 September 2026 Schedule
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Event <span className="text-gradient-primary">Agenda & Timeline</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            From morning inauguration to afternoon hands-on innovation and valedictory, plan your day at BGB '26.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                activeCategory === cat.key
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30 scale-105'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Schedule Timeline Grid */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-32 space-y-8">
          {filteredAgenda.map((item, index) => (
            <div key={index} className="relative group">
              {/* Timeline Node Icon */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-rose-500 group-hover:scale-125 group-hover:bg-rose-500 transition-all duration-300" />

              {/* Time Label for larger screens */}
              <div className="sm:absolute sm:-left-36 sm:top-1 text-xs font-bold text-rose-400 tracking-wider font-mono sm:w-28 sm:text-right mb-2 sm:mb-0">
                {item.time}
              </div>

              {/* Session Card */}
              <div className="ml-6 sm:ml-8 p-5 sm:p-6 rounded-2xl glass-card glass-card-hover border border-slate-800/80 group-hover:border-rose-500/30 transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  {getCategoryBadge(item.category)}
                  {item.location && (
                    <span className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
                      <MapPin className="w-3 h-3 text-purple-400" />
                      {item.location}
                    </span>
                  )}
                </div>

                <h3 className="text-lg sm:text-xl font-bold font-heading text-white group-hover:text-rose-300 transition-colors">
                  {item.title}
                </h3>

                {item.speaker && (
                  <p className="text-xs font-semibold text-rose-400 mt-1 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Speaker: {item.speaker}
                  </p>
                )}

                <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
