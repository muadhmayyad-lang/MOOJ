export function AlRajhiLogo({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl bg-[#241CF8] border border-white/25 h-9 sm:h-10 w-[86px] sm:w-[98px] shadow-sm overflow-hidden shrink-0 ${className}`}
    >
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeoEfIOjQNX6-2-1IUFWFgn2m7KE5zdMGJNvg47DcAdA&s"
        alt="مصرف الراجحي — Al Rajhi Bank"
        className="h-full w-auto object-contain select-none"
        referrerPolicy="no-referrer"
      />
    </span>
  );
}
