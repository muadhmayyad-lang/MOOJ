import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  Loader2,
  RefreshCw,
  X,
} from 'lucide-react';
import { type Language, type RoomItem } from '../data/hotelData';

export interface ApartmentReservationRange {
  checkIn: string;
  checkOut: string;
}

interface AvailabilityCalendarProps {
  lang: Language;
  selectedApartments: RoomItem[];
  bookingsByApartment: Record<number, ApartmentReservationRange[]>;
  adminBlockedDates: string[];
  selectedCheckIn: string | null;
  selectedCheckOut: string | null;
  onChangeDates: (checkIn: string | null, checkOut: string | null) => void;
  onConflictChange: (conflictApartments: number[]) => void;
  createdBookingToast?: string | null;
  onDismissCreatedToast?: () => void;
}

const ARABIC_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const ENGLISH_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const ARABIC_WEEKDAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const ENGLISH_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const availableYears = Array.from({ length: 13 }, (_, idx) => 2024 + idx);

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function addDaysToIso(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().split('T')[0];
}

export function diffNightsIso(startIso: string, endIso: string): number {
  const [y1, m1, d1] = startIso.split('-').map(Number);
  const [y2, m2, d2] = endIso.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.max(0, Math.round((t2 - t1) / (1000 * 60 * 60 * 24)));
}

