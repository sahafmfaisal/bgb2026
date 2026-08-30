import React from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { TICKETS } from '../data/eventData';

interface TicketsSectionProps {
  onRegisterClick?: () => void;
}

export const TicketsSection: React.FC<TicketsSectionProps> = ({ onRegisterClick }) => {
  return (
    <section id="tickets" className="py-20 md:py-28 bg-slate-100/60 dark:bg-[#080614] border-t border-slate-200 dark:border-white/[0.05] transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Section Header */}
        <div className="mb-12 sm:mb-16 text-center">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-rose-600 dark:text-rose-400 mb-3">
            Registration Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight">
            Reserve Your Pass
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-sm mx-auto">
            Choose your delegate category below to secure your seat.
          </p>
        </div>

        {/* Pricing Cards: Rates Only */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {TICKETS.map((ticket) => (
            <div
              key={ticket.id}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                ticket.highlighted
                  ? 'bg-white dark:bg-gradient-to-b dark:from-rose-950/30 dark:to-[#080614] border-2 border-rose-500/50 shadow-lg dark:shadow-2xl dark:shadow-rose-600/10'
                  : 'bg-white dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.07] shadow-sm dark:shadow-none'
              }`}
            >
              {ticket.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-rose-600 to-violet-600 text-white text-[10px] font-bold uppercase tracking-wider whitespace-nowrap shadow-sm">
                  {ticket.badge}
                </div>
              )}

              <div className="text-center pt-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {ticket.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                  {ticket.id === 'ieee-member'
                    ? 'Valid for all active IEEE student & professional members'
                    : 'Open to all students, academicians & professionals'}
                </p>

                {/* Price Display */}
                <div className="my-6 py-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.05]">
                  <div className="text-5xl sm:text-6xl font-extrabold font-heading text-rose-600 dark:text-rose-400">
                    {ticket.price}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                    per delegate
                  </div>
                </div>
              </div>

              {/* Registration CTA */}
              <div className="mt-4">
                <a
                  href={ticket.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onRegisterClick}
                  className={`group flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                    ticket.highlighted
                      ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/20'
                      : 'bg-slate-900 dark:bg-white/[0.06] hover:bg-slate-800 dark:hover:bg-white/[0.1] text-white border border-transparent dark:border-white/[0.1]'
                  }`}
                >
                  <span>{ticket.ctaText}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* IEEE ID Notice */}
        <div className="mt-8 max-w-xl mx-auto flex items-start gap-3 text-xs text-slate-500 dark:text-slate-400 p-4 rounded-xl border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.01]">
          <ShieldAlert className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
          <span>IEEE Members must provide a valid IEEE Member ID during registration to claim the ₹150 rate.</span>
        </div>

      </div>
    </section>
  );
};
