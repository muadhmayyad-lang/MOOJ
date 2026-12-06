import { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ArrowUpLeft, ArrowUpRight, Calendar, Compass, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COPY, GOOGLE_MAPS_URL, HOTEL_COORDS, type Language } from '../data/hotelData';

interface LocationSectionProps {
  lang: Language;
  quotaExceeded: boolean;
  onBookNow: () => void;
}

function HotelLocationMap({
  lang,
  placeTitle,
  infoDesc,
}: {
  lang: Language;
  placeTitle: string;
  infoDesc: string;
}) {
  const [infoOpen, setInfoOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <Map
      mapId="DEMO_MAP_ID"
      defaultCenter={HOTEL_COORDS}
      defaultZoom={16}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={HOTEL_COORDS}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={placeTitle}
      >
        <Pin background="#0B57D0" borderColor="#051E4B" glyphColor="#FFFFFF" scale={1.25} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 space-y-1.5 text-[#051E4B]">
            <div className="font-display font-bold text-sm">{placeTitle}</div>
            <p className="text-xs text-slate-600 leading-relaxed">{infoDesc}</p>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B57D0] hover:underline"
            >
              <span>{lang === 'ar' ? 'افتح الموقع في خرائط جوجل' : 'Open in Google Maps'}</span>
            </a>
          </div>
        </InfoWindow>
      )}
    </Map>
  );
}

export function LocationSection({ lang, quotaExceeded, onBookNow }: LocationSectionProps) {
  const t = COPY[lang].locationSection;
  const isRtl = lang === 'ar';
  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const canRenderMap = Boolean(apiKey) && !quotaExceeded;

  return (
    <div id="location" className="animate-page-enter">
      {/* Royal-Navy Screen Header */}
      <section className="bg-[#051E4B] text-white pt-24 sm:pt-28 pb-6 sm:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-blue-200">{t.kicker}</p>
          <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-[1.24] headline-balance">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base font-medium text-blue-100">{t.subtitle}</p>
        </div>
      </section>

      {/* Main White Location & Interactive Google Maps Screen */}
      <section className="relative bg-white py-7 sm:py-10 lg:py-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 end-0 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.65)_0%,rgba(255,255,255,0)_72%)] -translate-y-1/3 translate-x-1/4"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Info Column + Primary Action Buttons */}
          <div className="lg:col-span-5 flex flex-col space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/75 p-5 sm:p-6 space-y-4">
              <div className="divide-y divide-slate-200">
                {t.highlights.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0 flex flex-col gap-1">
                    <span className="text-xs font-semibold text-[#0B57D0]">{item.label}</span>
                    <span className="text-sm font-medium text-[#051E4B]">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3.5 border-t border-slate-200 flex items-center justify-between gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                  <Compass className="w-4 h-4 text-[#0B57D0] shrink-0" />
                  <span>{t.mapCardSubtitle}</span>
                </span>
                <span dir="ltr" className="font-mono font-semibold text-[#0B57D0] tabular-nums">
                  26.4418° N, 50.0593° E
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch gap-3">
              <button
                type="button"
                onClick={onBookNow}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-b from-[#0B57D0] to-[#051E4B] text-white text-sm font-bold shadow-[0_8px_20px_-6px_rgba(11,87,208,0.45)] hover:from-[#1264E8] hover:to-[#082A6B] transition-all whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                <span>{t.bookCta}</span>
              </button>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[#0B57D0]/30 bg-[#EFF6FF] text-[#051E4B] text-sm font-semibold hover:bg-[#DBEAFE] transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-[#0B57D0] shrink-0" />
                <span>{t.mapsCta}</span>
                <ExternalArrow className="w-4 h-4 text-[#0B57D0] shrink-0" />
              </a>
            </div>
          </div>

          {/* Interactive Google Maps Card Styled in MOOJ Royal Blue & White */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl overflow-hidden border border-[#BFDBFE] bg-white shadow-[0_20px_50px_-14px_rgba(5,30,75,0.2)]">
            {/* Top Deep Navy Header Strip */}
            <div className="bg-[#051E4B] text-white px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <BrandLogo variant="white" className="h-6 w-auto shrink-0" />
                <div className="min-w-0">
                  <div className="font-display text-sm sm:text-base font-bold truncate">
                    {t.mapCardTitle}
                  </div>
                  <div className="text-[11px] sm:text-xs text-blue-200 truncate">
                    {t.mapCardSubtitle}
                  </div>
                </div>
              </div>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.directionsCta}</span>
                <ExternalArrow className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

            {/* Interactive Google Maps Viewport (Explicit Height Required) */}
            <div className="relative w-full h-[300px] sm:h-[350px] lg:h-[340px] xl:h-[360px] bg-[#EFF6FF]">
              {canRenderMap && apiKey ? (
                <APIProvider
                  apiKey={apiKey}
                  libraries={['marker']}
                  language={lang}
                  region="SA"
                >
                  <HotelLocationMap
                    lang={lang}
                    placeTitle={t.mapCardTitle}
                    infoDesc={t.infoWindowDesc}
                  />
                </APIProvider>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#072B6C] to-[#051E4B] text-white space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-[#60A5FA]" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-display text-lg font-bold">{t.mapCardTitle}</div>
                    <div className="text-xs sm:text-sm text-blue-200">{t.mapCardSubtitle}</div>
                  </div>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#051E4B] text-sm font-bold hover:bg-blue-50 transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#0B57D0]" />
                    <span>{t.mapsCta}</span>
                    <ExternalArrow className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>

            {/* Bottom Coordinate & Direct Link Bar */}
            <div className="px-4 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <div className="flex items-center gap-2 font-medium text-[#051E4B]">
                <MapPin className="w-3.5 h-3.5 text-[#0B57D0] shrink-0" />
                <span>{t.mapCardSubtitle}</span>
              </div>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-mono text-[11px] sm:text-xs font-semibold text-[#0B57D0] hover:underline tabular-nums"
              >
                26.4418° N, 50.0593° E
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
