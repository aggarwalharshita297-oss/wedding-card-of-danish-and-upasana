import { useCallback, useEffect, useState } from 'react';
import { VolumeX } from 'lucide-react';
import { CoupleSection } from './components/CoupleSection';
import { Countdown } from './components/Countdown';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { DoorIntro } from './components/DoorIntro';
import { ItinerarySection } from './components/ItinerarySection';
import { MonogramLogo } from './components/MonogramLogo';
import { ScratchCard } from './components/ScratchCard';
import { ThankYouSection } from './components/ThankYouSection';
import { VenueMapSection } from './components/VenueMapSection';
import {
  ASSETS,
  DEFAULT_WEDDING,
  WEDDING_STORAGE_KEY,
  WeddingProfile,
} from './data/weddingData';
import { audioEngine } from './lib/audioEngine';

function loadSavedProfile(): WeddingProfile {
  try {
    const raw = localStorage.getItem(WEDDING_STORAGE_KEY);
    if (!raw) return DEFAULT_WEDDING;
    const parsed = JSON.parse(raw) as Partial<WeddingProfile>;
    return {
      ...DEFAULT_WEDDING,
      ...parsed,
      events: Array.isArray(parsed.events) && parsed.events.length > 0 ? parsed.events : DEFAULT_WEDDING.events,
      gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0 ? parsed.gallery : DEFAULT_WEDDING.gallery,
    };
  } catch {
    return DEFAULT_WEDDING;
  }
}

export default function App() {
  const [profile, setProfile] = useState<WeddingProfile>(() => loadSavedProfile());
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [introMounted, setIntroMounted] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [customAudioName, setCustomAudioName] = useState<string | null>(null);

  // Persist user customizations locally
  useEffect(() => {
    try {
      localStorage.setItem(WEDDING_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore quota errors
    }
  }, [profile]);

  // Configure romantic ambient soundtrack preset
  useEffect(() => {
    audioEngine.setPreset('tanpura-flute');
    return () => {
      audioEngine.stop();
    };
  }, []);

  // Scroll-reveal observer for gentle section entrances
  useEffect(() => {
    if (introMounted) return;

    const elements = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [introMounted]);

  const handleOpenDoors = useCallback(() => {
    if (doorsOpen) return;
    setDoorsOpen(true);

    // Start gentle ambient wedding music on user gesture
    audioEngine.setMuted(false);
    audioEngine.start(0);
    setMusicPlaying(true);

    window.setTimeout(() => {
      setIntroMounted(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 1550);
  }, [doorsOpen]);

  const handleReplayDoors = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroMounted(true);
    setDoorsOpen(false);
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (musicPlaying) {
      audioEngine.stop();
      setMusicPlaying(false);
    } else {
      audioEngine.setMuted(false);
      audioEngine.start();
      setMusicPlaying(true);
    }
  }, [musicPlaying]);

  const handleUploadAudio = useCallback(async (file: File) => {
    try {
      const name = await audioEngine.loadCustomAudio(file);
      setCustomAudioName(name);
      audioEngine.setMuted(false);
      audioEngine.start(0);
      setMusicPlaying(true);
    } catch {
      // ignore unsupported audio files
    }
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#EFE6D8] flex justify-center">
      {/* Interactive carved wooden door opening screen */}
      {introMounted && (
        <DoorIntro
          isOpening={doorsOpen}
          onOpen={handleOpenDoors}
        />
      )}

      {/* Main vertical wedding invitation card matching the uploaded reel */}
      <main className="paper-surface relative w-full max-w-[460px] min-h-screen shadow-[0_0_60px_rgba(88,52,32,0.14)] overflow-x-clip">
        {/* HERO SECTION: Couple Names, Scratch Card & Countdown */}
        <section
          id="hero"
          className="relative overflow-hidden px-5 pt-12 pb-14 text-center"
        >
          {/* Soft pale Rajasthani haveli watercolor backdrop */}
          <img
            src={ASSETS.haveliBg}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[430px] w-full object-cover object-bottom opacity-65"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF3E7] via-[#FAF3E7]/50 to-transparent" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Golden Lord Ganesha illustration blended seamlessly into card background */}
            <div className="w-[186px] flex items-center justify-center">
              <img
                src={ASSETS.ganeshaEmblem}
                alt="Lord Ganesha blessing"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain mix-blend-multiply"
              />
            </div>

            <div className="mt-3 max-w-[356px] rounded-2xl border border-[#E3C79B]/90 bg-[#FFFDF7]/85 px-5 py-3.5 shadow-[0_6px_20px_rgba(162,116,42,0.1)] backdrop-blur-[2px]">
              <p className="font-serif-display italic text-[18.5px] font-medium leading-[1.52] text-[#4B2723]">
                By the grace of Shri Banke Bihari Ji, we cordially invite you to join us as we embark on this beautiful journey of love and togetherness. Your presence will make our day truly special.
              </p>
            </div>

            {/* Intertwined Gold D & उ Monogram */}
            <div className="mt-4 relative z-10">
              <MonogramLogo size="lg" />
            </div>

            <p className="font-ui mt-5 mb-3 text-[10px] font-bold tracking-[0.28em] text-[#9E7840] uppercase">
              Save the Date
            </p>

            {/* Interactive gold foil scratch card with confetti burst */}
            <ScratchCard
              dateDay={profile.dateDisplayDay}
              dateYear={profile.dateDisplayMonthYear}
            />

            {/* Live countdown timer */}
            <div className="mt-8 w-full">
              <Countdown targetIso={profile.targetIso} />
            </div>
          </div>
        </section>

        {/* Subtle ornamental section divider */}
        <div className="mx-auto flex max-w-[200px] items-center justify-center gap-3 py-1" aria-hidden="true">
          <span className="h-px flex-1 bg-[#E5CFAF]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#C99A3B]" />
          <span className="h-px flex-1 bg-[#E5CFAF]" />
        </div>

        {/* THE COUPLE (Team Bride / Team Groom toggle) */}
        <CoupleSection profile={profile} />

        {/* WEDDING ITINERARY (5 clean ceremony cards) */}
        <ItinerarySection profile={profile} />

        {/* WEDDING VENUE embedded map */}
        <VenueMapSection profile={profile} />

        {/* THANK YOU closing card */}
        <ThankYouSection
          profile={profile}
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
          onOpenCustomize={() => setCustomizeOpen(true)}
          onReplayDoors={handleReplayDoors}
        />
      </main>

      {/* Floating circular Rani Pink music control button matching the uploaded reel */}
      {!introMounted && (
        <button
          type="button"
          onClick={handleToggleMusic}
          aria-label={musicPlaying ? 'Pause wedding music' : 'Play wedding music'}
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#C22764] text-white shadow-[0_8px_24px_rgba(194,39,100,0.42)] ring-2 ring-white/80 transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          {musicPlaying ? (
            <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
              <span className="sound-bar-1 h-4 w-[3px] origin-bottom rounded-full bg-white" />
              <span className="sound-bar-2 h-4 w-[3px] origin-bottom rounded-full bg-white" />
              <span className="sound-bar-3 h-4 w-[3px] origin-bottom rounded-full bg-white" />
            </span>
          ) : (
            <VolumeX className="h-5 w-5" />
          )}
        </button>
      )}

      {/* Quiet customization slide-over drawer */}
      <CustomizeDrawer
        open={customizeOpen}
        profile={profile}
        onChange={setProfile}
        onClose={() => setCustomizeOpen(false)}
        onUploadAudio={handleUploadAudio}
        customAudioName={customAudioName}
      />
    </div>
  );
}
