import React from 'react';
import { Building2, Globe, ShieldCheck, Heart } from 'lucide-react';
import { ORGANIZERS } from '../data/eventData';

export const OrganizersSection: React.FC = () => {
  return (
    <section id="organizers" className="py-20 md:py-28 relative bg-[#080614] border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold tracking-wide uppercase mb-3">
            <Building2 className="w-3.5 h-3.5" />
            Leadership & Host
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Meet the <span className="text-gradient-primary">Organizers & Hosts</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            BGB '26 is brought to you by the combined excellence of IEEE WIE AG Malabar Subsection and IEEE SB GEC Palakkad.
          </p>
        </div>

        {/* Organizers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ORGANIZERS.map((org) => (
            <div
              key={org.id}
              className="rounded-3xl glass-card glass-card-hover border border-slate-800 p-8 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 rounded-2xl overflow-hidden mb-6 border border-slate-800">
                  <img
                    src={org.image}
                    alt={org.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B091A] via-transparent to-transparent" />
                  
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-rose-600/90 text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                    {org.badge}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{org.type}</span>
                </div>

                <h3 className="text-2xl font-bold font-heading text-white mb-3 group-hover:text-rose-300 transition-colors">
                  {org.name}
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                  {org.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <a
                  href={org.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  <span>Official Portal</span>
                </a>
                <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                  <Heart className="w-3 h-3 text-rose-400 fill-rose-400/20" />
                  IEEE Malabar Subsection
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
