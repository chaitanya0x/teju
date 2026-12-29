import { useState } from 'react';
import { CupSoda } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  accentHex?: string;
  className?: string;
  fallbackLabel?: string;
}

export function ProductImage({
  src,
  alt,
  accentHex = '#0B6E99',
  className = 'h-full w-full object-cover',
  fallbackLabel,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
        style={{
          background: `linear-gradient(160deg, #EBF1F6 0%, ${accentHex}22 100%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <CupSoda className="h-9 w-9 text-[#4D5E70]" strokeWidth={1.5} />
        <span className="font-display text-sm font-semibold text-[#111C28]">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
