import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Loader2,
  Minus,
  Plus,
} from 'lucide-react';
import { COPY, ROOMS, type Language, type RoomItem } from '../data/hotelData';
import { AlRajhiLogo } from './AlRajhiLogo';
import {
  AvailabilityCalendar,
  addDaysToIso,
  diffNightsIso,
  type ApartmentReservationRange,
} from './AvailabilityCalendar';

interface BookingPageSectionProps {
  lang: Language;
  formatNum: (val: number) => string;
  onExitToHome: () => void;
}

function buildInitialBookings(): Record<number, ApartmentReservationRange[]> {
  const now = new Date();
  const baseIso = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
    .toISOString()
    .split('T')[0];

  const bookings: Record<number, ApartmentReservationRange[]> = {};
  ROOMS.forEach((apt) => {
    const offsetA = (apt.apartmentNumber % 4) + 3;
    const offsetB = (apt.apartmentNumber % 3) + 12;
    bookings[apt.apartmentNumber] = [
      {
        checkIn: addDaysToIso(baseIso, offsetA),
        checkOut: addDaysToIso(baseIso, offsetA + 2),
      },
      {
        checkIn: addDaysToIso(baseIso, offsetB),
        checkOut: addDaysToIso(baseIso, offsetB + 3),
      },
    ];
  });
  return bookings;
}

function buildInitialAdminBlockedDates(): string[] {
  const now = new Date();
  const baseIso = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
    .toISOString()
    .split('T')[0];
  return [addDaysToIso(baseIso, 9), addDaysToIso(baseIso, 21)];
}

