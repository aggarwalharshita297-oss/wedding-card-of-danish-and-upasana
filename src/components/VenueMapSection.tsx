import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { WeddingProfile } from '../data/weddingData';

interface VenueMapSectionProps {
  profile: WeddingProfile;
}

export const VenueMapSection: React.FC<VenueMapSectionProps> = ({ profile }) => {
  const lat = profile.mapEmbedLat;
  const lon = profile.mapEmbedLon;
  const delta = 0.02;
  const bbox = `${lon - delta}%2C${lat - delta}%2C${lon + delta}%2C${lat + delta}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;

  return (
    <section
      id="venue"
      className="reveal-section relative px-5 pt-10 pb-14 text-center"
    >
      <div className="mx-auto w-full max-w-[356px]">
        <span className="font-ui inline-flex items-center rounded-full bg-[#C22764] px-6 py-1.5 text-[10px] font-bold tracking-[0.22em] text-white uppercase shadow-xs">
          Wedding Venue
        </span>

        <h2 className="font-script mt-4 text-[46px] leading-[1.08] text-[#B6862D]">
          {profile.venueName}
        </h2>
        <p className="font-serif-display mt-1 text-[16px] text-[#6D4F46]">
          {profile.venueAddress}
        </p>

        {/* Clean interactive embedded map with warm tint matching the video */}
        <div className="relative mt-6 h-[240px] w-full overflow-hidden rounded-[22px] border border-[#E7CEAE] bg-[#F2E9DC] shadow-[0_12px_30px_rgba(120,76,40,0.09)]">
          <iframe
            title={`Map showing ${profile.venueName}`}
            src={osmEmbedUrl}
            loading="lazy"
            className="h-full w-full border-0 sepia-[0.22] saturate-[0.85] contrast-[0.95]"
          />

          {/* Decorative center pin indicator overlay */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative -mt-6 flex flex-col items-center">
              <span className="map-pin-ripple absolute top-2 h-8 w-8 rounded-full bg-[#C22764]/45" />
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#C22764] text-white shadow-lg ring-4 ring-white/85">
                <MapPin className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>

        <a
          href={profile.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-ui mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#C22764] px-7 py-3 text-[10px] font-bold tracking-[0.2em] text-white uppercase shadow-md transition-colors hover:bg-[#A61E53]"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
};
