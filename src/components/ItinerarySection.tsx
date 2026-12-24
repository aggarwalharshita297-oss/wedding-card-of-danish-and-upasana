import React from 'react';
import { ItineraryEvent, WeddingProfile } from '../data/weddingData';

interface ItinerarySectionProps {
  profile: WeddingProfile;
}

const EventCard: React.FC<{
  event: ItineraryEvent;
}> = ({ event }) => {
  return (
    <article className="reveal-section relative overflow-hidden rounded-[22px] border border-[#E7CEAE] bg-[#FFFDF9]/95 px-6 py-7 text-center shadow-[0_10px_28px_rgba(125,84,48,0.08)]">
      {/* Delicate inner hairline gold frame */}
      <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#F1DFC6]" />

      <div className="relative z-10 flex flex-col items-center">
        <h4 className="font-script text-[44px] leading-none text-[#B6862D]">
          {event.title}
        </h4>

        {event.time && (
          <p className="font-serif-display mt-2 text-[17px] font-semibold tracking-[0.12em] text-[#C22764] uppercase">
            {event.time}
          </p>
        )}

        <div className="my-3.5 h-px w-12 bg-[#E3C79B]" aria-hidden="true" />

        <p className="font-serif-display italic text-[17.5px] leading-snug text-[#5B3B34]">
          {event.description}
        </p>

        <p className="font-ui mt-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#8E6F64]">
          {event.venue}
        </p>
      </div>
    </article>
  );
};

export const ItinerarySection: React.FC<ItinerarySectionProps> = ({ profile }) => {
  const getDayLabel = (event: ItineraryEvent): string => {
    if (event.dateLabel) return event.dateLabel;
    if (event.dayGroup === 'day1') return profile.day1Label;
    if (event.dayGroup === 'day2') return profile.day2Label;
    return profile.day3Label;
  };

  return (
    <section id="itinerary" className="relative px-5 pt-10 pb-16 text-center">
      <div className="reveal-section flex flex-col items-center">
        <span className="font-ui inline-flex items-center rounded-full bg-[#C22764] px-6 py-2 text-[10px] font-bold tracking-[0.22em] text-white uppercase shadow-sm">
          Wedding Itinerary
        </span>

        <p className="font-serif-display mt-4 italic text-[19px] text-[#6D4D45]">
          Join us at {profile.venueShort}
        </p>
      </div>

      {profile.events.map((event, idx) => (
        <div key={event.id} className={idx === 0 ? 'mt-6' : 'mt-9'}>
          <div className="reveal-section mb-4 flex justify-center">
            <span className="font-serif-display inline-flex items-center rounded-full bg-[#C22764] px-6 py-1.5 text-[15px] font-medium tracking-[0.06em] text-white">
              {getDayLabel(event)}
            </span>
          </div>

          <div className="mx-auto flex max-w-[348px] flex-col">
            <EventCard event={event} />
          </div>
        </div>
      ))}
    </section>
  );
};
