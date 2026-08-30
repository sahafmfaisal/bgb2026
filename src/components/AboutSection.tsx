import React from 'react';
import { Target, Lightbulb, Compass, Heart } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative bg-[#090716] border-t border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold tracking-wide uppercase">
              <Compass className="w-3.5 h-3.5" />
              About The Flagship Event
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
              Shattering Limitations, <br />
              <span className="text-gradient-primary">Empowering Future Leaders</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              <strong className="text-white">{EVENT_DETAILS.name}</strong> is the signature annual flagship initiative organized by the <strong className="text-rose-400">IEEE WIE AG Malabar Subsection</strong> and proudly hosted by <strong className="text-purple-400">IEEE SB GEC Palakkad</strong>.
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Designed as a transformational one-day symposium, BGB brings together passionate engineering students, tech enthusiasts, and seasoned industry leaders. Our mission is to inspire, empower, and encourage participants to break through glass ceilings and conventional barriers across technology, academia, and entrepreneurship.
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl glass-card border border-rose-500/15 flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-rose-500/10 text-rose-400 shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">Empowering Vision</h3>
                  <p className="text-slate-400 text-xs leading-normal">
                    Fostering confidence, career guidance, and technical ambition among women and young engineers.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl glass-card border border-purple-500/15 flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">Practical Learning</h3>
                  <p className="text-slate-400 text-xs leading-normal">
                    Real-world hands-on sessions, innovation challenges, and actionable industry perspectives.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Card Stack */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-700/60 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000"
                alt="Women leaders in engineering and tech"
                className="w-full h-[420px] object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B091A] via-[#0B091A]/40 to-transparent" />
              
              {/* Badge overlay on image */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-rose-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-300">
                    20 September 2026 • GEC Palakkad
                  </span>
                </div>
                <p className="text-sm font-semibold text-white">
                  "Step beyond barriers. Discover your potential and transform ideas into reality."
                </p>
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <span>IEEE WIE AG Malabar Subsection</span>
                  <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-500/20" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