export function AvailabilityCalendar({
  lang,
  selectedApartments,
  bookingsByApartment,
  adminBlockedDates,
  selectedCheckIn,
  selectedCheckOut,
  onChangeDates,
  onConflictChange,
  createdBookingToast = null,
  onDismissCreatedToast,
}: AvailabilityCalendarProps) {
  const today = useMemo(() => new Date(), []);
  const todayIso = useMemo(
    () => toIsoDate(today.getFullYear(), today.getMonth(), today.getDate()),
    [today]
  );

  const [viewYear, setViewYear] = useState<number>(today.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(today.getMonth());
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [calendarNotice, setCalendarNotice] = useState<{
    type: 'blocked' | 'success';
    message: string;
  } | null>(null);
  const [turnoverHintOpen, setTurnoverHintOpen] = useState<boolean>(false);

  const runLoad = () => {
    setLoading(true);
    setLoadError(false);
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 320);
    return () => window.clearTimeout(timer);
  };

  useEffect(() => {
    return runLoad();
  }, [selectedApartments.map((a) => a.apartmentNumber).join(',')]);

  const adminBlockedSet = useMemo(() => new Set(adminBlockedDates), [adminBlockedDates]);

  const isDayOccupiedForApartments = useMemo(() => {
    return (iso: string): number[] => {
      const conflicts: number[] = [];
      for (const apt of selectedApartments) {
        const list = bookingsByApartment[apt.apartmentNumber] ?? [];
        const busy = list.some((b) => iso >= b.checkIn && iso < b.checkOut);
        if (busy) {
          conflicts.push(apt.apartmentNumber);
        }
      }
      return conflicts;
    };
  }, [bookingsByApartment, selectedApartments]);

  const checkRangeConflicts = useMemo(() => {
    return (startIso: string, endIso: string): number[] => {
      const conflictSet = new Set<number>();
      let cursor = startIso;
      let guard = 0;
      while (cursor < endIso && guard < 120) {
        if (adminBlockedSet.has(cursor)) {
          selectedApartments.forEach((a) => conflictSet.add(a.apartmentNumber));
        }
        const dayBusy = isDayOccupiedForApartments(cursor);
        dayBusy.forEach((num) => conflictSet.add(num));
        cursor = addDaysToIso(cursor, 1);
        guard++;
      }
      return Array.from(conflictSet).sort((a, b) => a - b);
    };
  }, [adminBlockedSet, isDayOccupiedForApartments, selectedApartments]);

  useEffect(() => {
    if (!selectedCheckIn || !selectedCheckOut) {
      onConflictChange([]);
      return;
    }
    const conflicts = checkRangeConflicts(selectedCheckIn, selectedCheckOut);
    onConflictChange(conflicts);
  }, [selectedCheckIn, selectedCheckOut, checkRangeConflicts, onConflictChange]);

  const isRangeClearForCheckout = useMemo(() => {
    return (startIso: string, endIso: string): boolean => {
      if (endIso <= startIso) return false;
      return checkRangeConflicts(startIso, endIso).length === 0;
    };
  }, [checkRangeConflicts]);

  const firstDayOfWeek = useMemo(
    () => new Date(viewYear, viewMonth, 1).getDay(),
    [viewYear, viewMonth]
  );

  const daysInMonth = useMemo(
    () => new Date(viewYear, viewMonth + 1, 0).getDate(),
    [viewYear, viewMonth]
  );

  const months = lang === 'ar' ? ARABIC_MONTHS : ENGLISH_MONTHS;
  const weekdays = lang === 'ar' ? ARABIC_WEEKDAYS : ENGLISH_WEEKDAYS;
  const isRtl = lang === 'ar';

  const goToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
  };

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => Math.max(2024, y - 1));
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => Math.min(2036, y + 1));
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (iso: string) => {
    if (iso < todayIso) {
      setCalendarNotice({
        type: 'blocked',
        message:
          lang === 'ar'
            ? 'لا يمكن اختيار تاريخ ماضٍ للحجز.'
            : 'Past dates cannot be selected.',
      });
      return;
    }

    const isAdminBlocked = adminBlockedSet.has(iso);
    const bookedApartments = isDayOccupiedForApartments(iso);
    const isBooked = bookedApartments.length > 0;

    if (!selectedCheckIn || (selectedCheckIn && selectedCheckOut) || iso <= selectedCheckIn) {
      if (isAdminBlocked) {
        setCalendarNotice({
          type: 'blocked',
          message:
            lang === 'ar'
              ? `التاريخ ${iso} مغلق من الإدارة ولا يمكن بدء الإقامة فيه.`
              : `Date ${iso} is blocked by management.`,
        });
        return;
      }
      if (isBooked) {
        setCalendarNotice({
          type: 'blocked',
          message:
            lang === 'ar'
              ? `اليوم ${iso} محجوز بالكامل للشقق (${bookedApartments.join('، ')}). يمكنك اختياره كيوم خروج فقط (13:00) إذا بدأت إقامتك قبله.`
              : `Date ${iso} is fully booked for apartments (${bookedApartments.join(', ')}). Check-out at 13:00 is allowed if stay starts earlier.`,
        });
        return;
      }

      onChangeDates(iso, null);
      setTurnoverHintOpen(false);
      setCalendarNotice({
        type: 'success',
        message:
          lang === 'ar'
            ? `تم تحديد تاريخ الدخول: ${iso}. اختر تاريخ الخروج الآن.`
            : `Check-in selected: ${iso}. Select check-out date now.`,
      });
      return;
    }

    const conflicts = checkRangeConflicts(selectedCheckIn, iso);
    if (conflicts.length > 0) {
      setCalendarNotice({
        type: 'blocked',
        message:
          lang === 'ar'
            ? `الفترة من ${selectedCheckIn} إلى ${iso} محجوزة أو مغلقة للشقة رقم (${conflicts.join('، ')}).`
            : `Dates ${selectedCheckIn} to ${iso} are unavailable for apartment(s) (${conflicts.join(', ')}).`,
      });
      return;
    }

    onChangeDates(selectedCheckIn, iso);
    setTurnoverHintOpen(isBooked || isAdminBlocked);

    const nightsCount = diffNightsIso(selectedCheckIn, iso);
    setCalendarNotice({
      type: 'success',
      message:
        lang === 'ar'
          ? `تم اختيار الفترة من ${selectedCheckIn} إلى ${iso} (${nightsCount} ${nightsCount === 1 ? 'ليلة' : nightsCount === 2 ? 'ليلتين' : nightsCount <= 10 ? 'ليالٍ' : 'ليلة'}).`
          : `Selected ${selectedCheckIn} to ${iso} (${nightsCount} nights).`,
    });
  };

  return (
    <div className="border-2 border-[#0B57D0]/25 rounded-3xl p-4 sm:p-6 bg-gradient-to-b from-white via-[#F8FBFF] to-[#EFF6FF]/85 shadow-[0_16px_40px_-16px_rgba(5,30,75,0.16)] space-y-4">
      {/* Header: Calendar Icon + Title + Today Button + Prev/Next Arrows + Month & Year Dropdowns */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#BFDBFE]/80 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-b from-[#0B57D0] to-[#051E4B] text-white border border-[#60A5FA]/50 shadow-sm flex items-center justify-center shrink-0">
            <CalendarIcon className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-display text-base sm:text-lg font-extrabold text-[#051E4B]">
              {lang === 'ar' ? 'تقويم التوفر للشقق' : 'Apartment Availability Calendar'}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={goToday}
            className="px-3 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#93C5FD] text-xs font-bold text-[#051E4B] transition-colors whitespace-nowrap"
          >
            {lang === 'ar' ? 'اليوم' : 'Today'}
          </button>

          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label={lang === 'ar' ? 'السابق' : 'Previous'}
              title={lang === 'ar' ? 'السابق' : 'Previous'}
              className="w-8 h-8 rounded-lg border border-[#BFDBFE] bg-white hover:bg-[#EFF6FF] text-[#051E4B] flex items-center justify-center transition-colors"
            >
              {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={goNextMonth}
              aria-label={lang === 'ar' ? 'التالي' : 'Next'}
              title={lang === 'ar' ? 'التالي' : 'Next'}
              className="w-8 h-8 rounded-lg border border-[#BFDBFE] bg-white hover:bg-[#EFF6FF] text-[#051E4B] flex items-center justify-center transition-colors"
            >
              {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          <select
            aria-label={lang === 'ar' ? 'الشهر' : 'Month'}
            value={viewMonth}
            onChange={(e) => setViewMonth(Number(e.target.value))}
            className="h-8 px-2.5 rounded-lg border border-[#93C5FD] bg-white text-xs font-bold text-[#051E4B] focus:outline-none focus:border-[#0B57D0]"
          >
            {months.map((m, idx) => (
              <option key={m} value={idx}>
                {m}
              </option>
            ))}
          </select>

          <select
            aria-label={lang === 'ar' ? 'السنة' : 'Year'}
            value={viewYear}
            onChange={(e) => setViewYear(Number(e.target.value))}
            className="h-8 px-2.5 rounded-lg border border-[#93C5FD] bg-white text-xs font-bold text-[#051E4B] tabular-nums focus:outline-none focus:border-[#0B57D0]"
          >
            {availableYears.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Created Booking Toast ("تم إنشاء الحجز") */}
      {createdBookingToast && (
        <div
          role="status"
          className="rounded-xl border border-[#3B82F6]/45 bg-[#EFF6FF] px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-[#051E4B]"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#0B57D0] shrink-0" />
            <span>
              {lang === 'ar' ? 'تم إنشاء الحجز: ' : 'Booking created: '}
              {createdBookingToast}
            </span>
          </div>
          {onDismissCreatedToast && (
            <button
              type="button"
              onClick={onDismissCreatedToast}
              aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
              className="p-1 rounded-md hover:bg-[#0B57D0]/10 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Dismissible calendarNotice Banner (Red blocked / Ocean-Green success) */}
      {calendarNotice && (
        <div
          role="status"
          className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold ${
            calendarNotice.type === 'blocked'
              ? 'bg-rose-50 border-rose-400 text-rose-900'
              : 'bg-[#EFF6FF] border-[#60A5FA] text-[#051E4B]'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            {calendarNotice.type === 'blocked' ? (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#0B57D0] shrink-0" />
            )}
            <span>{calendarNotice.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setCalendarNotice(null)}
            aria-label={lang === 'ar' ? 'إغلاق الإشعار' : 'Dismiss notice'}
            className="p-1 rounded-md hover:bg-black/5 shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Toast Hint: "نصيحة مهمة" (turnover 13:00/16:00) */}
      <div
        className={`rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5 text-xs ${
          turnoverHintOpen
            ? 'bg-[#DBEAFE]/80 border-[#3B82F6] text-[#051E4B]'
            : 'bg-white/95 border-[#BFDBFE] text-[#051E4B]'
        }`}
      >
        <Info className="w-4 h-4 text-[#0B57D0] shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-extrabold text-[#051E4B]">
            {lang === 'ar' ? 'نصيحة مهمة: ' : 'Important Note: '}
          </span>
          <span className="font-medium text-slate-700">
            {lang === 'ar'
              ? 'الخروج على يوم محجوز مسموح لأن المغادرة 13:00 (1:00 ظهراً) والدخول 16:00 (4:00 عصراً).'
              : 'Check-out on a booked day is permitted because turnover is 13:00 check-out / 16:00 check-in.'}
          </span>
        </div>
      </div>

      {/* Loading / Error / 7-Column Calendar Grid */}
      {loading ? (
        <div className="py-10 flex flex-col items-center justify-center gap-3 text-[#051E4B]">
          <Loader2 className="w-7 h-7 animate-spin text-[#0B57D0]" />
          <p className="text-sm font-bold">
            {lang === 'ar' ? 'جاري تحميل الحجوزات' : 'Loading reservations'}
          </p>
        </div>
      ) : loadError ? (
        <div className="rounded-2xl border border-rose-400 bg-rose-50 p-6 text-center space-y-3">
          <p className="text-sm font-bold text-rose-900">
            {lang === 'ar'
              ? 'حدث خطأ أثناء تحميل الحجوزات.'
              : 'Failed to load bookings.'}
          </p>
          <button
            type="button"
            onClick={runLoad}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'أعد المحاولة' : 'Try Again'}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {/* 7-Column Weekday Header */}
          <div className="grid grid-cols-7 gap-1.5 rounded-xl bg-[#051E4B]/[0.06] border border-[#DBEAFE]/80 p-1.5 text-center">
            {weekdays.map((wd) => (
              <div
                key={wd}
                className="text-[11px] sm:text-xs font-extrabold text-[#051E4B] py-1 truncate"
              >
                {wd}
              </div>
            ))}
          </div>

          {/* 7-Column Days Grid */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
              <div key={`empty-${idx}`} aria-hidden="true" className="h-10 sm:h-12" />
            ))}

            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((dayNum) => {
              const iso = toIsoDate(viewYear, viewMonth, dayNum);
              const isPast = iso < todayIso;
              const isAdminBlocked = adminBlockedSet.has(iso);
              const dayConflicts = isDayOccupiedForApartments(iso);
              const isBooked = dayConflicts.length > 0;

              const isCheckIn = selectedCheckIn === iso;
              const isCheckOut = selectedCheckOut === iso;
              const isInRange = Boolean(
                selectedCheckIn &&
                  selectedCheckOut &&
                  iso > selectedCheckIn &&
                  iso < selectedCheckOut
              );

              const isValidTurnoverHint = Boolean(
                selectedCheckIn &&
                  !selectedCheckOut &&
                  iso > selectedCheckIn &&
                  (isBooked || isAdminBlocked) &&
                  isRangeClearForCheckout(selectedCheckIn, iso)
              );

              let cellStyle =
                'bg-white border-[#CBD5E1]/90 text-[#051E4B] hover:border-[#0B57D0] hover:bg-[#EFF6FF]';

              if (isPast) {
                cellStyle = 'bg-slate-100/80 border-slate-200 text-slate-400 cursor-not-allowed';
              } else if (isCheckIn) {
                cellStyle =
                  'bg-[#051E4B] text-white border-[#3B82F6] shadow-[0_6px_14px_-4px_rgba(5,30,75,0.45)]';
              } else if (isCheckOut) {
                cellStyle =
                  'bg-[#0B57D0] text-white border-[#051E4B] shadow-[0_6px_14px_-4px_rgba(11,87,208,0.45)]';
              } else if (isInRange) {
                cellStyle = 'bg-[#DBEAFE]/80 border-[#60A5FA] text-[#051E4B]';
              } else if (isValidTurnoverHint) {
                cellStyle = 'bg-sky-100 border-[#0B57D0]/65 text-[#051E4B]';
              } else if (isAdminBlocked) {
                cellStyle = 'bg-amber-50 border-amber-400 text-amber-800';
              } else if (isBooked) {
                cellStyle = 'bg-rose-50 border-rose-400 text-rose-900';
              }

              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => handleDayClick(iso)}
                  aria-label={iso}
                  className={`h-10 sm:h-12 rounded-xl border text-xs sm:text-sm font-bold tabular-nums flex flex-col items-center justify-center transition-all ${cellStyle}`}
                >
                  <span>{dayNum}</span>
                  {isCheckIn && (
                    <span className="text-[9px] font-bold leading-none text-blue-100">
                      {lang === 'ar' ? 'دخول' : 'In'}
                    </span>
                  )}
                  {isCheckOut && (
                    <span className="text-[9px] font-bold leading-none text-blue-100">
                      {lang === 'ar' ? 'خروج' : 'Out'}
                    </span>
                  )}
                  {isValidTurnoverHint && !isCheckOut && (
                    <span className="text-[9px] font-extrabold text-[#0B57D0] leading-none">
                      {lang === 'ar' ? 'خروج' : 'Out'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Semantic Status Legend */}
      <div className="pt-3 border-t border-[#BFDBFE]/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] sm:text-xs font-semibold text-[#051E4B]">
        <div className="inline-flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded border border-[#CBD5E1] bg-white inline-block" />
          <span>{lang === 'ar' ? 'متاح' : 'Available'}</span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded border border-rose-400 bg-rose-50 inline-block" />
          <span>{lang === 'ar' ? 'محجوز بالكامل' : 'Booked'}</span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded border border-amber-400 bg-amber-50 inline-block" />
          <span>{lang === 'ar' ? 'مغلق من الإدارة' : 'Admin Blocked'}</span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded border border-[#3B82F6] bg-[#051E4B] inline-block" />
          <span>{lang === 'ar' ? 'تاريخ الدخول' : 'Check-in'}</span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded border border-[#051E4B] bg-[#0B57D0] inline-block" />
          <span>{lang === 'ar' ? 'تاريخ الخروج' : 'Check-out'}</span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded border border-[#0B57D0]/65 bg-sky-100 inline-block" />
          <span>{lang === 'ar' ? 'خروج متاح (13:00)' : 'Turnover Checkout'}</span>
        </div>
      </div>
    </div>
  );
}
