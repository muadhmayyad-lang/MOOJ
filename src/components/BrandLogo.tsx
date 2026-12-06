import { useEffect, useState } from 'react';
import { LOGO_PATH } from '../data/hotelData';

interface BrandLogoProps {
  variant?: 'cobalt' | 'white';
  className?: string;
}

/**
 * Displays the user's attached hotel wave logo directly from LOGO_PATH,
 * cleanly lifting out the black JPEG backdrop via offscreen canvas keying
 * so the wave emblem sits naturally on both pure white and royal blue surfaces.
 */
export function BrandLogo({ variant = 'cobalt', className = 'h-9 w-auto' }: BrandLogoProps) {
  const [processedSrc, setProcessedSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = LOGO_PATH;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const brightness = Math.max(r, g, b);

          if (brightness < 24) {
            data[i + 3] = 0;
          } else {
            // Smooth alpha feathering near edges of the black background
            const alphaFactor = brightness < 64 ? (brightness - 24) / 40 : 1;
            data[i + 3] = Math.round(255 * alphaFactor);

            if (variant === 'white') {
              data[i] = 255;
              data[i + 1] = 255;
              data[i + 2] = 255;
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const url = canvas.toDataURL('image/png');
        if (active) setProcessedSrc(url);
      } catch {
        // Fallback gracefully to direct raw image
      }
    };

    return () => {
      active = false;
    };
  }, [variant]);

  if (processedSrc) {
    return (
      <img
        src={processedSrc}
        alt="شعار MOOJ"
        className={`${className} object-contain select-none`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <img
      src={LOGO_PATH}
      alt="شعار MOOJ"
      className={`${className} object-contain rounded-md select-none`}
      referrerPolicy="no-referrer"
    />
  );
}
