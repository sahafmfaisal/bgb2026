import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Sparkles, ArrowRight, ShieldCheck, Ticket } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventData';

interface HeroSectionProps {
  onRegisterClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRegisterClick }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date(EVENT_DETAILS.isoDate).getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-radial-gradient">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[350px] h-[350px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid overlay texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Flagship Organizers Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/25 backdrop-blur-md mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-rose-400 animate-pulse" />
          <span className="text-xs sm:text-sm font-medium text-rose-200">
            {EVENT_DETAILS.tagline}
          </span>
          <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-rose-400" />
          <span className="hidden sm:inline-block text-xs text-rose-300/80 font-normal">
            Host: {EVENT_DETAILS.host}
          </span>
        </div>

        {/* Main Event Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
          Beyond Glass <br className="hidden sm:inline" />
          <span className="text-gradient-primary">Barriers ’26</span>
        </h1>

        {/* Core Subtitle */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-slate-300 font-normal mb-10 leading-relaxed">
          Inspiring, empowering, and leading budding engineers & professionals. Join trailblazing women in technology, leadership, mental wellness, and innovation to break conventional limits.
        </p>

        {/* Date & Venue Quick Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-12">
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
            <Calendar className="w-5 h-5 text-rose-400" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Date & Time</div>
              <div className="text-xs sm:text-sm font-semibold text-white">{EVENT_DETAILS.date} • {EVENT_DETAILS.time}</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
            <MapPin className="w-5 h-5 text-purple-400" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Venue</div>
              <div className="text-xs sm:text-sm font-semibold text-white">{EVENT_DETAILS.venue}</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Eligibility</div>
              <div className="text-xs sm:text-sm font-semibold text-white">{EVENT_DETAILS.eligibility}</div>
            </div>
          </div>
        </div>

        {/* Countdown Timer */}
        <div className="max-w-2xl mx-auto mb-12 p-6 rounded-2xl glass-card border border-rose-500/20 shadow-xl">
          <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-4 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            Countdown to BGB '26
          </div>
          <div className="grid grid-cols-4 gap-3 sm:gap-6 text-center">
            <div className="p-3 sm:p-4 rounded-xl bg-slate-950/70 border border-slate-800">
              <span className="block text-2xl sm:text-4xl md:text-5xl font-extrabold font-heading text-rose-400">{timeLeft.days}</span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider">Days</span>
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-slate-950/70 border border-slate-800">
              <span className="block text-2xl sm:text-4xl md:text-5xl font-extrabold font-heading text-purple-400">{timeLeft.hours}</span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider">Hours</span>
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-slate-950/70 border border-slate-800">
              <span className="block text-2xl sm:text-4xl md:text-5xl font-extrabold font-heading text-indigo-400">{timeLeft.minutes}</span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider">Mins</span>
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-slate-950/70 border border-slate-800">
              <span className="block text-2xl sm:text-4xl md:text-5xl font-extrabold font-heading text-rose-300">{timeLeft.seconds}</span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider">Secs</span>
            </div>
          </div>
        </div>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-16">
          <a
            href={EVENT_DETAILS.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onRegisterClick}
            className="w-full sm:w-auto px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 rounded-2xl shadow-xl shadow-rose-600/35 hover:shadow-2xl hover:shadow-rose-600/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <Ticket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>Register Now for BGB '26</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#agenda"
            className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-2xl transition-all duration-300 hover:text-white flex items-center justify-center gap-2"
          >
            View Event Agenda
          </a>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-slate-800/80">
          {EVENT_DETAILS.stats.map((stat, idx) => (
            <div key={idx} className="p-3 text-center">
              <div className="text-2xl sm:text-3xl font-extrabold font-heading text-white">{stat.value}</div>
              <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
