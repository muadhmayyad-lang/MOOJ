import { useEffect, useState } from 'react';
import { BUILDING_IMAGE_PATH, type Language } from '../data/hotelData';

interface HeroBuildingShowcaseProps {
  lang: Language;
  immediate?: boolean;
}

// Module-level cache so the building cutout is computed once per session
// and stays GPU-ready across tab/screen switches without re-running CPU pixel work.
let cachedCutoutSrc: string | null = null;
let cutoutPromise: Promise<string> | null = null;
let hasMountedHeroOnce = false;

function buildProcessedBuildingImage(): Promise<string> {
  if (cachedCutoutSrc) return Promise.resolve(cachedCutoutSrc);
  if (cutoutPromise) return cutoutPromise;

  cutoutPromise = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      if (!w || !h) {
        resolve(BUILDING_IMAGE_PATH);
        return;
      }

      const workCanvas = document.createElement('canvas');
      workCanvas.width = w;
      workCanvas.height = h;
      const ctx = workCanvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        resolve(BUILDING_IMAGE_PATH);
        return;
      }

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      const total = w * h;

      // Flood-fill only from image borders so pure dark exterior sky is keyed out
      // while dark interior window frames and doorway shadows remain intact.
      const visited = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const isBackdrop = (idx: number) => {
        const p = idx * 4;
        return data[p] < 34 && data[p + 1] < 34 && data[p + 2] < 34;
      };

      const enqueue = (idx: number) => {
        if (visited[idx]) return;
        if (isBackdrop(idx)) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < w; x++) {
        enqueue(x);
        enqueue((h - 1) * w + x);
      }
      for (let y = 0; y < h; y++) {
        enqueue(y * w);
        enqueue(y * w + (w - 1));
      }

      while (head < tail) {
        const idx = queue[head++];
        data[idx * 4 + 3] = 0;

        const x = idx % w;
        const y = (idx - x) / w;

        if (x > 0) enqueue(idx - 1);
        if (x < w - 1) enqueue(idx + 1);
        if (y > 0) enqueue(idx - w);
        if (y < h - 1) enqueue(idx + w);
      }

      // Soften 1px anti-aliased boundary next to keyed-out sky pixels
      for (let i = 0; i < total; i++) {
        if (visited[i]) continue;
        const x = i % w;
        const y = (i - x) / w;
        const nearSky =
          (x > 0 && visited[i - 1]) ||
          (x < w - 1 && visited[i + 1]) ||
          (y > 0 && visited[i - w]) ||
          (y < h - 1 && visited[i + w]);

        if (nearSky) {
          const p = i * 4;
          const lum = Math.max(data[p], data[p + 1], data[p + 2]);
          if (lum < 72) {
            data[p + 3] = Math.round(((lum - 20) / 52) * 255);
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);

      // Bake the silhouette shadow once onto a padded offscreen canvas so the entrance
      // slide animates on pure GPU transform/opacity with zero per-frame filter repaints.
      const padX = 28;
      const padTop = 16;
      const padBottom = 44;
      const finalCanvas = document.createElement('canvas');
      finalCanvas.width = w + padX * 2;
      finalCanvas.height = h + padTop + padBottom;
      const finalCtx = finalCanvas.getContext('2d');

      if (!finalCtx) {
        cachedCutoutSrc = workCanvas.toDataURL('image/png');
        resolve(cachedCutoutSrc);
        return;
      }

      finalCtx.shadowColor = 'rgba(2, 10, 30, 0.62)';
      finalCtx.shadowBlur = 28;
      finalCtx.shadowOffsetX = 0;
      finalCtx.shadowOffsetY = 16;
      finalCtx.drawImage(workCanvas, padX, padTop);

      finalCanvas.toBlob((blob) => {
        if (blob) {
          cachedCutoutSrc = URL.createObjectURL(blob);
          resolve(cachedCutoutSrc);
        } else {
          cachedCutoutSrc = finalCanvas.toDataURL('image/png');
          resolve(cachedCutoutSrc);
        }
      }, 'image/png');
    };

    img.onerror = () => resolve(BUILDING_IMAGE_PATH);
    img.src = BUILDING_IMAGE_PATH;
  });

  return cutoutPromise;
}

// Kick off background cutout preparation immediately during startup loading screen
if (typeof window !== 'undefined') {
  void buildProcessedBuildingImage();
}

export function HeroBuildingShowcase({ lang, immediate = false }: HeroBuildingShowcaseProps) {
  // Freeze the entrance timing on mount so a prop flip never interrupts/restarts CSS animation mid-flight
  const [playImmediateOnMount] = useState(() => immediate || hasMountedHeroOnce);
  const [cutoutSrc, setCutoutSrc] = useState<string | null>(() => cachedCutoutSrc);

  useEffect(() => {
    hasMountedHeroOnce = true;
    if (cachedCutoutSrc) {
      setCutoutSrc(cachedCutoutSrc);
      return;
    }

    let cancelled = false;
    void buildProcessedBuildingImage().then((url) => {
      if (!cancelled) {
        setCutoutSrc(url);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const altText =
    lang === 'ar'
      ? 'الواجهة المعمارية لمبنى موج للشقق الفندقية في الدمام'
      : 'Architectural exterior of MOOJ Hotel Apartments in Dammam, Saudi Arabia';

  return (
    <div className="relative h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[440px] flex flex-col items-center justify-end overflow-visible">
      {/* Soft Royal-Blue Architectural Halo Behind Building */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 sm:-inset-6 rounded-3xl bg-[radial-gradient(ellipse_at_50%_52%,rgba(37,110,216,0.38)_0%,rgba(11,87,208,0.14)_52%,transparent_76%)]"
      />

      {/* Building Silhouette Sliding Smoothly In From the Left */}
      <div
        className={`${
          playImmediateOnMount ? 'animate-hero-slide-left-fast' : 'animate-hero-slide-left'
        } relative z-10 w-full flex items-end justify-center px-1 sm:px-3 pt-2 pb-1`}
      >
        {cutoutSrc && (
          <img
            src={cutoutSrc}
            alt={altText}
            decoding="async"
            className="w-full h-auto max-h-[400px] sm:max-h-[440px] object-contain select-none"
          />
        )}
      </div>
    </div>
  );
}
