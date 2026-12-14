import React, { useState } from 'react';

interface ObservatoryPlateProps {
  src: string;
  alt: string;
  plateIndex: string;
  caption: string;
  aspectClass?: string;
  parallax?: boolean;
}

export const ObservatoryPlate: React.FC<ObservatoryPlateProps> = ({
  src,
  alt,
  plateIndex,
  caption,
  aspectClass = 'aspect-[4/3]',
  parallax = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="m-0 min-w-0" data-anim="plate-mask">
      <div
        className={`relative w-full ${aspectClass} bg-[#101827] border border-[#273344] rounded-[3px] overflow-hidden`}
      >
        {!hasError ? (
          <>
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              data-anim={parallax ? 'plate-parallax' : 'plate-img'}
              className={`w-full h-full object-cover opacity-95 will-change-transform ${
                parallax ? 'scale-[1.06]' : ''
              }`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090E17]/75 via-transparent to-transparent" />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#101827]">
            <svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              className="text-[#758194] mb-3"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="1" />
              <ellipse
                cx="18"
                cy="18"
                rx="14"
                ry="5"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle cx="18" cy="18" r="2.5" fill="currentColor" />
            </svg>
            <span className="font-mono text-[11px] tracking-widest text-[#A6AFBC]">
              {plateIndex} · ARCHIVAL PLATE
            </span>
          </div>
        )}
        <figcaption className="sr-only">{caption}</figcaption>
      </div>
      <div className="mt-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 border-b border-[#273344]/60 pb-2.5">
        <span className="font-mono text-[11px] tracking-widest text-[#758194] shrink-0">
          {plateIndex}
        </span>
        <span className="font-serif italic text-[14px] text-[#A6AFBC] sm:text-right">
          {caption}
        </span>
      </div>
    </figure>
  );
};
