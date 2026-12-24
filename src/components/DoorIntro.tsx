import React from 'react';
import { ASSETS } from '../data/weddingData';
import { MonogramLogo } from './MonogramLogo';

interface DoorIntroProps {
  isOpening: boolean;
  onOpen: () => void;
}

export const DoorIntro: React.FC<DoorIntroProps> = ({ isOpening, onOpen }) => {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#EFE6D8] transition-opacity duration-700 ${
        isOpening ? 'pointer-events-none opacity-0 delay-[1050ms]' : 'opacity-100'
      }`}
      aria-label="Wedding invitation entrance doors"
    >
      <div
        className={`relative h-full w-full max-w-[460px] overflow-hidden shadow-2xl door-perspective ${
          isOpening ? 'door-open' : ''
        }`}
      >
        {/* Interior revealed immediately as the wooden doors swing open: Lord Ganesha + D उ monogram */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#FFF9EE] via-[#FAF0DE] to-[#F3E1C6] px-6 text-center">
          <div
            className={`flex flex-col items-center transition-all duration-1000 ${
              isOpening ? 'opacity-100 scale-100' : 'opacity-40 scale-95'
            }`}
          >
            <div className="w-[165px] overflow-hidden">
              <img
                src={ASSETS.ganeshaEmblem}
                alt="Lord Ganesha blessing"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain mix-blend-multiply"
              />
            </div>
            <div className="mt-2 relative z-10">
              <MonogramLogo size="md" />
            </div>
          </div>
        </div>

        {/* Left swinging half of the carved archway & wooden door */}
        <div className="door-leaf door-leaf-left absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-[#F4E6CF]">
          <img
            src={ASSETS.doorArch}
            alt="Left carved palace entrance door"
            referrerPolicy="no-referrer"
            className="absolute inset-y-0 left-0 h-full w-[200%] max-w-none object-cover object-left"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF2E4]/80 via-transparent to-transparent h-[26%]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-2 bg-gradient-to-l from-black/25 to-transparent" />
        </div>

        {/* Right swinging half of the carved archway & wooden door */}
        <div className="door-leaf door-leaf-right absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-[#F4E6CF]">
          <img
            src={ASSETS.doorArch}
            alt="Right carved palace entrance door"
            referrerPolicy="no-referrer"
            className="absolute inset-y-0 right-0 h-full w-[200%] max-w-none object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF2E4]/80 via-transparent to-transparent h-[26%]" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/20 to-transparent" />
        </div>

        {/* Clean header above arch on closed door — no names */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-[7%] z-20 flex flex-col items-center px-6 text-center transition-all duration-500 ${
            isOpening ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          <div className="rounded-full border border-[#E6CFAF]/85 bg-[#FAF3E7]/90 px-6 py-2.5 backdrop-blur-[2px] shadow-sm">
            <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#8E6140] uppercase">
              A Wedding Invitation
            </p>
          </div>
        </div>

        {/* Centered "tap to open" shimmering ivory oval seal over the wooden doors */}
        <div
          className={`absolute inset-x-0 top-[63%] z-30 flex justify-center transition-all duration-300 ${
            isOpening ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'
          }`}
        >
          <button
            type="button"
            onClick={onOpen}
            className="seal-glow group relative flex items-center justify-center rounded-full border border-[#D8B474] bg-[#FBF2E1]/95 px-10 py-3.5 text-[#8A5A2B] backdrop-blur-xs transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C22764]"
          >
            <span className="font-script text-[30px] leading-none tracking-wide text-[#7E4F26]">
              tap to open
            </span>
          </button>
        </div>

        {!isOpening && (
          <button
            type="button"
            onClick={onOpen}
            aria-label="Open wedding invitation"
            className="absolute inset-0 z-10 cursor-pointer bg-transparent"
          />
        )}
      </div>
    </div>
  );
};
