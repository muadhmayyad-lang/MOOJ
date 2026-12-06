import { useCallback, useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react';

const THUMB_HEIGHT = 56;

interface WaterScrollbarProps {
  scrollContainerRef?: RefObject<HTMLElement | null>;
  hidden?: boolean;
  zIndexClass?: string;
}

export function WaterScrollbar({
  scrollContainerRef,
  hidden = false,
  zIndexClass = 'z-30',
}: WaterScrollbarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);
  const [isScrollable, setIsScrollable] = useState(false);

  const getScrollMetrics = useCallback(() => {
    const container = scrollContainerRef?.current;
    if (container) {
      return {
        scrollTop: container.scrollTop,
        maxScroll: container.scrollHeight - container.clientHeight,
      };
    }
    const doc = document.documentElement;
    return {
      scrollTop: window.scrollY,
      maxScroll: doc.scrollHeight - window.innerHeight,
    };
  }, [scrollContainerRef]);

  const updateThumbPosition = useCallback(() => {
    const { scrollTop, maxScroll } = getScrollMetrics();
    if (maxScroll <= 8) {
      setIsScrollable(false);
      return;
    }
    setIsScrollable(true);

    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;

    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
    const usableHeight = Math.max(0, track.clientHeight - THUMB_HEIGHT);
    const y = ratio * usableHeight;
    thumb.style.transform = `translate3d(0, ${y}px, 0)`;
  }, [getScrollMetrics]);

  useEffect(() => {
    if (hidden) return;
    updateThumbPosition();

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        updateThumbPosition();
      });
    };

    const container = scrollContainerRef?.current;
    const resizeObserver = new ResizeObserver(() => {
      updateThumbPosition();
    });

    if (container) {
      resizeObserver.observe(container);
      if (container.firstElementChild) {
        resizeObserver.observe(container.firstElementChild);
      }
      container.addEventListener('scroll', onScroll, { passive: true });
    } else {
      resizeObserver.observe(document.body);
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      resizeObserver.disconnect();
      if (container) {
        container.removeEventListener('scroll', onScroll);
      } else {
        window.removeEventListener('scroll', onScroll);
      }
      window.removeEventListener('resize', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [hidden, scrollContainerRef, updateThumbPosition]);

  const scrollToClientY = useCallback(
    (clientY: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const usableHeight = Math.max(1, rect.height - THUMB_HEIGHT);
      const offset = clientY - rect.top - THUMB_HEIGHT / 2;
      const ratio = Math.min(1, Math.max(0, offset / usableHeight));
      const { maxScroll } = getScrollMetrics();

      if (thumbRef.current) {
        thumbRef.current.style.transform = `translate3d(0, ${ratio * usableHeight}px, 0)`;
      }

      const container = scrollContainerRef?.current;
      if (container) {
        container.scrollTo({ top: ratio * Math.max(0, maxScroll), behavior: 'instant' });
      } else {
        window.scrollTo({ top: ratio * Math.max(0, maxScroll), behavior: 'instant' });
      }
    },
    [getScrollMetrics, scrollContainerRef]
  );

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    setIsDragging(true);
    scrollToClientY(e.clientY);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    scrollToClientY(e.clientY);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  if (hidden || !isScrollable) return null;

  return (
    <div
      aria-label="شريط التمرير"
      role="scrollbar"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      onClick={(e) => e.stopPropagation()}
      className={`fixed left-1.5 sm:left-3 water-scrollbar-pos ${zIndexClass} h-[40vh] sm:h-[50vh] min-h-[200px] max-h-[400px] w-7 select-none flex items-center justify-center`}
    >
      {/* Interactive Slim Glassmorphic Track + Sliding Royal-Blue Capsule Thumb */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="touch-none cursor-pointer h-full w-full flex justify-center py-1"
      >
        <div
          ref={trackRef}
          className="relative w-[13px] md:w-[11px] h-full rounded-full bg-white/85 border border-[#93C5FD]/70 shadow-[0_0_12px_rgba(11,87,208,0.18),inset_0_1px_3px_rgba(255,255,255,0.95)]"
        >
          {/* Sliding Translucent Royal-Blue Capsule Thumb */}
          <div
            ref={thumbRef}
            className={`absolute top-0 inset-x-[1px] h-14 rounded-full bg-gradient-to-b from-[#60A5FA]/95 via-[#0B57D0] to-[#051E4B] border border-white/80 will-change-transform ${
              isDragging
                ? 'shadow-[0_0_16px_rgba(11,87,208,0.65),inset_0_1px_3px_rgba(255,255,255,0.9)]'
                : 'shadow-[0_3px_10px_rgba(11,87,208,0.42),inset_0_1px_2px_rgba(255,255,255,0.85)]'
            }`}
          >
            <div className="mx-auto mt-1.5 w-[2.5px] h-8 rounded-full bg-gradient-to-b from-white/85 via-white/30 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}
