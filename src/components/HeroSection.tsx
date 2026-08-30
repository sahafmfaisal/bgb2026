import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { EVENT_DETAILS } from '../data/eventData';
import { useTheme } from '../context/ThemeContext';

interface HeroSectionProps {
  onRegisterClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRegisterClick }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const { theme } = useTheme();

  useEffect(() => {
    const targetDate = new Date(EVENT_DETAILS.isoDate).getTime();

    const calculate = () => {
      const diff = targetDate - Date.now();

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff / 3600000) % 24),
          minutes: Math.floor((diff / 60000) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };

    calculate();

    const t = setInterval(calculate, 1000);

    return () => clearInterval(t);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  const logo =
    theme === 'dark'
      ? '/organizers-dark.png'
      : '/organizers-light.png';

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20 transition-colors duration-300">

      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-radial from-rose-500/15 via-violet-500/10 to-transparent dark:from-violet-600/20 dark:via-rose-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:72px_72px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-20 text-center flex flex-col items-center">

        {/* Eyebrow badge */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-rose-500/50" />

          <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-rose-600 dark:text-rose-400">
            IEEE WIE AG Malabar Subsection
          </span>

          <div className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-rose-500/50" />
        </div>

        {/* Main headline */}
        <h1 className="text-[clamp(2.75rem,8vw,7rem)] font-heading font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.0] mb-6">
          Beyond<br />

          <span
            className="inline-block"
            style={{
              background:
                'linear-gradient(120deg, #e11d48 0%, #a855f7 50%, #6366f1 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Glass Barriers
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
          A transformational one-day symposium inspiring engineers, students,
          and future leaders to break limits in tech, innovation, and leadership.
        </p>

        {/* Meta details strip */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10 text-xs sm:text-sm font-medium">

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-800 dark:text-slate-200">
            <Calendar className="w-4 h-4 text-rose-500" />
            <span>{EVENT_DETAILS.date}</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-800 dark:text-slate-200">
            <MapPin className="w-4 h-4 text-violet-500" />
            <span>{EVENT_DETAILS.venue}, Kerala</span>
          </div>

          <div className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400">
            {EVENT_DETAILS.time}
          </div>

        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-16">

          <a
            href={EVENT_DETAILS.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onRegisterClick}
            className="group flex items-center gap-2 px-7 py-3.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm rounded-xl transition-all duration-200 shadow-xl shadow-rose-600/25 hover:shadow-rose-500/35 hover:-translate-y-0.5"
          >
            <span>Register for BGB 2026</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <a
            href="#agenda"
            className="flex items-center gap-2 px-7 py-3.5 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-sm font-semibold rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.1] hover:border-slate-300 dark:hover:border-white/[0.2] transition-all duration-200 shadow-sm dark:shadow-none"
          >
            View Agenda
          </a>

        </div>

        {/* Organizer Logo Marquee */}
        <div className="relative left-1/2 -translate-x-1/2 w-screen overflow-hidden mt-2 mb-12">

          {/* Left fade */}
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 lg:w-40 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent dark:from-[#0B091A]" />

          {/* Right fade */}
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 lg:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent dark:from-[#0B091A]" />

          <div className="flex w-max animate-organizer-marquee translate-x-100 sm:translate-x-350 lg:translate-x-100">

            {/* Set 1 */}
            <div className="flex items-center shrink-0 px-4 sm:px-6 lg:px-10">
              <img
                src={logo}
                alt="Event organizers"
                className="h-6 sm:h-7 lg:h-8 w-auto object-contain opacity-65 dark:opacity-75"
              />
            </div>

            {/* Set 2 */}
            <div className="flex items-center shrink-0 px-4 sm:px-6 lg:px-10">
              <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="h-6 sm:h-7 lg:h-8 w-auto object-contain opacity-65 dark:opacity-75"
              />
            </div>

            {/* Set 3 */}
            <div className="flex items-center shrink-0 px-4 sm:px-6 lg:px-10">
              <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="h-6 sm:h-7 lg:h-8 w-auto object-contain opacity-65 dark:opacity-75"
              />
            </div>

            {/* Set 4 */}
            <div className="flex items-center shrink-0 px-4 sm:px-6 lg:px-10">
              <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="h-6 sm:h-7 lg:h-8 w-auto object-contain opacity-65 dark:opacity-75"
              />
            </div>

            {/* Set 5 */}
            <div className="flex items-center shrink-0 px-4 sm:px-6 lg:px-10">
              <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="h-6 sm:h-7 lg:h-8 w-auto object-contain opacity-65 dark:opacity-75"
              />
            </div>

            {/* Set 6 */}
            <div className="flex items-center shrink-0 px-4 sm:px-6 lg:px-10">
              <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="h-6 sm:h-7 lg:h-8 w-auto object-contain opacity-65 dark:opacity-75"
              />
            </div>

          </div>
        </div>

        {/* Countdown */}
        <div className="w-full max-w-lg">

          <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-500 font-semibold mb-4">
            Countdown to Event
          </p>

          <div className="grid grid-cols-4 gap-3">
            {[
              { value: pad(timeLeft.days), label: 'Days' },
              { value: pad(timeLeft.hours), label: 'Hours' },
              { value: pad(timeLeft.minutes), label: 'Mins' },
              { value: pad(timeLeft.seconds), label: 'Secs' },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center py-4 sm:py-5 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.07] shadow-sm dark:shadow-none"
              >
                <span className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white tabular-nums leading-none">
                  {value}
                </span>

                <span className="mt-2 text-[10px] font-semibold tracking-widest uppercase text-slate-500 dark:text-slate-500">
                  {label}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};