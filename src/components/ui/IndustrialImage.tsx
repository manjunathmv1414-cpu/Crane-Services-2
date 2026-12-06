import React, { useState } from 'react';

interface IndustrialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  overlay?: 'none' | 'plum' | 'blush' | 'scrim-bottom' | 'plum-duotone';
  loading?: 'eager' | 'lazy';
  caption?: string;
}

export const IndustrialImage: React.FC<IndustrialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover',
  overlay = 'none',
  loading = 'lazy',
  caption,
}) => {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#432641] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-8 text-[#FFF9F5] bg-[#5B3758] bg-engineering-grid-dark"
          role="img"
          aria-label={alt}
        >
          <svg
            viewBox="0 0 120 120"
            className="w-20 h-20 text-[#94C9A4] mb-4 opacity-80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M18 100 L64 20 L102 42" />
            <line x1="64" y1="20" x2="64" y2="74" strokeDasharray="3 3" />
            <path d="M58 74 L70 74 L64 88 Z" />
            <line x1="12" y1="100" x2="108" y2="100" />
            <circle cx="64" cy="20" r="3" fill="#F46A83" stroke="none" />
          </svg>
          <span className="font-mono text-xs tracking-wider text-[#F9ADA0] text-center max-w-xs">
            {alt}
          </span>
        </div>
      )}

      {overlay === 'plum' && (
        <div
          className="pointer-events-none absolute inset-0 bg-[#5B3758]/35 mix-blend-multiply"
          aria-hidden="true"
        />
      )}
      {overlay === 'plum-duotone' && (
        <>
          <div
            className="pointer-events-none absolute inset-0 bg-[#5B3758]/50 mix-blend-multiply"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#2F1A2E]/75 via-transparent to-[#F9ADA0]/20"
            aria-hidden="true"
          />
        </>
      )}
      {overlay === 'blush' && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#5B3758]/40 via-[#F9ADA0]/15 to-transparent"
          aria-hidden="true"
        />
      )}
      {overlay === 'scrim-bottom' && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#29242A]/85 via-[#29242A]/30 to-transparent"
          aria-hidden="true"
        />
      )}

      {caption && (
        <div className="absolute bottom-0 inset-x-0 px-4 py-2.5 bg-[#29242A]/80 backdrop-blur-[2px] text-[#FFF9F5] font-mono text-[11px] tracking-wide border-t border-[#94C9A4]/25">
          {caption}
        </div>
      )}
    </div>
  );
};
