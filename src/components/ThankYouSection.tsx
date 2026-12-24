import React from 'react';
import { Pencil, Volume2, VolumeX } from 'lucide-react';
import { ASSETS, WeddingProfile } from '../data/weddingData';

interface ThankYouSectionProps {
  profile: WeddingProfile;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenCustomize: () => void;
  onReplayDoors: () => void;
}

const SparkleStar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
  </svg>
);

export const ThankYouSection: React.FC<ThankYouSectionProps> = ({
  profile,
  musicPlaying,
  onToggleMusic,
  onOpenCustomize,
  onReplayDoors,
}) => {
  return (
    <section
      id="closing"
      className="reveal-section relative overflow-hidden px-6 pt-16 pb-20 text-center"
    >
      {/* Signature pale watercolor haveli footer background */}
      <img
        src={ASSETS.haveliBg}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[380px] w-full object-cover object-bottom opacity-55"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF3E7] via-[#FAF3E7]/50 to-transparent" />

      <div className="relative z-10 mx-auto max-w-[336px]">
        {/* Decorative twinkle sparkles gently framing the closing blessing */}
        <div className="relative px-4">
          <SparkleStar className="star-twinkle absolute -left-2 -top-3 h-4 w-4 text-[#C22764]" />
          <SparkleStar className="star-twinkle-delay absolute -right-1 -top-2 h-3.5 w-3.5 text-[#C99A3B]" />
          <p className="font-serif-display italic text-[20px] leading-[1.6] text-[#4E312B]">
            Your presence is the greatest gift we could receive.
            <br />
            Join us to bless the beginning of forever.
          </p>
        </div>

        <div className="mx-auto my-6 h-px w-16 bg-[#DFC080]" />

        <p className="font-ui text-[10px] font-semibold tracking-[0.26em] text-[#8E6F64] uppercase">
          With Love
        </p>
        <p className="font-script mt-1.5 text-[42px] leading-tight text-[#C22764]">
          Guptas &amp; Aggarwals
        </p>
        <p className="font-serif-display mt-2 text-[15px] tracking-[0.2em] text-[#8E6520]">
          {profile.dateShort}
        </p>

        <div className="mt-7 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onToggleMusic}
            className="font-ui inline-flex items-center gap-2 rounded-full border border-[#D8BE9A] bg-[#FFFDF9]/90 px-6 py-2.5 text-[10px] font-bold tracking-[0.2em] text-[#6D4B3E] uppercase shadow-xs transition-colors hover:border-[#C22764] hover:text-[#C22764] cursor-pointer"
          >
            {musicPlaying ? (
              <>
                <Volume2 className="h-3.5 w-3.5" />
                <span>Stop Music</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5" />
                <span>Play Music</span>
              </>
            )}
          </button>

          <div className="mt-3 flex items-center gap-4 text-[10px] font-ui font-medium tracking-[0.14em] text-[#9A7A68] uppercase">
            <button
              type="button"
              onClick={onOpenCustomize}
              className="inline-flex items-center gap-1 underline underline-offset-4 transition-colors hover:text-[#C22764] cursor-pointer"
            >
              <Pencil className="h-3 w-3" />
              <span>Edit Details</span>
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onReplayDoors}
              className="underline underline-offset-4 transition-colors hover:text-[#C22764] cursor-pointer"
            >
              Replay Doors
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
