import { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { type Language } from '../data/hotelData';

interface LoadingScreenProps {
  lang: Language;
}

export function LoadingScreen({ lang }: LoadingScreenProps) {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
      document.body.style.overflow = previousOverflow;
    }, 2700);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 3000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (phase === 'done') return null;

  const waitLabel = lang === 'ar' ? 'يرجى الانتظار' : 'Please wait';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={waitLabel}
      className={`fixed inset-0 z-[100] flex items-center justify-center px-6 bg-white/55 backdrop-blur-2xl transition-opacity duration-300 ease-out ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle Coastal Radial Glow Behind the Spinner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(219,234,254,0.65)_0%,rgba(255,255,255,0.28)_48%,rgba(191,219,254,0.35)_100%)]"
      />

      {/* Center White Glass Medallion */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-5 px-10 py-9 rounded-3xl bg-white/85 backdrop-blur-xl border border-[#60A5FA]/40 shadow-[0_24px_60px_-12px_rgba(11,87,208,0.26),0_6px_20px_rgba(5,30,75,0.08)]">
        {/* Dual Rotating Ring Spinner with Stationary MOOJ Wave Mark */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
          {/* Outer Static Track */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-[3px] border-[#DBEAFE]"
          />

          {/* Primary Cobalt Rotating Arc */}
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full animate-[spin_1.05s_linear_infinite]"
          >
            <defs>
              <linearGradient id="moojSpinnerArc" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#051E4B" />
                <stop offset="55%" stopColor="#0B57D0" />
                <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="url(#moojSpinnerArc)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="185 105"
            />
          </svg>

          {/* Secondary Inner Counter-Rotating Coastal Arc */}
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="absolute inset-2.5 w-[calc(100%-1.25rem)] h-[calc(100%-1.25rem)] animate-[spin_1.7s_linear_infinite_reverse]"
          >
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="#3B82F6"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="85 205"
            />
          </svg>

          {/* Centered MOOJ Wave Emblem */}
          <div className="relative z-10 flex items-center justify-center">
            <BrandLogo variant="cobalt" className="h-7 sm:h-8 w-auto" />
          </div>
        </div>

        {/* Brand + "يرجى الانتظار" Text */}
        <div className="flex flex-col items-center gap-1 text-center">
          <span
            dir="ltr"
            className="font-display text-sm sm:text-base font-extrabold tracking-[0.14em] text-[#0B57D0]"
          >
            MOOJ
          </span>
          <p className="font-display text-lg sm:text-xl font-bold text-[#051E4B] tracking-tight whitespace-nowrap">
            {waitLabel}
          </p>
        </div>
      </div>
    </div>
  );
}
