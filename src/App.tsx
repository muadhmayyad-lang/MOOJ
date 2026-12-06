import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Globe,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ApartmentsSection } from './components/ApartmentsSection';
import { BrandLogo } from './components/BrandLogo';
import { BottomDock } from './components/BottomDock';
import { BookingModal } from './components/BookingModal';
import { BookingPageSection } from './components/BookingPageSection';
import { HeroBuildingShowcase } from './components/HeroBuildingShowcase';
import { LoadingScreen } from './components/LoadingScreen';
import { LocationSection } from './components/LocationSection';
import { WaterScrollbar } from './components/WaterScrollbar';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import {
  COPY,
  getWhatsAppUrl,
  ROOMS,
  type Language,
  type RoomItem,
} from './data/hotelData';

type NavKey = 'home' | 'rooms' | 'location' | 'about' | 'contact' | 'book';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const t = COPY[lang];
  const isRtl = lang === 'ar';

  const [activeNav, setActiveNav] = useState<NavKey>('home');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [homeMenuOpen, setHomeMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const langDropdownRef = useRef<HTMLDivElement>(null);
  const homeDropdownRef = useRef<HTMLDivElement>(null);

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<RoomItem | null>(null);

  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroComplete(true), 2900);
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
      if (homeDropdownRef.current && !homeDropdownRef.current.contains(e.target as Node)) {
        setHomeMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setHomeMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const openBooking = (room: RoomItem | null) => {
    setMobileMenuOpen(false);
    setLangMenuOpen(false);
    setHomeMenuOpen(false);
    setSelectedRoom(room ?? ROOMS[0]);
    setBookingModalOpen(true);
  };

  const handleNavClick = (key: NavKey, targetId?: string) => {
    setActiveNav(key);
    setMobileMenuOpen(false);
    setHomeMenuOpen(false);

    window.requestAnimationFrame(() => {
      if (targetId && targetId !== key && targetId !== 'hero') {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    });
  };

  const formatNum = (val: number) =>
    new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-US').format(val);

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
  const whatsappUrl = getWhatsAppUrl(lang);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B192C]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <LoadingScreen lang={lang} />
      {/* Detached Floating Capsule Navbar (Mobile & Desktop) */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-40 px-2.5 sm:px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto relative pointer-events-auto">
          {/* Main White Capsule Container */}
          <div className="relative rounded-full bg-white/95 backdrop-blur-md border border-[#60A5FA]/45 shadow-[0_10px_28px_-4px_rgba(11,87,208,0.28),0_2px_10px_rgba(5,30,75,0.12)]">
            <div className="relative z-10 px-2.5 sm:px-6 h-[54px] lg:h-[64px] flex items-center justify-between gap-1.5 sm:gap-5">
              {/* Far Right (RTL): Wave Emblem + MOOJ + Thin Vertical Divider on Desktop */}
              <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('home', 'hero');
                  }}
                  className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0] rounded-full"
                >
                  <BrandLogo variant="cobalt" className="h-6 sm:h-8 w-auto" />
                  <span
                    dir="ltr"
                    className="font-display text-base sm:text-xl font-extrabold tracking-[0.04em] text-[#051E4B] whitespace-nowrap shrink-0"
                  >
                    {t.brandName}
                  </span>
                </a>

                <span
                  aria-hidden="true"
                  className="hidden lg:block h-7 w-px bg-slate-200/90 shrink-0"
                />
              </div>

              {/* Desktop Center-Right Navigation Links */}
              <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[15px] font-semibold text-[#051E4B]">
                {/* Home Dropdown Trigger with Active Blue Underline */}
                <div ref={homeDropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setHomeMenuOpen((prev) => !prev)}
                    aria-expanded={homeMenuOpen}
                    className={`relative flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors hover:text-[#0B57D0] ${
                      activeNav === 'home' ? 'text-[#051E4B]' : 'text-[#051E4B]/85'
                    }`}
                  >
                    <span>{t.nav.home}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#051E4B]/75" />
                    {activeNav === 'home' && (
                      <span className="absolute -bottom-0.5 inset-x-0 h-[2.5px] rounded-full bg-[#0B57D0]" />
                    )}
                  </button>

                  {homeMenuOpen && (
                    <div className="absolute top-full start-0 mt-3 w-48 rounded-2xl bg-white border border-slate-200 shadow-xl py-2 z-50 text-sm font-medium text-[#051E4B]">
                      <button
                        type="button"
                        onClick={() => handleNavClick('home', 'hero')}
                        className="w-full text-start px-4 py-2 hover:bg-[#EFF6FF] hover:text-[#0B57D0] transition-colors"
                      >
                        {lang === 'ar' ? 'الواجهة الرئيسية' : 'Hotel Overview'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavClick('rooms', 'rooms')}
                        className="w-full text-start px-4 py-2 hover:bg-[#EFF6FF] hover:text-[#0B57D0] transition-colors"
                      >
                        {t.nav.rooms}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavClick('book', 'book')}
                        className="w-full text-start px-4 py-2 hover:bg-[#EFF6FF] hover:text-[#0B57D0] transition-colors"
                      >
                        {t.bookNow}
                      </button>
                    </div>
                  )}
                </div>

                <a
                  href="#rooms"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('rooms', 'rooms');
                  }}
                  className="relative py-1.5 hover:text-[#0B57D0] transition-colors whitespace-nowrap shrink-0"
                >
                  {t.nav.rooms}
                  {activeNav === 'rooms' && (
                    <span className="absolute -bottom-0.5 inset-x-0 h-[2.5px] rounded-full bg-[#0B57D0]" />
                  )}
                </a>

                <a
                  href="#location"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('location', 'location');
                  }}
                  className="relative py-1.5 hover:text-[#0B57D0] transition-colors whitespace-nowrap shrink-0"
                >
                  {t.nav.location}
                  {activeNav === 'location' && (
                    <span className="absolute -bottom-0.5 inset-x-0 h-[2.5px] rounded-full bg-[#0B57D0]" />
                  )}
                </a>

                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('about', 'about');
                  }}
                  className="relative py-1.5 hover:text-[#0B57D0] transition-colors whitespace-nowrap shrink-0"
                >
                  {t.nav.about}
                  {activeNav === 'about' && (
                    <span className="absolute -bottom-0.5 inset-x-0 h-[2.5px] rounded-full bg-[#0B57D0]" />
                  )}
                </a>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('contact', 'contact');
                  }}
                  className="relative py-1.5 hover:text-[#0B57D0] transition-colors whitespace-nowrap shrink-0"
                >
                  {t.nav.contact}
                  {activeNav === 'contact' && (
                    <span className="absolute -bottom-0.5 inset-x-0 h-[2.5px] rounded-full bg-[#0B57D0]" />
                  )}
                </a>
              </nav>

              {/* Center-Left / Far Left Actions: Divider + Language Pill + Book Now Pill + Mobile Menu Button */}
              <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
                <span
                  aria-hidden="true"
                  className="hidden lg:block h-7 w-px bg-slate-200/90 shrink-0"
                />

                {/* Language Selector Pill */}
                <div ref={langDropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setLangMenuOpen((prev) => !prev)}
                    aria-expanded={langMenuOpen}
                    aria-label={lang === 'ar' ? 'اختيار اللغة' : 'Select language'}
                    className="h-8 sm:h-10 px-2 sm:px-3.5 rounded-full bg-slate-50/90 hover:bg-white border border-[#BFDBFE] text-[#051E4B] text-[11px] sm:text-sm font-medium shadow-sm flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#051E4B] shrink-0" />
                    <span>{t.langLabel}</span>
                    <ChevronDown className="w-3 h-3 text-[#051E4B]/75 shrink-0" />
                  </button>

                  {langMenuOpen && (
                    <div className="absolute top-full end-0 mt-2.5 w-36 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-50 text-xs sm:text-sm font-medium text-[#051E4B]">
                      <button
                        type="button"
                        onClick={() => {
                          setLang('ar');
                          setLangMenuOpen(false);
                        }}
                        className={`w-full text-start px-3.5 py-2 flex items-center justify-between hover:bg-[#EFF6FF] transition-colors ${
                          lang === 'ar' ? 'text-[#0B57D0] font-semibold' : ''
                        }`}
                      >
                        <span>العربية</span>
                        {lang === 'ar' && <Check className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setLang('en');
                          setLangMenuOpen(false);
                        }}
                        className={`w-full text-start px-3.5 py-2 flex items-center justify-between hover:bg-[#EFF6FF] transition-colors ${
                          lang === 'en' ? 'text-[#0B57D0] font-semibold' : ''
                        }`}
                      >
                        <span>English</span>
                        {lang === 'en' && <Check className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  )}
                </div>

                {/* Primary Deep Navy CTA Pill ("احجز الآن" + Calendar Icon) */}
                <button
                  type="button"
                  onClick={() => handleNavClick('book', 'book')}
                  className="h-8 sm:h-10 px-2.5 sm:px-5 rounded-full bg-gradient-to-b from-[#062B6B] to-[#031638] text-white text-[11px] sm:text-sm font-semibold border border-[#3B82F6]/45 shadow-[0_0_16px_rgba(27,110,243,0.45)] hover:from-[#0B3C91] hover:to-[#051E4B] transition-all flex items-center gap-1 sm:gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B57D0]"
                >
                  <span>{t.bookNow}</span>
                  <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white shrink-0" />
                </button>

                {/* Mobile Rounded Hamburger Menu Button (Far Left in RTL) */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-expanded={mobileMenuOpen}
                  aria-label={lang === 'ar' ? 'قائمة التنقل' : 'Toggle navigation menu'}
                  className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 rounded-2xl bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#DBEAFE] flex items-center justify-center text-[#051E4B] transition-colors shrink-0"
                >
                  {mobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
                </button>
              </div>
            </div>

            {/* Bottom Interior Curved Wave Accent inside the Capsule (clipped neatly to rounded-full) */}
            <div
              dir="ltr"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
            >
              {/* Mobile Bottom-Right Corner Layered Wave Splash */}
              <svg
                viewBox="0 0 420 60"
                preserveAspectRatio="none"
                className="block lg:hidden w-full h-full"
              >
                <defs>
                  <linearGradient id="moojMobileWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#EFF6FF" stopOpacity="0" />
                    <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.45" />
                    <stop offset="82%" stopColor="#0B57D0" stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#051E4B" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
                <path
                  d="M210,60 C270,58 320,46 375,49 C400,50 412,44 420,40 L420,60 Z"
                  fill="url(#moojMobileWaveGrad)"
                />
                <path
                  d="M235,60 C295,57 345,51 420,54 L420,60 Z"
                  fill="#051E4B"
                  fillOpacity="0.85"
                />
              </svg>

              {/* Desktop Full-Width Gentle Flowing Wave Accent along the Bottom Edge */}
              <svg
                viewBox="0 0 2880 28"
                preserveAspectRatio="none"
                className="hidden lg:block max-w-none w-[200%] h-[14px] absolute bottom-0 inset-x-0 animate-wave-flow"
              >
                <defs>
                  <linearGradient id="moojDesktopWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0B57D0" />
                    <stop offset="35%" stopColor="#3B82F6" />
                    <stop offset="65%" stopColor="#0842A0" />
                    <stop offset="100%" stopColor="#0B57D0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,18 C360,18 360,9 720,9 C1080,9 1080,18 1440,18 C1800,18 1800,9 2160,9 C2520,9 2520,18 2880,18 L2880,28 L0,28 Z"
                  fill="url(#moojDesktopWaveGrad)"
                  fillOpacity="0.88"
                />
                <path
                  d="M0,18 C360,18 360,9 720,9 C1080,9 1080,18 1440,18 C1800,18 1800,9 2160,9 C2520,9 2520,18 2880,18"
                  fill="none"
                  stroke="#93C5FD"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </div>

          {/* Floating Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-2.5 rounded-3xl bg-white/98 backdrop-blur-md border border-slate-200 shadow-2xl p-4 space-y-2">
              <nav className="flex flex-col divide-y divide-slate-100 text-sm font-semibold text-[#051E4B]">
                <button
                  type="button"
                  onClick={() => handleNavClick('home', 'hero')}
                  className="py-3 text-start flex items-center justify-between hover:text-[#0B57D0] transition-colors"
                >
                  <span>{t.nav.home}</span>
                  {activeNav === 'home' && (
                    <span className="h-2 w-2 rounded-full bg-[#0B57D0]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('rooms', 'rooms')}
                  className="py-3 text-start flex items-center justify-between hover:text-[#0B57D0] transition-colors"
                >
                  <span>{t.nav.rooms}</span>
                  {activeNav === 'rooms' && (
                    <span className="h-2 w-2 rounded-full bg-[#0B57D0]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('location', 'location')}
                  className="py-3 text-start flex items-center justify-between hover:text-[#0B57D0] transition-colors"
                >
                  <span>{t.nav.location}</span>
                  {activeNav === 'location' && (
                    <span className="h-2 w-2 rounded-full bg-[#0B57D0]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('about', 'about')}
                  className="py-3 text-start flex items-center justify-between hover:text-[#0B57D0] transition-colors"
                >
                  <span>{t.nav.about}</span>
                  {activeNav === 'about' && (
                    <span className="h-2 w-2 rounded-full bg-[#0B57D0]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('contact', 'contact')}
                  className="py-3 text-start flex items-center justify-between hover:text-[#0B57D0] transition-colors"
                >
                  <span>{t.nav.contact}</span>
                  {activeNav === 'contact' && (
                    <span className="h-2 w-2 rounded-full bg-[#0B57D0]" />
                  )}
                </button>
              </nav>

              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-full bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{t.whatsappCta}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1">
        {/* SCREEN 1: HOME */}
        {activeNav === 'home' && (
          <div className="animate-page-enter">
            {/* Hero Split Section (Logo Royal Blue & Crisp White Theme) */}
            <section id="hero" className="bg-[#051E4B] text-white pt-20 sm:pt-24 overflow-x-clip">
              <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-5 pb-8 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  {/* Primary Right Spot (RTL): MOOJ Building Sliding From the Left Into the Removed Headline Space */}
                  <div className="lg:col-span-7">
                    <HeroBuildingShowcase lang={lang} immediate={introComplete} />
                  </div>

                  {/* Complementary Brand Details & Primary Actions */}
                  <div className="lg:col-span-5 flex flex-col justify-center py-2 space-y-6">
                    <h1 className="sr-only">{t.heroKicker}</h1>
                    <div className="space-y-4 sm:space-y-5">
                      <div className="flex items-center gap-3">
                        <BrandLogo variant="white" className="h-9 w-auto" />
                        <span className="text-xs sm:text-sm font-semibold text-blue-200">
                          {t.heroKicker}
                        </span>
                      </div>

                      <p className="text-base sm:text-lg lg:text-xl text-blue-50/95 leading-relaxed max-w-xl font-medium">
                        {t.heroSubtitle}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => handleNavClick('rooms', 'rooms')}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#051E4B] text-sm font-bold hover:bg-blue-50 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{t.heroPrimaryCta}</span>
                        <DirectionalArrow className="w-4 h-4" />
                      </button>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] transition-colors whitespace-nowrap shrink-0"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>{t.heroSecondaryCta}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Concise Home Quick-Jump Overview Cards (Direct Links Into Each Dedicated Screen) */}
            <section className="bg-white py-8 sm:py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6 sm:space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
                  <div className="space-y-1.5">
                    <p className="text-xs sm:text-sm font-semibold text-[#0B57D0]">
                      {lang === 'ar' ? 'استكشف أقسام موج' : 'Explore MOOJ'}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#051E4B]">
                      {lang === 'ar'
                        ? 'كل تفاصيل إقامتك في الدمام في متناول يدك'
                        : 'Everything for Your Stay in Dammam'}
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      key: 'rooms' as NavKey,
                      num: '01',
                      title: t.nav.rooms,
                      desc:
                        lang === 'ar'
                          ? 'شقق فندقية مرقّمة من 1 إلى 10 بتجهيز متكامل في الدمام.'
                          : '10 numbered serviced hotel apartments in Dammam.',
                    },
                    {
                      key: 'location' as NavKey,
                      num: '02',
                      title: t.nav.location,
                      desc:
                        lang === 'ar'
                          ? 'خريطة موج التفاعلية والاتجاهات في الدمام.'
                          : 'Interactive Google Map and directions in Dammam.',
                    },
                    {
                      key: 'about' as NavKey,
                      num: '03',
                      title: t.nav.about,
                      desc:
                        lang === 'ar'
                          ? 'مميزات الإقامة في شقق موج الفندقية ومعايير الضيافة.'
                          : 'Benefits of staying at MOOJ Hotel Apartments in Dammam.',
                    },
                    {
                      key: 'contact' as NavKey,
                      num: '04',
                      title: t.nav.contact,
                      desc:
                        lang === 'ar'
                          ? 'فريق خدمة العملاء 24/7 وقنوات التواصل المباشر.'
                          : '24/7 customer care team and direct channels.',
                    },
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleNavClick(item.key, item.key)}
                      className="group text-start rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-[#EFF6FF] hover:border-[#0B57D0]/45 p-5 sm:p-6 flex flex-col justify-between space-y-4 transition-all"
                    >
                      <div className="space-y-2">
                        <span className="font-mono text-xs font-semibold text-[#0B57D0] tabular-nums">
                          {item.num}.
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#051E4B] group-hover:text-[#0B57D0] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B57D0]">
                        <span>{lang === 'ar' ? 'فتح القسم' : 'Open Section'}</span>
                        <DirectionalArrow className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* SCREEN 2: APARTMENTS (الشقق) */}
        {activeNav === 'rooms' && (
          <ApartmentsSection
            lang={lang}
            rooms={ROOMS}
            availabilityFiltered={false}
            onResetAvailability={() => {}}
            onSelectRoom={(room) => openBooking(room)}
            formatNum={formatNum}
          />
        )}

        {/* SCREEN 4: LOCATION (موقعنا) */}
        {activeNav === 'location' && (
          <LocationSection
            lang={lang}
            quotaExceeded={mapsQuotaExceeded}
            onBookNow={() => handleNavClick('book', 'book')}
          />
        )}

        {/* SCREEN 5: ABOUT US (عنا) */}
        {activeNav === 'about' && <AboutSection lang={lang} />}

        {/* SCREEN 6: CONTACT & CUSTOMER CARE (تواصل معنا) */}
        {activeNav === 'contact' && (
          <div id="contact" className="animate-page-enter">
            <section className="bg-[#051E4B] text-white pt-24 sm:pt-28 pb-7 sm:pb-9">
              <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-2.5 max-w-3xl">
                <p className="text-xs sm:text-sm font-semibold text-blue-200">
                  {lang === 'ar' ? 'تواصل معنا · الدمام' : 'Contact Us · Dammam'}
                </p>
                <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-white headline-balance">
                  {t.contactSection.title}
                </h1>
                <p className="text-blue-50/90 text-sm sm:text-base leading-relaxed">
                  {t.contactSection.subtitle}
                </p>
              </div>
            </section>

            <section className="bg-white py-8 sm:py-10 lg:py-14">
              <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6 sm:space-y-8">
                {/* 3 Clean Direct Contact Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  <a
                    href={`tel:${t.contactSection.phoneValue.replace(/\s+/g, '')}`}
                    className="group rounded-2xl border border-slate-200 bg-slate-50/75 hover:bg-[#EFF6FF] hover:border-[#0B57D0]/45 p-5 sm:p-6 flex items-start gap-4 transition-all"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#051E4B] text-white flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs font-semibold text-[#0B57D0]">
                        {t.contactSection.phoneLabel}
                      </div>
                      <div
                        className="font-display text-base sm:text-lg font-bold text-[#051E4B] tabular-nums group-hover:text-[#0B57D0] transition-colors"
                        dir="ltr"
                      >
                        {t.contactSection.phoneValue}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${t.contactSection.emailValue}`}
                    className="group rounded-2xl border border-slate-200 bg-slate-50/75 hover:bg-[#EFF6FF] hover:border-[#0B57D0]/45 p-5 sm:p-6 flex items-start gap-4 transition-all"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#051E4B] text-white flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs font-semibold text-[#0B57D0]">
                        {t.contactSection.emailLabel}
                      </div>
                      <div className="font-display text-sm sm:text-base font-bold text-[#051E4B] break-all group-hover:text-[#0B57D0] transition-colors">
                        {t.contactSection.emailValue}
                      </div>
                    </div>
                  </a>

                  <div className="sm:col-span-2 lg:col-span-1 rounded-2xl border border-slate-200 bg-slate-50/75 p-5 sm:p-6 flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#051E4B] text-white flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs font-semibold text-[#0B57D0]">
                        {t.contactSection.hoursLabel}
                      </div>
                      <div className="font-display text-sm sm:text-base font-bold text-[#051E4B]">
                        {t.contactSection.hoursValue}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Featured Customer Care & WhatsApp Action Banner */}
                <div className="rounded-2xl bg-[#051E4B] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-[#1E3A8A] shadow-[0_20px_50px_-14px_rgba(5,30,75,0.22)]">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                      <BrandLogo variant="white" className="h-7 w-auto" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                        {t.contactSection.cardTitle}
                      </h2>
                      <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                        {t.contactSection.cardSubtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] transition-colors whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-5 h-5 shrink-0" />
                      <span>{t.contactSection.whatsappBoxLabel}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleNavClick('book', 'book')}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#051E4B] text-sm font-bold hover:bg-blue-50 transition-colors whitespace-nowrap"
                    >
                      <Calendar className="w-4 h-4 shrink-0" />
                      <span>{t.contactSection.bookCta}</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* SCREEN 7: BOOK NOW (احجز الآن) */}
        {activeNav === 'book' && (
          <BookingPageSection
            lang={lang}
            formatNum={formatNum}
            onExitToHome={() => handleNavClick('home', 'hero')}
          />
        )}
      </main>

      {/* Quiet Marine Footer */}
      <footer className="bg-[#051E4B] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <BrandLogo variant="white" className="h-8 w-auto" />
              <span dir="ltr" className="font-display text-xl font-extrabold tracking-[0.06em]">
                {t.brandName}
              </span>
            </div>
            <p className="text-sm text-blue-200">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-sm text-blue-100">
            <a
              href="#rooms"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('rooms', 'rooms');
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              {t.nav.rooms}
            </a>
            <a
              href="#location"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('location', 'location');
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              {t.nav.location}
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('about', 'about');
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              {t.nav.about}
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact', 'contact');
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              {t.nav.contact}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{t.whatsappShort}</span>
            </a>
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
              className="px-3 py-1.5 rounded-md border border-white/25 text-xs font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              {t.footer.switchLang}
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 pb-20 sm:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 text-xs text-blue-200/80">
            {t.footer.rights}
          </div>
        </div>
      </footer>

      {/* Desktop Floating Quick-Access WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsappCta}
        className="hidden xl:inline-flex fixed bottom-6 end-5 z-40 h-11 px-4 rounded-full bg-[#16A34A] text-white shadow-lg items-center justify-center gap-2 hover:bg-[#15803D] transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16A34A]"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span className="text-sm font-semibold whitespace-nowrap">{t.whatsappCta}</span>
      </a>

      <BottomDock
        lang={lang}
        activeNav={activeNav}
        onBookNow={() => handleNavClick('book', 'book')}
        onNavigate={(navKey, targetId) => handleNavClick(navKey, targetId)}
      />

      <WaterScrollbar hidden={bookingModalOpen} />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        selectedRoom={selectedRoom}
        lang={lang}
      />
    </div>
  );
}
