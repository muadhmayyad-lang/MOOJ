import { useEffect, useState, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { APARTMENT_PHOTOS, COPY, type Language, type RoomItem } from '../data/hotelData';

interface ApartmentsSectionProps {
  lang: Language;
  rooms: RoomItem[];
  availabilityFiltered: boolean;
  onResetAvailability: () => void;
  onSelectRoom: (room: RoomItem) => void;
  formatNum: (val: number) => string;
}

let photosPreloaded = false;

function preloadApartmentPhotos() {
  if (photosPreloaded) return;
  photosPreloaded = true;
  APARTMENT_PHOTOS.forEach((src) => {
    const img = new Image();
    img.src = src;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  });
}

function ApartmentCard({
  room,
  lang,
  perNightLabel,
  bookLabel,
  formatNum,
  onSelectRoom,
}: {
  room: RoomItem;
  lang: Language;
  perNightLabel: string;
  bookLabel: string;
  formatNum: (val: number) => string;
  onSelectRoom: (room: RoomItem) => void;
}) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const photos = room.images.length > 0 ? room.images : [room.image];
  const isRtl = lang === 'ar';

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    setPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    setPhotoIdx((prev) => (prev + 1) % photos.length);
  };

  return (
    <article className="group rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between transition-colors hover:border-[#0B57D0]/60 hover:shadow-[0_12px_28px_-10px_rgba(5,30,75,0.16)]">
      <div>
        {/* Instant-Switch Stacked Image Carousel (Zero Delay on Arrow Click) */}
        <div
          onClick={() => onSelectRoom(room)}
          className="relative aspect-[16/10] bg-[#051E4B] overflow-hidden cursor-pointer"
        >
          {photos.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt={idx === 0 ? room.imageAlt[lang] : ''}
              loading="eager"
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover ${
                idx === photoIdx ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
              }`}
              referrerPolicy="no-referrer"
            />
          ))}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#031230]/75 to-transparent z-10"
          />

          {/* Apartment Number Badge */}
          <span className="absolute top-2.5 start-2.5 z-20 px-2.5 py-1 rounded-md bg-[#051E4B]/90 text-white text-xs font-extrabold shadow-sm tabular-nums">
            {room.name[lang]}
          </span>

          {/* Multi-Photo Counter & Prev/Next Controls */}
          {photos.length > 1 && (
            <>
              <div className="absolute bottom-2.5 end-2.5 z-20 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#051E4B]/90 text-white text-[11px] font-bold tabular-nums">
                <Images className="w-3 h-3 text-blue-200 shrink-0" />
                <span>
                  {photoIdx + 1} / {photos.length}
                </span>
              </div>

              <div className="absolute bottom-2 start-2.5 z-20 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={isRtl ? handleNext : handlePrev}
                  aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous photo'}
                  className="w-7 h-7 rounded-full bg-white/95 text-[#051E4B] hover:bg-white shadow-sm flex items-center justify-center active:scale-95 transition-transform"
                >
                  <ChevronRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={isRtl ? handlePrev : handleNext}
                  aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next photo'}
                  className="w-7 h-7 rounded-full bg-white/95 text-[#051E4B] hover:bg-white shadow-sm flex items-center justify-center active:scale-95 transition-transform"
                >
                  <ChevronLeft className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Compact High-Contrast Card Body */}
        <div className="p-3.5 sm:p-4 space-y-1.5">
          <h2 className="font-display text-base sm:text-[17px] font-extrabold text-[#051E4B]">
            {room.name[lang]}
          </h2>

          <div className="text-xs font-bold text-[#0B57D0] tabular-nums">{room.meta[lang]}</div>

          <p className="text-xs sm:text-[13px] font-medium text-slate-700 leading-relaxed line-clamp-2">
            {room.description[lang]}
          </p>
        </div>
      </div>

      {/* Compact High-Contrast Footer: Nightly Price Only + Action */}
      <div className="px-3.5 sm:px-4 py-3 border-t border-slate-200 bg-slate-50/85 flex items-center justify-between gap-2.5">
        <div className="flex items-baseline gap-1 tabular-nums">
          <span className="font-display text-lg sm:text-xl font-extrabold text-[#051E4B]">
            {formatNum(room.pricePerNight)}
          </span>
          <span className="text-xs font-bold text-[#0B57D0]">{perNightLabel}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelectRoom(room)}
          className="px-3.5 py-2 rounded-lg bg-[#0B57D0] text-white text-xs font-bold hover:bg-[#0842A0] transition-colors whitespace-nowrap shrink-0 shadow-sm"
        >
          {bookLabel}
        </button>
      </div>
    </article>
  );
}

export function ApartmentsSection({
  lang,
  rooms,
  availabilityFiltered,
  onResetAvailability,
  onSelectRoom,
  formatNum,
}: ApartmentsSectionProps) {
  const t = COPY[lang].roomsSection;

  useEffect(() => {
    preloadApartmentPhotos();
  }, []);

  return (
    <div id="rooms" className="animate-page-enter">
      {/* Slim Royal-Navy Header */}
      <section className="bg-[#051E4B] text-white pt-24 sm:pt-28 pb-6 sm:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-blue-200">{t.kicker}</p>
          <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-[1.24] headline-balance">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-blue-50/95 leading-relaxed max-w-3xl">
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* Main White Apartments Grid */}
      <section className="bg-white py-6 sm:py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-5">
          {availabilityFiltered && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#051E4B]">
              <span>
                {lang === 'ar'
                  ? `عرض الشقق المناسبة لعدد الضيوف المحدد (${rooms.length})`
                  : `Showing apartments matching your selected guest count (${rooms.length})`}
              </span>
              <button
                type="button"
                onClick={onResetAvailability}
                className="text-[#0B57D0] font-bold hover:underline whitespace-nowrap"
              >
                {t.resetFilter}
              </button>
            </div>
          )}

          {rooms.length === 0 ? (
            <div className="p-8 rounded-2xl border border-slate-200 bg-slate-50 text-center space-y-4">
              <p className="text-slate-800 text-sm sm:text-base font-semibold">
                {t.noRoomsForGuests}
              </p>
              <button
                type="button"
                onClick={onResetAvailability}
                className="px-5 py-2.5 rounded-lg bg-[#0B57D0] text-white text-sm font-bold hover:bg-[#0842A0] transition-colors"
              >
                {t.resetFilter}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {rooms.map((room) => (
                <ApartmentCard
                  key={room.id}
                  room={room}
                  lang={lang}
                  perNightLabel={t.perNight}
                  bookLabel={t.bookRoom}
                  formatNum={formatNum}
                  onSelectRoom={onSelectRoom}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
