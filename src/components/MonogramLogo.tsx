import React from 'react';
import { ASSETS } from '../data/weddingData';

interface MonogramLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export const MonogramLogo: React.FC<MonogramLogoProps> = ({ size = 'lg' }) => {
  const widthClass =
    size === 'sm' ? 'w-[120px]' : size === 'md' ? 'w-[175px]' : 'w-[240px]';

  return (
    <div className="flex items-center justify-center" aria-label="Intertwined D and U monogram">
      <img
        src={ASSETS.monogramLogo}
        alt="Intertwined gold D and उ monogram"
        referrerPolicy="no-referrer"
        className={`${widthClass} h-auto object-contain mix-blend-multiply drop-shadow-[0_4px_12px_rgba(148,104,32,0.12)] select-none`}
      />
    </div>
  );
};
