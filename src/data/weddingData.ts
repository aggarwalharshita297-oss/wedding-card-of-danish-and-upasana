export const ASSETS = {
  doorArch: '/src/assets/images/haveli_door_arch_1798117917382.jpg',
  haveliBg: '/src/assets/images/haveli_watercolor_bg_1798117916612.jpg',
  ganeshaEmblem: '/assets/aistudio/ganesh_ji_5d20e223.webp',
  monogramLogo: '/assets/aistudio/Intertwined_Gold_D_and___Monogram_3c379db1.png',
  defaultSong:
    '/assets/aistudio/English_Vinglish_-_Navrai_Maajhi_Ringtone__FREE_DOWNLOAD__Sridevi_4da56237.mp3',
  haldi: '/assets/aistudio/Golden_Embrace_in_Indian_Wedding_Attire_5d4e1570.png',
  mehndi: '/src/assets/images/illus_mehndi_1798117916631.jpg',
  sangeet: '/src/assets/images/illus_sangeet_1798117918935.jpg',
  pheras: '/src/assets/images/illus_pheras_1798117918851.jpg',
  baraat: '/src/assets/images/reel_floral_courtyard_1798117798701.jpg',
  reception: '/src/assets/images/reel_mandap_night_1798117798757.jpg',
  gallery1: '/src/assets/images/reel_couple_silhouette_1798117798286.jpg',
  gallery2: '/src/assets/images/reel_sangeet_lanterns_1798117799171.jpg',
  gallery3: '/src/assets/images/reel_royal_arch_1798117798461.jpg',
  gallery4: '/src/assets/images/reel_floral_courtyard_1798117798701.jpg',
};

export interface ItineraryEvent {
  id: string;
  dayGroup: string;
  title: string;
  dateLabel?: string;
  time: string;
  description: string;
  venue: string;
  image: string;
  imageObjectPosition?: string;
  mapsUrl?: string;
  startIso: string; // YYYYMMDDTHHMMSS
  endIso: string;
}

export interface WeddingProfile {
  brideFirst: string;
  brideFull: string;
  brideFather: string;
  brideMother: string;
  brideGrandmother: string;
  brideGrandfather: string;
  brideCity: string;
  groomFirst: string;
  groomFull: string;
  groomFather: string;
  groomMother: string;
  groomGrandmother: string;
  groomGrandfather: string;
  groomCity: string;
  dateDisplayDay: string;
  dateDisplayMonthYear: string;
  dateShort: string;
  targetIso: string; // e.g. '2027-02-14T11:00:00+05:30'
  venueName: string;
  venueShort: string;
  venueAddress: string;
  mapsUrl: string;
  mapEmbedLat: number;
  mapEmbedLon: number;
  day1Label: string;
  day2Label: string;
  day3Label: string;
  events: ItineraryEvent[];
  gallery: string[];
  thankYouNote: string;
}

