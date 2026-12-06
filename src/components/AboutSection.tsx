import { Building2, CalendarCheck, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COPY, type Language } from '../data/hotelData';

interface AboutSectionProps {
  lang: Language;
}

const REASON_ICONS = [MapPin, Building2, CalendarCheck, ShieldCheck, Sparkles];

export function AboutSection({ lang }: AboutSectionProps) {
  const t = COPY[lang].aboutSection;

  return (
    <div id="about" className="animate-page-enter">
      {/* 1. Slim Royal-Navy Header: عن موج */}
      <section className="bg-[#051E4B] text-white pt-24 sm:pt-28 pb-6 sm:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-2.5">
          <p className="text-xs sm:text-sm font-semibold text-blue-200">{t.kicker}</p>
          <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-[1.24] headline-balance">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base lg:text-[17px] text-blue-50/95 leading-relaxed max-w-3xl">
            {t.introPrimary}
          </p>
        </div>
      </section>

      {/* 2. White Canvas: Comfort Intro (Moved Outside Blue Header) + Why Choose MOOJ Grid */}
      <section className="bg-white py-6 sm:py-9 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-7 sm:space-y-9">
          {/* Moved out from inside the blue card to clean crisp light canvas */}
          <div className="rounded-2xl border border-[#BFDBFE] border-s-4 border-s-[#0B57D0] bg-slate-50/85 p-5 sm:p-6 lg:p-7 space-y-2.5">
            <div className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#051E4B]">
              <BrandLogo variant="cobalt" className="h-5 w-auto shrink-0" />
              <span>{t.comfortHeading}</span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
              {t.introSecondary}
            </p>
          </div>

          {/* Clear High-Contrast Section Heading + Why Choose MOOJ Bento Grid */}
          <div className="space-y-5 sm:space-y-6">
            <div className="space-y-2 border-b border-slate-200 pb-4 sm:pb-5">
              <div className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#0B57D0]">
                <span className="w-2 h-2 rounded-full bg-[#0B57D0] shrink-0" />
                <span>{t.whyKicker}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#051E4B] headline-balance">
                {t.whyTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
              {t.reasons.map((reason, idx) => {
                const Icon = REASON_ICONS[idx] ?? Sparkles;
                const colSpanClass =
                  idx < 2
                    ? 'lg:col-span-3'
                    : idx === 4
                      ? 'sm:col-span-2 lg:col-span-2'
                      : 'lg:col-span-2';

                return (
                  <article
                    key={reason.num}
                    className={`${colSpanClass} rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-[#EFF6FF]/65 hover:border-[#0B57D0]/35 p-5 sm:p-6 flex flex-col justify-between space-y-4 transition-colors`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#051E4B] text-white flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-[#0B57D0] tabular-nums">
                        {reason.num}.
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#051E4B]">
                        {reason.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{reason.desc}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
