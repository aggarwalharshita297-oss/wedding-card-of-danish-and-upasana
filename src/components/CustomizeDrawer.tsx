import React, { useRef } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { DEFAULT_WEDDING, WeddingProfile } from '../data/weddingData';

interface CustomizeDrawerProps {
  open: boolean;
  profile: WeddingProfile;
  onChange: (next: WeddingProfile) => void;
  onClose: () => void;
  onUploadAudio: (file: File) => void;
  customAudioName: string | null;
}

export const CustomizeDrawer: React.FC<CustomizeDrawerProps> = ({
  open,
  profile,
  onChange,
  onClose,
  onUploadAudio,
  customAudioName,
}) => {
  const audioInputRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const updateField = <K extends keyof WeddingProfile>(key: K, value: WeddingProfile[K]) => {
    onChange({ ...profile, [key]: value });
  };

  const handleAudioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUploadAudio(file);
    e.target.value = '';
  };

  const inputClass =
    'mt-1 w-full rounded-lg border border-[#E4D1B7] bg-[#FAF4EA]/70 px-3 py-2 text-[14px] text-[#4A2E2B] focus:border-[#C22764] focus:bg-white focus:outline-none';
  const labelClass =
    'font-ui block text-[10px] font-bold tracking-[0.16em] text-[#8D6F63] uppercase';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2E1A16]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Customize wedding invitation"
    >
      <div className="flex h-full w-full max-w-[390px] flex-col bg-[#FFFDF9] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EFE0CC] px-5 py-4">
          <div>
            <h2 className="font-script text-[32px] leading-none text-[#C22764]">
              Edit Invitation
            </h2>
            <p className="font-ui mt-0.5 text-[10px] font-medium tracking-[0.14em] text-[#8E6F64] uppercase">
              Saved automatically on this device
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8D5BC] text-[#6B4A41] transition-colors hover:border-[#C22764] hover:text-[#C22764] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {/* Couple Names */}
          <div className="space-y-3">
            <p className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#B6862D] uppercase">
              Groom &amp; Bride
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className={labelClass}>Groom First</label>
                <input
                  className={inputClass}
                  value={profile.groomFirst}
                  onChange={(e) => updateField('groomFirst', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Bride First</label>
                <input
                  className={inputClass}
                  value={profile.brideFirst}
                  onChange={(e) => updateField('brideFirst', e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Groom Full Name</label>
              <input
                className={inputClass}
                value={profile.groomFull}
                onChange={(e) => updateField('groomFull', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className={labelClass}>Groom&apos;s Father</label>
                <input
                  className={inputClass}
                  value={profile.groomFather}
                  onChange={(e) => updateField('groomFather', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Groom&apos;s Mother</label>
                <input
                  className={inputClass}
                  value={profile.groomMother}
                  onChange={(e) => updateField('groomMother', e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className={labelClass}>Groom&apos;s Grandmother</label>
                <input
                  className={inputClass}
                  value={profile.groomGrandmother}
                  onChange={(e) => updateField('groomGrandmother', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Groom&apos;s Grandfather</label>
                <input
                  className={inputClass}
                  value={profile.groomGrandfather}
                  onChange={(e) => updateField('groomGrandfather', e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Bride Full Name</label>
              <input
                className={inputClass}
                value={profile.brideFull}
                onChange={(e) => updateField('brideFull', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className={labelClass}>Bride&apos;s Father</label>
                <input
                  className={inputClass}
                  value={profile.brideFather}
                  onChange={(e) => updateField('brideFather', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Bride&apos;s Mother</label>
                <input
                  className={inputClass}
                  value={profile.brideMother}
                  onChange={(e) => updateField('brideMother', e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className={labelClass}>Bride&apos;s Grandmother</label>
                <input
                  className={inputClass}
                  value={profile.brideGrandmother}
                  onChange={(e) => updateField('brideGrandmother', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Bride&apos;s Grandfather</label>
                <input
                  className={inputClass}
                  value={profile.brideGrandfather}
                  onChange={(e) => updateField('brideGrandfather', e.target.value)}
                />
              </div>
            </div>
          </div>

          <hr className="border-[#F0E1CE]" />

          {/* Date & Venue */}
          <div className="space-y-3">
            <p className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#B6862D] uppercase">
              Date &amp; Venue
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className={labelClass}>Scratch Date</label>
                <input
                  className={inputClass}
                  value={profile.dateDisplayDay}
                  onChange={(e) => updateField('dateDisplayDay', e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Year</label>
                <input
                  className={inputClass}
                  value={profile.dateDisplayMonthYear}
                  onChange={(e) => updateField('dateDisplayMonthYear', e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Venue Name</label>
              <input
                className={inputClass}
                value={profile.venueName}
                onChange={(e) => updateField('venueName', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Full Address</label>
              <input
                className={inputClass}
                value={profile.venueAddress}
                onChange={(e) => updateField('venueAddress', e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>Google Maps Link</label>
              <input
                className={inputClass}
                value={profile.mapsUrl}
                onChange={(e) => updateField('mapsUrl', e.target.value)}
              />
            </div>
          </div>

          <hr className="border-[#F0E1CE]" />

          {/* Custom Music */}
          <div className="space-y-3">
            <p className="font-ui text-[10px] font-bold tracking-[0.2em] text-[#B6862D] uppercase">
              Wedding Song
            </p>

            <input
              ref={audioInputRef}
              type="file"
              accept="audio/*"
              onChange={handleAudioChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => audioInputRef.current?.click()}
              className="font-ui flex w-full items-center justify-center gap-2 rounded-xl border border-[#E4D1B7] bg-white py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#6E4D42] uppercase transition-colors hover:border-[#C22764] hover:text-[#C22764] cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              <span className="truncate max-w-[260px]">
                {customAudioName ? `Song: ${customAudioName}` : 'Upload Custom Wedding Song (MP3)'}
              </span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#EFE0CC] px-5 py-4">
          <button
            type="button"
            onClick={() => onChange(DEFAULT_WEDDING)}
            className="font-ui inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#8E6F64] uppercase hover:text-[#C22764] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="font-ui rounded-full bg-[#C22764] px-6 py-2.5 text-[10px] font-bold tracking-[0.18em] text-white uppercase shadow-sm hover:bg-[#A61E53] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
