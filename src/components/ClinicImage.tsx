import { useState } from 'react';
import { Building2, MapPin } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackType?: 'clinic' | 'map';
  fallbackTitle?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackType = 'clinic',
  fallbackTitle = 'Dr C Zvakare Surgical Rooms',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-container/10 via-secondary-fixed/40 to-surface-container p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-primary-container text-white flex items-center justify-center">
          {fallbackType === 'map' ? (
            <MapPin className="w-6 h-6" />
          ) : (
            <Building2 className="w-6 h-6" />
          )}
        </div>
        <span className="font-display text-sm font-semibold text-primary">
          {fallbackTitle}
        </span>
        <span className="text-xs text-text-muted">08 Hughes St, Masvingo, Zimbabwe</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
