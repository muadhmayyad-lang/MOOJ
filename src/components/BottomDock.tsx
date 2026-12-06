import { type Language } from '../data/hotelData';

export type DockTarget = 'location' | 'contact' | 'rooms' | 'about';

interface BottomDockProps {
  lang: Language;
  activeNav: string;
  onBookNow: () => void;
  onNavigate: (navKey: 'rooms' | 'location' | 'about' | 'contact', targetId: DockTarget) => void;
}

function PinIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

function ChatBubbleDotsIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 3C6.48 3 2 6.82 2 11.5c0 2.38 1.17 4.53 3.06 6.07-.18 1.14-.67 2.33-1.35 3.19-.21.27-.02.67.32.64 1.62-.15 3.24-.75 4.44-1.48 1.1.38 2.29.58 3.53.58 5.52 0 10-3.82 10-8.5S17.52 3 12 3zM8 12.6a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm4 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm4 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" />
    </svg>
  );
}

function ApartmentsIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M7 3a1 1 0 0 0-1 1v3H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1h-3V4a1 1 0 0 0-1-1H7zm1 2h7v14h-2v-3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3H8V5zm2 2v2h2V7h-2zm4 0v2h2V7h-2zm-4 4v2h2v-2h-2zm4 0v2h2v-2h-2zm4 0v2h1.5v-2H18zm0 4v2h1.5v-2H18zM4.5 11H6v2H4.5v-2zm0 4H6v2H4.5v-2z" />
    </svg>
  );
}

function GroupUsersIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-6.5 1a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5zm13 0a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5zM12 12.75c-2.67 0-5.25 1.35-5.25 3.75v1.75c0 .41.34.75.75.75h9a.75.75 0 0 0 .75-.75V16.5c0-2.4-2.58-3.75-5.25-3.75zm-6.75.75c-1.85 0-3.75.95-3.75 2.75V18c0 .41.34.75.75.75h3.15a4.6 4.6 0 0 1-.15-1.25v-1c0-1.1.44-2.06 1.15-2.82a4.8 4.8 0 0 0-1.15-.18zm13.5 0c-.4 0-.79.06-1.15.18.71.76 1.15 1.72 1.15 2.82v1c0 .44-.05.86-.15 1.25h3.15a.75.75 0 0 0 .75-.75v-1.75c0-1.8-1.9-2.75-3.75-2.75z" />
    </svg>
  );
}

