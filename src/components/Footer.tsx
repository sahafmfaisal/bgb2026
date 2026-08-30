import React from 'react';
import { Sparkles, Heart, Mail, MapPin, ExternalLink, ArrowUp } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#06040E] text-slate-400 border-t border-slate-800/80 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand & Flagship Narrative */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 to-purple-600 p-0.5 shadow-md">
                <div className="w-full h-full bg-[#0B091A] rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-rose-400" />
                </div>
              </div>
              <span className="font-heading font-extrabold text-xl text-white tracking-tight">
                Beyond Glass <span className="text-rose-500">Barriers ’26</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The premier flagship event by <strong className="text-slate-300">IEEE WIE AG Malabar Subsection</strong>, hosted by <strong className="text-slate-300">IEEE SB GEC Palakkad</strong>. Empowering future leaders and breaking boundaries across engineering and innovation.
            </p>

            <div className="pt-2 text-xs text-slate-500 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>GEC Palakkad, Kerala • 20 Sept 2026</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Event Sections</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-rose-300 transition-colors">About BGB '26</a></li>
              <li><a href="#highlights" className="hover:text-rose-300 transition-colors">Event Highlights</a></li>
              <li><a href="#speakers" className="hover:text-rose-300 transition-colors">Speakers & Guests</a></li>
              <li><a href="#agenda" className="hover:text-rose-300 transition-colors">Schedule & Agenda</a></li>
              <li><a href="#tickets" className="hover:text-rose-300 transition-colors">Ticket Pricing</a></li>
            </ul>
          </div>

          {/* Community & Legacy */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Legacy & Organizers</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#gallery" className="hover:text-rose-300 transition-colors">Previous Editions (2020-25)</a></li>
              <li><a href="#organizers" className="hover:text-rose-300 transition-colors">IEEE WIE AG Malabar</a></li>
              <li><a href="#organizers" className="hover:text-rose-300 transition-colors">IEEE SB GEC Palakkad</a></li>
              <li><a href="#venue" className="hover:text-rose-300 transition-colors">Venue & Directions</a></li>
              <li><a href="#faq" className="hover:text-rose-300 transition-colors">FAQ & Support</a></li>
            </ul>
          </div>

          {/* Contact & IEEE Portal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Registration & Help</h4>
            <p className="text-xs text-slate-400">
              For registration assistance or organizational inquiries:
            </p>
            <a
              href={`mailto:${EVENT_DETAILS.contactEmail}`}
              className="inline-flex items-center gap-2 text-xs text-rose-400 hover:text-rose-300 transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{EVENT_DETAILS.contactEmail}</span>
            </a>
            
            <div className="pt-2">
              <a
                href={EVENT_DETAILS.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                <span>IEEE vTools Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-rose-400" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Scroll Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <span>© 2026 Beyond Glass Barriers. Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>by IEEE SB GEC Palakkad for IEEE WIE AG Malabar Subsection.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1.5 border border-slate-800"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-rose-400" />
          </button>
        </div>
      </div>
    </footer>
  );
};
