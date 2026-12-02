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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4EFE8] via-[#FCF9F5] to-[#E8EFEA] text-[#1B5E4A] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallbackInitials ? (
          <span className="font-display text-2xl font-semibold tracking-tight text-[#1B5E4A]">
            {fallbackInitials}
          </span>
        ) : (
          <Stethoscope className="w-8 h-8 text-[#1B5E4A]" aria-hidden="true" />
        )}
        <span className="mt-2 text-xs font-medium text-[#241E1A]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F4EFE8] ${className}`}>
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