export function BottomDock({ lang, activeNav, onBookNow, onNavigate }: BottomDockProps) {
  const labels =
    lang === 'ar'
      ? {
          book: 'احجز الآن',
          location: 'موقعنا',
          contact: 'تواصل معنا',
          apartments: 'الشقق',
          about: 'عنا',
        }
      : {
          book: 'Book Now',
          location: 'Location',
          contact: 'Contact',
          apartments: 'Apartments',
          about: 'About',
        };

  return (
    <div className="fixed bottom-5 sm:bottom-8 inset-x-0 z-40 px-2 sm:px-6 pointer-events-none">
      {/* White Floating Capsule Matching the Top Navbar */}
      <nav
        aria-label={lang === 'ar' ? 'شريط التنقل السفلي السريع' : 'Quick bottom navigation'}
        className="max-w-[540px] sm:max-w-2xl lg:max-w-3xl mx-auto pointer-events-auto relative rounded-full overflow-hidden bg-white/95 backdrop-blur-md border border-[#60A5FA]/45 shadow-[0_10px_28px_-4px_rgba(11,87,208,0.28),0_2px_10px_rgba(5,30,75,0.12)]"
      >
        {/* Dock Content Row */}
        <div className="relative z-10 flex items-center justify-between p-1 sm:p-1.5 lg:p-2 gap-0.5 sm:gap-1.5">
          {/* 1. Prominent Rich Navy Glass Capsule Button ("احجز الآن" without icon) */}
          <button
            type="button"
            onClick={onBookNow}
            className="relative overflow-hidden shrink-0 rounded-full px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-3.5 bg-gradient-to-b from-[#256ED8] via-[#0B439E] to-[#041D52] text-white font-display text-[11px] sm:text-sm lg:text-base font-bold border border-[#BAE6FD]/85 ring-1 ring-white/55 shadow-[0_6px_16px_rgba(4,28,74,0.38),inset_0_1.5px_3px_rgba(255,255,255,0.65),inset_0_-3px_6px_rgba(2,16,46,0.72)] hover:from-[#2D7AE8] hover:via-[#0E4FB5] hover:to-[#052463] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0]"
          >
            {/* Glossy Convex Upper Reflection Arc */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0.5 inset-x-2 h-[44%] rounded-full bg-gradient-to-b from-white/55 via-[#BAE6FD]/25 to-transparent"
            />
            <span className="relative z-10">{labels.book}</span>
          </button>

          {/* Divider 1 */}
          <span aria-hidden="true" className="w-px h-6 sm:h-7 bg-[#2563EB]/30 shrink-0" />

          {/* 2. موقعنا (Location Pin) */}
          <button
            type="button"
            onClick={() => onNavigate('location', 'location')}
            className={`flex-1 min-w-0 py-1 sm:py-1.5 px-1 rounded-full flex flex-col items-center justify-center gap-0.5 sm:gap-1 text-[#072257] transition-colors hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0] ${
              activeNav === 'location' ? 'bg-[#EFF6FF]/90' : ''
            }`}
          >
            <PinIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-[22px] lg:h-[22px] shrink-0" />
            <span className="text-[10px] sm:text-xs lg:text-[13px] font-bold leading-tight whitespace-nowrap">
              {labels.location}
            </span>
          </button>

          {/* Divider 2 */}
          <span aria-hidden="true" className="w-px h-6 sm:h-7 bg-[#2563EB]/30 shrink-0" />

          {/* 3. تواصل معنا (Speech Bubble with 3 Dots) */}
          <button
            type="button"
            onClick={() => onNavigate('contact', 'contact')}
            className={`flex-1 min-w-0 py-1 sm:py-1.5 px-1 rounded-full flex flex-col items-center justify-center gap-0.5 sm:gap-1 text-[#072257] transition-colors hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0] ${
              activeNav === 'contact' ? 'bg-[#EFF6FF]/90' : ''
            }`}
          >
            <ChatBubbleDotsIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-[22px] lg:h-[22px] shrink-0" />
            <span className="text-[10px] sm:text-xs lg:text-[13px] font-bold leading-tight whitespace-nowrap">
              {labels.contact}
            </span>
          </button>

          {/* Divider 3 */}
          <span aria-hidden="true" className="w-px h-6 sm:h-7 bg-[#2563EB]/30 shrink-0" />

          {/* 4. الشقق (Multi-story Apartment Building) */}
          <button
            type="button"
            onClick={() => onNavigate('rooms', 'rooms')}
            className={`flex-1 min-w-0 py-1 sm:py-1.5 px-1 rounded-full flex flex-col items-center justify-center gap-0.5 sm:gap-1 text-[#072257] transition-colors hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0] ${
              activeNav === 'rooms' ? 'bg-[#EFF6FF]/90' : ''
            }`}
          >
            <ApartmentsIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-[22px] lg:h-[22px] shrink-0" />
            <span className="text-[10px] sm:text-xs lg:text-[13px] font-bold leading-tight whitespace-nowrap">
              {labels.apartments}
            </span>
          </button>

          {/* Divider 4 */}
          <span aria-hidden="true" className="w-px h-6 sm:h-7 bg-[#2563EB]/30 shrink-0" />

          {/* 5. عنا (Three-Person Group) */}
          <button
            type="button"
            onClick={() => onNavigate('about', 'about')}
            className={`flex-1 min-w-0 py-1 sm:py-1.5 px-1 rounded-full flex flex-col items-center justify-center gap-0.5 sm:gap-1 text-[#072257] transition-colors hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0] ${
              activeNav === 'about' ? 'bg-[#EFF6FF]/90' : ''
            }`}
          >
            <GroupUsersIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-[22px] lg:h-[22px] shrink-0" />
            <span className="text-[10px] sm:text-xs lg:text-[13px] font-bold leading-tight whitespace-nowrap">
              {labels.about}
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
