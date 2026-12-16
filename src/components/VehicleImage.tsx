import React, { useState } from 'react';
import { CarFront } from 'lucide-react';

interface VehicleImageProps {
  src: string;
  alt: string;
  label: string;
  className?: string;
}

export const VehicleImage: React.FC<VehicleImageProps> = ({
  src,
  alt,
  label,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-200 text-neutral-600 ${className}`}
        role="img"
        aria-label={alt}
      >
        <CarFront className="w-8 h-8 mb-1.5 text-neutral-500" />
        <span className="text-xs font-semibold text-neutral-700">{label}</span>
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
};
