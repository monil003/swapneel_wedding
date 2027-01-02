export interface WeddingEvent {
  id: string;
  title: string;
  label: string;
  dateTime: string;
  venue?: string;
  side: 'left' | 'right';
}

export const weddingData = {
  blessing: '|| SHREE GANESHAY NAMAH ||',
  bride: {
    firstName: 'Vrunda',
    fullName: 'Vrunda Rania',
  },
  groom: {
    firstName: 'Swapneel',
    fullName: 'Swapneel Modi',
  },
  dates: {
    countdownTargetISO: '2027-02-18T09:00:00+05:30',
    displayRange: '18th & 19th February 2027',
    weddingDayDisplay: '19th February 2027',
    rsvpDeadline: '31st January, 2027',
  },
  events: [
    {
      id: 'haldi',
      title: 'HALDI',
      label: 'Haldi',
      dateTime: '18th Feb • 9:00 AM',
      side: 'left',
    },
    {
      id: 'gruh-shatak',
      title: 'GRUH SHATAK',
      label: 'Gruh Shatak',
      dateTime: '18th Feb • 3:00 PM',
      side: 'right',
    },
    {
      id: 'sangeet',
      title: 'SANGEET',
      label: 'Sangeet',
      dateTime: '18th Feb • 8:00 PM',
      side: 'left',
    },
    {
      id: 'carnival',
      title: 'CARNIVAL',
      label: 'Carnival',
      dateTime: '19th Feb • 10:00 AM',
      side: 'right',
    },
    {
      id: 'wedding',
      title: 'WEDDING',
      label: 'Wedding',
      dateTime: '19th Feb • 8:00 PM',
      side: 'left',
    },
  ] as WeddingEvent[],
  venue: {
    name: 'Chandanvan Resort',
    address:
      'Sitaram Temple, near Jangli Hanuman Temple & Bapa, Palsana, Vijalpore, Gujarat 396475, India',
    lat: 21.01,
    lng: 72.93,
    osmEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=72.815%2C20.940%2C73.045%2C21.080&layer=mapnik&marker=21.0100%2C72.9300',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Chandanvan+Resort%2C+Sitaram+Temple%2C+near+Jangli+Hanuman+Temple+%26+Bapa%2C+Palsana%2C+Vijalpore%2C+Gujarat+396475%2C+India',
    travelNote:
      '45 minutes from Surat Airport (STV) • Near Jangli Hanuman Temple & Bapa Sitaram Temple, Palsana.',
  },
  invitation: {
    eyebrow: 'CORDIAL INVITATION',
    lead: 'Celebrations are set, music is ready, and our hearts await.',
    message:
      'With boundless joy in our hearts, together with our beloved families, we warmly invite you to grace our wedding celebrations at Chandanvan Resort, Gujarat. Bring your smiles, your blessings, and your finest energy as we step into forever together.',
    hosts: ['The Rania Family', 'The Modi Family'],
    signature: '— With Love, Vrunda & Swapneel',
  },
  instagram: {
    handle: 'the_vruneel_wedding',
    hashtag: '#TheVruneelWedding',
    url: 'https://www.instagram.com/the_vruneel_wedding?fqnt=bXFjYzJ2d2U3ejhs&utm_source=qr',
  },
  finale: {
    quote:
      'From the vibrant colors of Haldi to the quiet promise of seven steps taken together—thank you for walking beside us as our forever begins.',
    subNote: 'Kindly share your plans with us by 31st January, 2027',
  },
  rsvp: {
    spreadsheetId: '1-DSdgV_bBKLfPGRYBDoffrv9ur9KyY5Qo132Gpe6iMA',
    spreadsheetUrl:
      'https://docs.google.com/spreadsheets/d/1-DSdgV_bBKLfPGRYBDoffrv9ur9KyY5Qo132Gpe6iMA/edit?gid=0#gid=0',
    googleSheetWebAppUrl:
      (import.meta.env.VITE_RSVP_SHEET_URL as string | undefined) ||
      'https://script.google.com/macros/s/AKfycbxx-H0ygO8fq-NyT5Fq3WssVJ1n1Y5Q_Y3fMZi2okEmvvB9a8F8LlBR4lIir8iwWpWpvQ/exec',
  },
  bgm: {
    youtubeVideoId: 'M-dsSdYJ-cw',
    startSeconds: 20,
    endSeconds: 120,
    title: 'Madhaniya',
  },
  media: {
    introVideo: 'https://ananya-with-aarav-wedding.vercel.app/media/intro-gate.mp4',
    introPoster: '/media/intro-gate-closed.jpg',
    heroBoatVideo: 'https://ananya-with-aarav-wedding.vercel.app/media/hero-boat.mp4',
    heroBg: '/media/hero-bg.jpg',
    blushBg: '/media/blush-bg.jpg',
    blueBg: '/media/blue-bg.jpg',
    finaleBg: '/media/finale-bg.jpg',
    bgmVideo: '/media/bgm-ve-haaniyaan.mp4',
    musicTrack: '/media/wedding-music.mp3',
  },
} as const;