export const DEFAULT_WEDDING: WeddingProfile = {
  brideFirst: 'Upasana',
  brideFull: 'Upasana Aggarwal',
  brideFather: 'Mr. Sanjeev Aggarwal',
  brideMother: 'Mrs. Deepika Aggarwal',
  brideGrandmother: 'Lt. Smt. Neelam',
  brideGrandfather: 'Lt. Sh. Vijay Aggarwal',
  brideCity: 'JALANDHAR, PUNJAB',
  groomFirst: 'Danish',
  groomFull: 'Danish Gupta',
  groomFather: 'Lt. Mr. Ravi Kant Gupta',
  groomMother: 'Mrs. Asha Gupta',
  groomGrandmother: 'Lt. Smt. Kaushalya Devi',
  groomGrandfather: 'Lt. Sh. Devraj Aggarwal',
  groomCity: 'FEROZEPUR, PUNJAB',
  dateDisplayDay: '23 January',
  dateDisplayMonthYear: '2027',
  dateShort: '23 · 01 · 2027',
  targetIso: '2027-01-23T20:00:00+05:30',
  venueName: 'Palms Imperial Manor',
  venueShort: 'Hi-Tech Enclave & Palms Imperial Manor',
  venueAddress: 'Palms Imperial Manor, Jalandhar, Punjab',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Palms+Imperial+Manor+Jalandhar+Punjab',
  mapEmbedLat: 31.326,
  mapEmbedLon: 75.5762,
  day1Label: 'Thursday, 21st January, 2027',
  day2Label: 'Friday, 22nd January, 2027',
  day3Label: 'Saturday, 23rd January, 2027',
  events: [
    {
      id: 'rangon-ki-rasam',
      dayGroup: 'day1',
      title: 'Rangon Ki Rasam',
      dateLabel: 'Thursday, 21st January, 2027',
      time: '10:00 AM',
      description: 'A joyful day of turmeric, henna, music & warm blessings',
      venue: 'Hi-Tech Enclave (Our Residence)',
      image: ASSETS.haldi,
      imageObjectPosition: 'center 42%',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hi-Tech+Enclave+Ferozepur+Punjab',
      startIso: '20270121T100000',
      endIso: '20270121T180000',
    },
    {
      id: 'saint',
      dayGroup: 'day2',
      title: 'Saint',
      dateLabel: 'Friday, 22nd January, 2027',
      time: '10:00 AM',
      description: 'Sacred family rituals, prayers & heartfelt blessings',
      venue: 'Hi-Tech Enclave (Our Residence)',
      image: ASSETS.pheras,
      imageObjectPosition: 'center top',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hi-Tech+Enclave+Ferozepur+Punjab',
      startIso: '20270122T100000',
      endIso: '20270122T130000',
    },
    {
      id: 'cocktail',
      dayGroup: 'day2',
      title: 'Cocktail',
      dateLabel: 'Friday, 22nd January, 2027',
      time: '7:00 PM',
      description: 'An evening of music, laughter, toasts & celebration',
      venue: 'Hi-Tech Enclave (Our Residence)',
      image: ASSETS.sangeet,
      imageObjectPosition: 'center top',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hi-Tech+Enclave+Ferozepur+Punjab',
      startIso: '20270122T190000',
      endIso: '20270122T233000',
    },
    {
      id: 'sehra-bandhi',
      dayGroup: 'day3',
      title: 'Sehra Bandhi',
      dateLabel: 'Saturday, 23rd January, 2027',
      time: '12:00 PM',
      description: 'Tying of the ceremonial sehra with family joy & blessings',
      venue: 'Hi-Tech Enclave (Our Residence)',
      image: ASSETS.mehndi,
      imageObjectPosition: 'center top',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hi-Tech+Enclave+Ferozepur+Punjab',
      startIso: '20270123T120000',
      endIso: '20270123T140000',
    },
    {
      id: 'forever-and-always',
      dayGroup: 'day3',
      title: 'Forever & Always',
      dateLabel: 'Saturday, 23rd January, 2027',
      time: '8:00 PM',
      description: 'Seven sacred vows & a joyous beginning together',
      venue: 'Palms Imperial Manor, Jalandhar',
      image: ASSETS.reception,
      imageObjectPosition: 'center center',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Palms+Imperial+Manor+Jalandhar+Punjab',
      startIso: '20270123T200000',
      endIso: '20270123T235900',
    },
  ],
  gallery: [ASSETS.gallery1, ASSETS.gallery2, ASSETS.gallery3, ASSETS.gallery4],
  thankYouNote:
    'Thank you for being a part of our special celebration. Your love, blessings, and presence mean the world to us. We look forward to creating beautiful memories together on this joyous occasion.',
};

export const WEDDING_STORAGE_KEY = 'danish_upasana_wedding_profile_v11';
export const RSVP_STORAGE_KEY = 'danish_upasana_rsvp_entries_v3';

export interface RsvpEntry {
  id: string;
  name: string;
  side: 'Groom' | 'Bride' | 'Both';
  attending: 'Yes' | 'No';
  guests: number;
  message: string;
  createdAt: string;
}

export function downloadIcsEvent(event: ItineraryEvent, profile: WeddingProfile) {
  const uid = `${event.id}-${Date.now()}@danishupasana.wedding`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Danish & Upasana Wedding//EN',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTART:${event.startIso}`,
    `DTEND:${event.endIso}`,
    `SUMMARY:${event.title} — ${profile.groomFirst} & ${profile.brideFirst} Wedding`,
    `DESCRIPTION:${event.description}`,
    `LOCATION:${event.venue}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.groomFirst}-${profile.brideFirst}-${event.title}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