export function BookingPageSection({
  lang,
  formatNum,
  onExitToHome,
}: BookingPageSectionProps) {
  const t = COPY[lang].bookSection;
  const isRtl = lang === 'ar';
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [apartmentCount, setApartmentCount] = useState<number>(1);
  const [selectedApartmentNums, setSelectedApartmentNums] = useState<number[]>([1]);

  const [bookingsByApartment, setBookingsByApartment] = useState<
    Record<number, ApartmentReservationRange[]>
  >(() => buildInitialBookings());
  const [adminBlockedDates] = useState<string[]>(() => buildInitialAdminBlockedDates());

  const [selectedCheckIn, setSelectedCheckIn] = useState<string | null>(null);
  const [selectedCheckOut, setSelectedCheckOut] = useState<string | null>(null);
  const [conflictApartments, setConflictApartments] = useState<number[]>([]);

  const [isPaying, setIsPaying] = useState<boolean>(false);
  const [bookingConfirmedRef, setBookingConfirmedRef] = useState<string | null>(null);
  const [createdBookingToast, setCreatedBookingToast] = useState<string | null>(null);
  const payTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (payTimerRef.current !== null) {
        window.clearTimeout(payTimerRef.current);
      }
    };
  }, []);

  const handleApartmentCountChange = (nextCount: number) => {
    const clamped = Math.max(1, Math.min(ROOMS.length, nextCount));
    setApartmentCount(clamped);
    setSelectedApartmentNums((prev) => {
      const next = prev.slice(0, clamped);
      const used = new Set(next);
      while (next.length < clamped) {
        const availableNum =
          ROOMS.find((r) => !used.has(r.apartmentNumber))?.apartmentNumber ?? next.length + 1;
        next.push(availableNum);
        used.add(availableNum);
      }
      return next;
    });
  };

  const handleSlotApartmentChange = (slotIdx: number, aptNumber: number) => {
    setSelectedApartmentNums((prev) => {
      const next = [...prev];
      next[slotIdx] = aptNumber;
      return next;
    });
  };

  const selectedApartments: RoomItem[] = useMemo(() => {
    return selectedApartmentNums
      .map((num) => ROOMS.find((r) => r.apartmentNumber === num))
      .filter((r): r is RoomItem => Boolean(r));
  }, [selectedApartmentNums]);

  const nightsCount = useMemo(() => {
    if (!selectedCheckIn || !selectedCheckOut) return 0;
    return diffNightsIso(selectedCheckIn, selectedCheckOut);
  }, [selectedCheckIn, selectedCheckOut]);

  const nightlySum = useMemo(() => {
    return selectedApartments.reduce((sum, apt) => sum + apt.pricePerNight, 0);
  }, [selectedApartments]);

  const grandTotal = nightlySum * nightsCount;

  const canProceedStep2 =
    Boolean(selectedCheckIn && selectedCheckOut) &&
    nightsCount > 0 &&
    conflictApartments.length === 0;

  const handlePayNow = () => {
    if (isPaying || bookingConfirmedRef || !selectedCheckIn || !selectedCheckOut) return;
    setIsPaying(true);

    payTimerRef.current = window.setTimeout(() => {
      const code = `MJ-${Math.floor(100000 + Math.random() * 899999)}`;
      setBookingsByApartment((prev) => {
        const next = { ...prev };
        selectedApartments.forEach((apt) => {
          const existing = next[apt.apartmentNumber] ?? [];
          next[apt.apartmentNumber] = [
            ...existing,
            { checkIn: selectedCheckIn, checkOut: selectedCheckOut },
          ];
        });
        return next;
      });
      setCreatedBookingToast(
        `${selectedApartments.map((a) => a.name[lang]).join(' · ')} (${selectedCheckIn} → ${selectedCheckOut})`
      );
      setIsPaying(false);
      setBookingConfirmedRef(code);
    }, 2000);
  };

  const handleResetNewBooking = () => {
    setBookingConfirmedRef(null);
    setSelectedCheckIn(null);
    setSelectedCheckOut(null);
    setConflictApartments([]);
    setStep(1);
  };

  return (
    <div id="book" className="animate-page-enter">
      {/* Persistent Royal-Navy Header Card (Always Visible Across All Steps) */}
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

      {/* Main White Multi-Step Booking Area */}
      <section className="bg-white py-6 sm:py-8 lg:py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-6">
          {/* Clean 3-Step Progress Indicator */}
          <ol className="grid grid-cols-3 gap-2 sm:gap-4">
            {t.steps.map((label, idx) => {
              const stepNum = (idx + 1) as 1 | 2 | 3;
              const isActive = step === stepNum && !bookingConfirmedRef;
              const isCompleted = step > stepNum || Boolean(bookingConfirmedRef);

              return (
                <li
                  key={label}
                  className={`rounded-xl border px-3 py-2.5 sm:px-4 sm:py-3 flex items-center gap-2 transition-colors ${
                    isActive
                      ? 'bg-[#051E4B] border-[#051E4B] text-white shadow-sm'
                      : isCompleted
                        ? 'bg-[#EFF6FF] border-[#0B57D0]/40 text-[#051E4B]'
                        : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums ${
                      isActive
                        ? 'bg-[#0B57D0] text-white'
                        : isCompleted
                          ? 'bg-[#0B57D0] text-white'
                          : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : stepNum}
                  </span>
                  <span className="text-[11px] sm:text-sm font-bold leading-snug truncate">
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>

          {/* STEP 1: Check-in / Check-out Times + Apartment Count + Apartment Number Slots */}
          {step === 1 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 lg:p-7 space-y-6 shadow-sm">
              {/* Check-in & Check-out Times */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/75 p-4 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#051E4B] text-white flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-[#0B57D0]">{t.checkInLabel}</div>
                    <div className="font-display text-sm sm:text-base font-extrabold text-[#051E4B] tabular-nums">
                      {t.checkInValue}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/75 p-4 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0B57D0] text-white flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-[#0B57D0]">{t.checkOutLabel}</div>
                    <div className="font-display text-sm sm:text-base font-extrabold text-[#051E4B] tabular-nums">
                      {t.checkOutValue}
                    </div>
                  </div>
                </div>
              </div>

              {/* Number of Apartments Requested */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#051E4B] text-white flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display text-sm sm:text-base font-extrabold text-[#051E4B]">
                      {t.apartmentCountLabel}
                    </div>
                    <div className="text-xs font-medium text-slate-600">
                      {lang === 'ar'
                        ? 'من شقة واحدة حتى 10 شقق'
                        : 'Choose from 1 up to 10 apartments'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => handleApartmentCountChange(apartmentCount - 1)}
                    disabled={apartmentCount <= 1}
                    aria-label={lang === 'ar' ? 'تقليل عدد الشقق' : 'Decrease apartment count'}
                    className="w-10 h-10 rounded-xl border border-slate-300 bg-white text-[#051E4B] hover:bg-[#EFF6FF] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="min-w-[3rem] text-center font-display text-xl font-extrabold text-[#051E4B] tabular-nums">
                    {apartmentCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleApartmentCountChange(apartmentCount + 1)}
                    disabled={apartmentCount >= ROOMS.length}
                    aria-label={lang === 'ar' ? 'زيادة عدد الشقق' : 'Increase apartment count'}
                    className="w-10 h-10 rounded-xl border border-slate-300 bg-white text-[#051E4B] hover:bg-[#EFF6FF] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Dynamic Apartment Number Pickers (Count Matches Requested Apartments) */}
              <div className="space-y-3">
                <h2 className="font-display text-sm sm:text-base font-extrabold text-[#051E4B]">
                  {t.apartmentSlotsTitle} ({apartmentCount})
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {selectedApartmentNums.map((chosenNum, slotIdx) => {
                    const otherChosen = new Set(
                      selectedApartmentNums.filter((_, idx) => idx !== slotIdx)
                    );
                    return (
                      <div
                        key={slotIdx}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2"
                      >
                        <label
                          htmlFor={`apt-slot-${slotIdx}`}
                          className="block text-xs font-bold text-[#0B57D0]"
                        >
                          {lang === 'ar' ? `خيار الشقة ${slotIdx + 1}` : `Apartment Slot ${slotIdx + 1}`}
                        </label>
                        <select
                          id={`apt-slot-${slotIdx}`}
                          value={chosenNum}
                          onChange={(e) =>
                            handleSlotApartmentChange(slotIdx, Number(e.target.value))
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm font-bold text-[#051E4B] focus:outline-none focus:border-[#0B57D0]"
                        >
                          {ROOMS.map((room) => {
                            const disabled = otherChosen.has(room.apartmentNumber);
                            return (
                              <option
                                key={room.id}
                                value={room.apartmentNumber}
                                disabled={disabled}
                              >
                                {room.name[lang]} — {formatNum(room.pricePerNight)}{' '}
                                {lang === 'ar' ? 'ر.س / ليلة' : 'SAR / night'}
                                {disabled ? (lang === 'ar' ? ' (مختارة)' : ' (Selected)') : ''}
                              </option>
                            );
                          })}
                        </select>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 1 Back / Confirm Bar */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onExitToHome}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-[#051E4B] text-sm font-bold hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  <BackArrow className="w-4 h-4 shrink-0" />
                  <span>{t.backBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-b from-[#0B57D0] to-[#051E4B] text-white text-sm font-bold hover:from-[#1264E8] hover:to-[#082A6B] transition-all shadow-sm whitespace-nowrap"
                >
                  <span>{t.confirmBtn}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Availability Calendar & Date Selection */}
          {step === 2 && (
            <div className="space-y-5">
              {/* Chosen Apartments Summary Strip */}
              <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <div className="font-bold text-[#051E4B]">
                  {lang === 'ar' ? 'الشقق المختارة: ' : 'Selected Apartments: '}
                  <span className="text-[#0B57D0]">
                    {selectedApartments.map((a) => a.name[lang]).join(' · ')}
                  </span>
                </div>
                {selectedCheckIn && selectedCheckOut && (
                  <div className="font-bold text-[#051E4B] tabular-nums">
                    {selectedCheckIn} → {selectedCheckOut} ({nightsCount}{' '}
                    {lang === 'ar' ? 'ليالٍ' : 'nights'})
                  </div>
                )}
              </div>

              <AvailabilityCalendar
                lang={lang}
                selectedApartments={selectedApartments}
                bookingsByApartment={bookingsByApartment}
                adminBlockedDates={adminBlockedDates}
                selectedCheckIn={selectedCheckIn}
                selectedCheckOut={selectedCheckOut}
                onChangeDates={(inIso, outIso) => {
                  setSelectedCheckIn(inIso);
                  setSelectedCheckOut(outIso);
                }}
                onConflictChange={setConflictApartments}
                createdBookingToast={createdBookingToast}
                onDismissCreatedToast={() => setCreatedBookingToast(null)}
              />

              {/* Step 2 Back / Confirm Bar */}
              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-[#051E4B] text-sm font-bold hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  <BackArrow className="w-4 h-4 shrink-0" />
                  <span>{t.backBtn}</span>
                </button>

                <button
                  type="button"
                  disabled={!canProceedStep2}
                  onClick={() => setStep(3)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-b from-[#0B57D0] to-[#051E4B] text-white text-sm font-bold hover:from-[#1264E8] hover:to-[#082A6B] disabled:opacity-45 disabled:cursor-not-allowed transition-all shadow-sm whitespace-nowrap"
                >
                  <span>{t.confirmBtn}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Total + Centered Al Rajhi Pay Now + 2s Confirmation Notice */}
          {step === 3 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-6 shadow-sm">
              {bookingConfirmedRef ? (
                /* Confirmed Success Notification After 2 Seconds */
                <div
                  role="status"
                  className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-6 sm:p-8 text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-950">
                      {t.successTitle}
                    </h2>
                    <p className="text-sm sm:text-base font-medium text-emerald-900">
                      {t.successSubtitle}
                    </p>
                  </div>

                  <div className="inline-block px-4 py-2 rounded-xl bg-white border border-emerald-200 font-mono text-sm sm:text-base font-extrabold text-[#051E4B] tabular-nums">
                    {bookingConfirmedRef}
                  </div>

                  <div className="max-w-md mx-auto rounded-xl bg-white/90 border border-emerald-200 p-4 text-xs sm:text-sm text-[#051E4B] space-y-1.5 font-semibold">
                    <div>{selectedApartments.map((a) => a.name[lang]).join(' · ')}</div>
                    <div className="tabular-nums text-[#0B57D0]">
                      {selectedCheckIn} → {selectedCheckOut} ({nightsCount}{' '}
                      {lang === 'ar' ? 'ليالٍ' : 'nights'})
                    </div>
                    <div className="tabular-nums font-extrabold">
                      {formatNum(grandTotal)} {lang === 'ar' ? 'ر.س' : 'SAR'}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetNewBooking}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#051E4B] text-white text-sm font-bold hover:bg-[#0B57D0] transition-colors"
                    >
                      <CalendarCheck className="w-4 h-4 shrink-0" />
                      <span>{t.newBookingBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={onExitToHome}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-300 bg-white text-[#051E4B] text-sm font-bold hover:bg-slate-50 transition-colors"
                    >
                      <span>{t.goHomeBtn}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Concise Summary Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/75 p-4 text-xs sm:text-sm">
                    <div className="space-y-0.5">
                      <div className="font-bold text-[#0B57D0]">
                        {lang === 'ar' ? 'الشقق المختارة' : 'Apartments'}
                      </div>
                      <div className="font-extrabold text-[#051E4B]">
                        {selectedApartments.map((a) => a.name[lang]).join(' · ')}
                      </div>
                    </div>
                    <div className="space-y-0.5">
                      <div className="font-bold text-[#0B57D0]">
                        {lang === 'ar' ? 'التواريخ والليالي' : 'Dates & Nights'}
                      </div>
                      <div className="font-extrabold text-[#051E4B] tabular-nums">
                        {selectedCheckIn} → {selectedCheckOut} ({nightsCount}{' '}
                        {lang === 'ar' ? 'ليالٍ' : 'nights'})
                      </div>
                    </div>
                    <div className="space-y-0.5">
                      <div className="font-bold text-[#0B57D0]">
                        {lang === 'ar' ? 'الدخول والخروج' : 'Check-in / Out'}
                      </div>
                      <div className="font-extrabold text-[#051E4B] tabular-nums">
                        {t.checkInValue} · {t.checkOutValue}
                      </div>
                    </div>
                  </div>

                  {/* Total Right Above Centered Al Rajhi Pay Button */}
                  <div className="py-4 sm:py-6 flex flex-col items-center justify-center text-center space-y-3.5">
                    <div className="space-y-1">
                      <div className="text-xs sm:text-sm font-bold text-[#0B57D0]">
                        {t.totalLabel} ({selectedApartments.length}{' '}
                        {lang === 'ar' ? 'شقق' : 'apts'} × {nightsCount}{' '}
                        {lang === 'ar' ? 'ليالٍ' : 'nights'})
                      </div>
                      <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#051E4B] tabular-nums">
                        {formatNum(grandTotal)}{' '}
                        <span className="text-base sm:text-lg font-bold text-[#0B57D0]">
                          {lang === 'ar' ? 'ر.س' : 'SAR'}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isPaying}
                      onClick={handlePayNow}
                      className="inline-flex items-center justify-center gap-3.5 px-7 sm:px-9 py-3.5 rounded-2xl bg-gradient-to-b from-[#005BB5] via-[#004C97] to-[#051E4B] text-white font-display text-base sm:text-lg font-extrabold border border-[#60A5FA]/50 shadow-[0_12px_28px_-6px_rgba(0,76,151,0.5)] hover:from-[#0B66C2] hover:to-[#082A6B] active:scale-[0.99] disabled:opacity-80 transition-all whitespace-nowrap"
                    >
                      {isPaying ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                          <span>{t.payingText}</span>
                        </>
                      ) : (
                        <>
                          <AlRajhiLogo />
                          <span className="h-6 w-px bg-white/30 shrink-0" />
                          <span>{t.payNowBtn}</span>
                        </>
                      )}
                    </button>

                    <p className="text-xs sm:text-sm font-bold text-[#051E4B]/80">
                      {t.viaAlRajhi}
                    </p>
                  </div>

                  {/* Step 3 Back Button */}
                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={isPaying}
                      onClick={() => setStep(2)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-[#051E4B] text-sm font-bold hover:bg-slate-50 disabled:opacity-45 transition-colors whitespace-nowrap"
                    >
                      <BackArrow className="w-4 h-4 shrink-0" />
                      <span>{t.backBtn}</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
