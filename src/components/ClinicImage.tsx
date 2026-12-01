import { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  fallbackInitials?: string;
  className?: string;
  imgClassName?: string;
}

export function ClinicImage({
  src,
  alt,
  fallbackLabel,
  fallbackInitials,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E6F4F3] via-[#F5F7F7] to-[#D6ECEB] text-[#0A7C7B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallbackInitials ? (
          <span className="font-display text-2xl font-semibold tracking-tight text-[#0A7C7B]">
            {fallbackInitials}
          </span>
        ) : (
          <Stethoscope className="w-8 h-8 text-[#0A7C7B]" aria-hidden="true" />
        )}
        <span className="mt-2 text-xs font-medium text-[#1A2A2A]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#E6F4F3] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
        loading="lazy"
      />
    </div>
  );
}
