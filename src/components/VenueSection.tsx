import React from 'react';
import { MapPin, Navigation, Bus, Train } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventData';

export const VenueSection: React.FC = () => {
  const mapsUrl = "https://maps.google.com/?q=Government+Engineering+College+Palakkad+Sreekrishnapuram";

  return (
    <section id="venue" className="py-20 md:py-28 relative bg-[#0B091A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold tracking-wide uppercase mb-3">
            <MapPin className="w-3.5 h-3.5" />
            Host Destination
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Event <span className="text-gradient-primary">Venue & Location</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Government Engineering College (GEC) Palakkad, Mannampatta, Sreekrishnapuram, Kerala.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Venue Info Card */}
          <div className="lg:col-span-5 rounded-3xl glass-card border border-slate-800 p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-300 text-xs font-bold mb-4 border border-rose-500/20">
                GEC Palakkad Campus
              </div>

              <h3 className="text-2xl font-bold font-heading text-white mb-3">
                Government Engineering College Palakkad
              </h3>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                {EVENT_DETAILS.venueFull}
              </p>

              <div className="space-y-4 pt-4 border-t border-slate-800/80 mb-8">
                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <Bus className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-semibold mb-0.5">By Bus:</strong>
                    Direct bus services available from Palakkad Town, Ottapalam, Cherpulassery, and Mannarkkad.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <Train className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-semibold mb-0.5">By Train:</strong>
                    Nearest major railway stations are Ottapalam (25 km) and Palakkad Junction / PGGT (32 km).
                  </div>
                </div>
              </div>
            </div>

            <div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Google Maps Directions</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Map Embed */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative min-h-[350px]">
            <iframe
              title="GEC Palakkad Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.432321458925!2d76.43859267573641!3d10.854659257743513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7d4c000000001%3A0xb36f2382c7a9df7c!2sGovernment%20Engineering%20College%20Palakkad!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '350px' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter saturate-100 contrast-105"
            />
          </div>

        </div>

      </div>
    </section>
  );
};
