import React, { useState } from 'react';
import { ASSETS, WeddingProfile } from '../data/weddingData';

interface CoupleSectionProps {
  profile: WeddingProfile;
}

export const CoupleSection: React.FC<CoupleSectionProps> = ({ profile }) => {
  const [team, setTeam] = useState<'groom' | 'bride'>('groom');

  const isBride = team === 'bride';

  return (
    <section
      id="couple"
      className="reveal-section relative overflow-hidden pt-16 pb-20"
    >
      {/* Signature pale watercolor Rajasthani haveli anchored at the bottom */}
      <img
        src={ASSETS.haveliBg}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px] w-full object-cover object-bottom opacity-60"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF3E7] via-[#FAF3E7]/55 to-transparent" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <h2 className="font-script text-[52px] leading-none text-[#B6862D]">
          The Couple
        </h2>

        {/* Team Groom / Team Bride segmented pill toggle */}
        <div
          className="mt-6 inline-flex items-center rounded-full border border-[#E6D0B8] bg-[#FFFDF8]/90 p-1 shadow-xs"
          role="tablist"
          aria-label="Choose groom or bride profile"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isBride}
            onClick={() => setTeam('groom')}
            className={`font-ui whitespace-nowrap shrink-0 rounded-full px-5 py-2 text-[10px] font-bold tracking-[0.18em] uppercase transition-all duration-200 cursor-pointer ${
              !isBride
                ? 'bg-[#C22764] text-white shadow-sm'
                : 'text-[#8C6E63] hover:text-[#C22764]'
            }`}
          >
            Team Groom
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isBride}
            onClick={() => setTeam('bride')}
            className={`font-ui whitespace-nowrap shrink-0 rounded-full px-5 py-2 text-[10px] font-bold tracking-[0.18em] uppercase transition-all duration-200 cursor-pointer ${
              isBride
                ? 'bg-[#C22764] text-white shadow-sm'
                : 'text-[#8C6E63] hover:text-[#C22764]'
            }`}
          >
            Team Bride
          </button>
        </div>

        {/* Animated profile block */}
        <div
          key={team}
          className="mt-9 w-full max-w-[330px] rounded-2xl border border-[#ECD8C2]/80 bg-[#FFFBF4]/72 px-6 py-8 backdrop-blur-[2px] transition-all duration-300"
        >
          <p className="font-ui text-[10px] font-semibold tracking-[0.24em] text-[#9A7A68] uppercase">
            {isBride ? 'The Bride' : 'The Groom'}
          </p>

          <h3 className="font-script mt-2 text-[54px] leading-[1.08] text-[#C22764]">
            {isBride ? profile.brideFirst : profile.groomFirst}
          </h3>
          <p className="font-serif-display mt-1 text-[17px] font-medium tracking-[0.06em] text-[#6B4A41]">
            {isBride ? profile.brideFull : profile.groomFull}
          </p>

          <div className="mx-auto my-5 h-px w-14 bg-[#DFC080]" />

          <p className="font-serif-display italic text-[16px] text-[#7D5E53]">
            {isBride ? 'Daughter of' : 'Son of'}
          </p>
          <p className="font-serif-display mt-1 text-[18px] font-semibold leading-snug text-[#4A2E2B]">
            {isBride ? profile.brideFather : profile.groomFather}
            <br />
            &amp; {isBride ? profile.brideMother : profile.groomMother}
          </p>

          {(isBride
            ? profile.brideGrandmother || profile.brideGrandfather
            : profile.groomGrandmother || profile.groomGrandfather) && (
            <>
              <div className="mx-auto my-4 h-px w-10 bg-[#EAD5B5]" />
              <p className="font-serif-display italic text-[15px] text-[#7D5E53]">
                {isBride ? 'Granddaughter of' : 'Grandson of'}
              </p>
              <p className="font-serif-display mt-1 text-[16.5px] font-medium leading-snug text-[#5A3A33]">
                {isBride ? profile.brideGrandmother : profile.groomGrandmother}
                <br />
                &amp; {isBride ? profile.brideGrandfather : profile.groomGrandfather}
              </p>
            </>
          )}

          <p className="font-ui mt-5 text-[10px] font-semibold tracking-[0.2em] text-[#9B7748] uppercase">
            {isBride ? profile.brideCity : profile.groomCity}
          </p>
        </div>
      </div>
    </section>
  );
};
