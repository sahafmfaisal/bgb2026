import React from 'react';
import { Navigation, Bus, Train, MapPin } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventData';

export const VenueSection: React.FC = () => {
  const mapsUrl = "https://maps.google.com/?q=Government+Engineering+College+Palakkad+Sreekrishnapuram";

  return (
    <section id="venue" className="py-20 md:py-28 bg-slate-50 dark:bg-[#0B091A] border-t border-slate-200 dark:border-white/[0.05] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column: Venue Details */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-rose-600 dark:text-rose-400 mb-3">
              Host Destination
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
              Venue & Directions
            </h2>

            <div className="flex items-start gap-3 mb-6 p-4 rounded-2xl bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.07] shadow-sm dark:shadow-none">
              <MapPin className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                  Government Engineering College Palakkad
                </p>
                <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                  {EVENT_DETAILS.venueFull}
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.07] shadow-sm dark:shadow-none">
                <div className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center shrink-0">
                  <Bus className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white mb-0.5">By Bus</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Direct bus services available from Palakkad Town, Ottapalam, Cherpulassery, and Mannarkkad.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.07] shadow-sm dark:shadow-none">
                <div className="w-8 h-8 rounded-lg bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center shrink-0">
                  <Train className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white mb-0.5">By Train</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Nearest major railway stations: Ottapalam (25 km) & Palakkad Junction (32 km).
                  </p>
                </div>
              </div>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md shadow-rose-600/20"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Google Maps Directions</span>
            </a>
          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/[0.07] shadow-lg dark:shadow-2xl h-[380px] sm:h-[420px] bg-slate-100 dark:bg-slate-900">
            <iframe
              title="GEC Palakkad Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.432321458925!2d76.43859267573641!3d10.854659257743513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7d4c000000001%3A0xb36f2382c7a9df7c!2sGovernment%20Engineering%20College%20Palakkad!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </div>
    </section>
  );
};
