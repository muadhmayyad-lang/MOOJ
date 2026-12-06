import { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, LogOut, X } from 'lucide-react';
import { type Language, type RoomItem, ROOMS } from '../data/hotelData';
import { WaterScrollbar } from './WaterScrollbar';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom: RoomItem | null;
  lang: Language;
}

export function BookingModal({ isOpen, onClose, selectedRoom, lang }: BookingModalProps) {
  const [roomChoiceId, setRoomChoiceId] = useState<string>(selectedRoom?.id ?? ROOMS[0].id);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const modalScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedRoom) {
      setRoomChoiceId(selectedRoom.id);
    }
    setActivePhotoIdx(0);
  }, [selectedRoom, isOpen]);

  useEffect(() => {
    setActivePhotoIdx(0);
  }, [roomChoiceId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeRoom = ROOMS.find((r) => r.id === roomChoiceId) ?? ROOMS[0];
  const photos = activeRoom.images.length > 0 ? activeRoom.images : [activeRoom.image];
  const isRtl = lang === 'ar';

  const formattedRate = new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-US').format(
    activeRoom.pricePerNight
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#031230]/70 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      {/* Custom MOOJ Water Scrollbar Bound Directly to This Modal */}
      <WaterScrollbar scrollContainerRef={modalScrollRef} zIndexClass="z-[60]" />

      <div
        ref={modalScrollRef}
        className="modal-scroll relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white text-[#051E4B] border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-lg sm:text-xl font-extrabold text-[#051E4B]"
            >
              {lang === 'ar' ? 'تفاصيل الشقة' : 'Apartment Details'}
            </h2>
            <p className="text-xs font-bold text-[#0B57D0] mt-0.5 tabular-nums">
              {activeRoom.name[lang]} · {activeRoom.meta[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="h-9 w-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 hover:text-[#051E4B] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body: Multi-Photo Gallery + Apartment Info */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-start">
            {/* Instant-Switch Photo Viewer + Thumbnails */}
            <div className="md:col-span-7 space-y-2">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#051E4B]">
                {photos.map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt={idx === 0 ? activeRoom.imageAlt[lang] : ''}
                    loading="eager"
                    decoding="async"
                    className={`absolute inset-0 w-full h-full object-cover ${
                      idx === activePhotoIdx
                        ? 'opacity-100 z-10'
                        : 'opacity-0 pointer-events-none z-0'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                ))}

                {photos.length > 1 && (
                  <>
                    <div className="absolute bottom-2 end-2 z-20 px-2 py-0.5 rounded-md bg-[#051E4B]/90 text-white text-[11px] font-bold tabular-nums">
                      {activePhotoIdx + 1} / {photos.length}
                    </div>
                    <div className="absolute bottom-2 start-2 z-20 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIdx((prev) =>
                            isRtl
                              ? (prev + 1) % photos.length
                              : (prev - 1 + photos.length) % photos.length
                          )
                        }
                        aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous photo'}
                        className="w-7 h-7 rounded-full bg-white/95 text-[#051E4B] hover:bg-white shadow-sm flex items-center justify-center active:scale-95 transition-transform"
                      >
                        <ChevronRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIdx((prev) =>
                            isRtl
                              ? (prev - 1 + photos.length) % photos.length
                              : (prev + 1) % photos.length
                          )
                        }
                        aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next photo'}
                        className="w-7 h-7 rounded-full bg-white/95 text-[#051E4B] hover:bg-white shadow-sm flex items-center justify-center active:scale-95 transition-transform"
                      >
                        <ChevronLeft className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
                      </button>
                    </div>
                  </>
                )}
              </div>

              {photos.length > 1 && (
                <div className="grid grid-cols-5 gap-1.5">
                  {photos.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      aria-label={
                        lang === 'ar' ? `صورة الشقة ${idx + 1}` : `Apartment photo ${idx + 1}`
                      }
                      className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-opacity ${
                        idx === activePhotoIdx
                          ? 'border-[#0B57D0] ring-1 ring-[#0B57D0] opacity-100'
                          : 'border-slate-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Switch Apartment + Nightly Rate + Amenities */}
            <div className="md:col-span-5 flex flex-col space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#051E4B] mb-1.5">
                  {lang === 'ar' ? 'اختر الشقة' : 'Select Apartment'}
                </label>
                <select
                  value={activeRoom.id}
                  onChange={(e) => setRoomChoiceId(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm font-bold text-[#051E4B] focus:outline-none focus:border-[#0B57D0]"
                >
                  {ROOMS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name[lang]} — {r.pricePerNight}{' '}
                      {lang === 'ar' ? 'ر.س / ليلة' : 'SAR / night'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-3 flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#051E4B]">
                  {lang === 'ar' ? 'السعر لليلة' : 'Nightly Rate'}
                </span>
                <div className="flex items-baseline gap-1 tabular-nums">
                  <span className="font-display text-lg font-extrabold text-[#051E4B]">
                    {formattedRate}
                  </span>
                  <span className="text-xs font-bold text-[#0B57D0]">
                    {lang === 'ar' ? 'ر.س / ليلة' : 'SAR / night'}
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                {activeRoom.description[lang]}
              </p>

              <ul className="space-y-1.5 text-xs sm:text-sm font-medium text-slate-700">
                {activeRoom.amenities[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#0B57D0] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer Action Bar: Single Exit Button */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-end">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#051E4B] text-white text-sm font-bold hover:bg-[#0B57D0] transition-colors whitespace-nowrap"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>{lang === 'ar' ? 'خروج' : 'Exit'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
