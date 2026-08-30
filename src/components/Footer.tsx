import React from 'react';
import { Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.08] bg-[#160C20] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5 lg:py-16">

        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-2">
          <p className="font-heading text-2xl font-semibold">
            {EVENT_DETAILS.name}
          </p>

          <p className="mt-2 max-w-sm text-sm text-white/60 leading-relaxed">
            {EVENT_DETAILS.tagline}
          </p>

          {/* Social Media */}
          <div className="mt-6 flex gap-3">
            <a
              href="https://www.instagram.com/ieeemalabarsubsection/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded-full border border-white/20 p-2.5 transition-colors hover:border-rose-400 hover:text-rose-400"
            >
              <Instagram size={18} />
            </a>

            <a
              href="https://www.linkedin.com/company/ieee-mss/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full border border-white/20 p-2.5 transition-colors hover:border-rose-400 hover:text-rose-400"
            >
              <Linkedin size={18} />
            </a>

            <a
              href="mailto:sreelakshmiramb@gmail.com"
              aria-label="Email"
              className="rounded-full border border-white/20 p-2.5 transition-colors hover:border-rose-400 hover:text-rose-400"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Organizer Logos */}
          <div className="mt-6">
            <img
              src="/organizers.png"
              alt="IEEE Malabar Subsection and IEEE SB GEC Palakkad"
              className="h-8 sm:h-8 w-auto object-contain object-left opacity-85"
            />
          </div>
        </div>

        {/* Event */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-400">
            Event
          </p>

          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li>{EVENT_DETAILS.formattedDate}</li>
            <li>{EVENT_DETAILS.time}</li>
            <li className="leading-relaxed">
              {EVENT_DETAILS.venueFull}
            </li>
          </ul>
        </div>

        {/* Organized By */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-400">
            Organized by
          </p>

          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li>{EVENT_DETAILS.organizer}</li>
            <li>Hosted by {EVENT_DETAILS.host}</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-400">
            Contact
          </p>

          <div className="mt-4 space-y-4 text-sm text-white/70">

            <a
              href="tel:+918138923435"
              className="flex items-start gap-2.5 hover:text-rose-400 transition-colors"
            >
              <Phone className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                <span className="block text-white/90 font-medium">
                  Sreelakshmi Ram B
                </span>
                <span className="text-white/60">
                  +91 81389 23435
                </span>
              </span>
            </a>

            <a
              href="tel:+919605349723"
              className="flex items-start gap-2.5 hover:text-rose-400 transition-colors"
            >
              <Phone className="w-4 h-4 mt-0.5 shrink-0" />
              <span>
                <span className="block text-white/90 font-medium">
                  Aksa N Panicker
                </span>
                <span className="text-white/60">
                  +91 96053 49723
                </span>
              </span>
            </a>

          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/[0.08] py-6">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} IEEE WIE AG Malabar Subsection. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};