import React from 'react';
import { Ticket, CheckCircle2, ArrowRight, Sparkles, ShieldAlert } from 'lucide-react';
import { TICKETS } from '../data/eventData';

interface TicketsSectionProps {
  onRegisterClick?: () => void;
}

export const TicketsSection: React.FC<TicketsSectionProps> = ({ onRegisterClick }) => {
  return (
    <section id="tickets" className="py-20 md:py-28 relative bg-[#080614] border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold tracking-wide uppercase mb-3">
            <Ticket className="w-3.5 h-3.5" />
            Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Reserve Your <span className="text-gradient-primary">BGB '26 Pass</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Choose your category. Seats are limited to ensure an interactive hands-on workshop environment.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {TICKETS.map((ticket) => (
            <div
              key={ticket.id}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                ticket.highlighted
                  ? 'bg-gradient-to-b from-purple-950/40 via-rose-950/30 to-[#0B091A] border-2 border-rose-500/50 shadow-2xl shadow-rose-600/20 scale-102'
                  : 'glass-card border border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Badge for highlighted option */}
              {ticket.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-rose-600 to-purple-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1.5 whitespace-nowrap">
                  <Sparkles className="w-3.5 h-3.5" />
                  {ticket.badge}
                </div>
              )}

              <div>
                <h3 className="text-2xl font-bold font-heading text-white mb-2">{ticket.name}</h3>
                
                {/* Price Display */}
                <div className="flex items-baseline gap-2 my-4">
                  <span className="text-4xl sm:text-5xl font-extrabold font-heading text-gradient-primary">
                    {ticket.price}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">/ Delegate Pass</span>
                </div>

                <p className="text-xs text-slate-400 mb-6">
                  Inclusive of all sessions, workshop materials, certificate, goodies, and lunch.
                </p>

                {/* Features Checklist */}
                <div className="space-y-3 pt-4 border-t border-slate-800/80 mb-8">
                  {ticket.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Registration CTA */}
              <div>
                <a
                  href={ticket.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onRegisterClick}
                  className={`w-full py-4 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg ${
                    ticket.highlighted
                      ? 'bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 text-white shadow-rose-600/30'
                      : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700'
                  }`}
                >
                  <span>{ticket.ctaText}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* IEEE Membership Verification Note */}
        <div className="mt-12 p-4 rounded-xl bg-slate-900/80 border border-slate-800 max-w-2xl mx-auto flex items-center gap-3 text-xs text-slate-400">
          <ShieldAlert className="w-5 h-5 text-purple-400 shrink-0" />
          <span>
            Note: IEEE Members must provide a valid IEEE Member ID during registration on the IEEE portal to claim the ₹150 member rate.
          </span>
        </div>

      </div>
    </section>
  );
};
