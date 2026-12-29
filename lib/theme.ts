export interface Household {
  id: string;
  label: string;
  members: string[];
}

export interface SeatingTable {
  table: number;
  name: string;
  guests: string[];
}

export interface DressSwatch {
  name: string;
  hex: string;
  note: string;
}

export interface RegistryOption {
  title: string;
  subtitle: string;
  detail: string;
  actionLabel: string;
  href?: string;
}

export const THEME_CONFIG = {
  themeId: 'bright-modern-traditional',
  couple: {
    groom: 'Thabo',
    bride: 'Moipone',
    hashtag: '#ThaboAndMoipone',
    eventTitle: 'Lobola Celebration',
    dateDisplay: '24 April 2027',
    timeDisplay: '12:30 for 13:00',
    locationDisplay: '112 Summerset Estate, Bluehills, Midrand',
    themeDisplay: 'Bright Modern Traditional',
  },
  palette: {
    ivory: '#FAF4EC',
    champagne: '#EFE3D4',
    oxblood: '#4A1827',
    raspberry: '#A8263D',
    fuchsia: '#D6378A',
    coral: '#EE6B6E',
    tangerine: '#E8742A',
    peach: '#F4A47E',
    apricot: '#F7CDB5',
    brass: '#C69C53',
    indigo: '#3F556B',
    heritageGreen: '#5E7438',
    marigold: '#E6A825',
    obsidian: '#1A1615',
  },
} as const;

export const HOUSEHOLDS: Record<string, Household> = {
  'nomsa-sipho': {
    id: 'nomsa-sipho',
    label: 'Nomsa & Sipho',
    members: ['Nomsa Dlamini', 'Sipho Dlamini'],
  },
  'makhadzi-family': {
    id: 'makhadzi-family',
    label: 'The Makhadzi Family',
    members: ['Tshilidzi Makhadzi', 'Vhuhwavho Makhadzi', 'Rofhiwa Makhadzi'],
  },
  lerato: {
    id: 'lerato',
    label: 'Lerato Mahlangu',
    members: ['Lerato Mahlangu'],
  },
  default: {
    id: 'default',
    label: 'Dearest Family & Friends',
    members: ['Primary Guest', 'Partner / Plus One'],
  },
};

export const DRESS_SWATCHES: DressSwatch[] = [
  {
    name: 'Raspberry Dahlia',
    hex: '#A8263D',
    note: 'Rich berry silk, structured tailoring, or modern traditional accents that glow in afternoon light.',
  },
  {
    name: 'Orchid Fuchsia',
    hex: '#D6378A',
    note: 'Joyful statement dresses, headwraps, and vibrant contemporary prints.',
  },
  {
    name: 'Coral Charm',
    hex: '#EE6B6E',
    note: 'Effortless afternoon garden elegance in flowing silhouettes or crisp linen.',
  },
  {
    name: 'Tangerine',
    hex: '#E8742A',
    note: 'Bold celebratory warmth that pairs beautifully with burnished gold jewelry.',
  },
  {
    name: 'Marigold Gold',
    hex: '#E6A825',
    note: 'Sunlit celebratory yellow for statement pieces, ties, or traditional beadwork.',
  },
  {
    name: 'Burnished Brass',
    hex: '#C69C53',
    note: 'Warm metallic gold & brass accents, cufflinks, and timeless neutral tones.',
  },
  {
    name: 'Slate Indigo',
    hex: '#3F556B',
    note: 'A refined cool contrast for tailored suits, pocket squares, and evening wraps.',
  },
];

export const REGISTRY_OPTIONS: RegistryOption[] = [
  {
    title: 'Home & Kitchen Wishlist',
    subtitle: 'Curated Essentials',
    detail: 'Pieces to help us build a warm, welcoming home together.',
    actionLabel: 'Request Wishlist Link',
  },
  {
    title: 'Honeymoon & Future Fund',
    subtitle: 'Experiences & Memories',
    detail: 'Contribute toward our first chapter together after the celebrations.',
    actionLabel: 'Send via WhatsApp',
  },
  {
    title: 'On-the-Day Blessing',
    subtitle: 'In Person',
    detail: 'A card box will be available at 112 Summerset Estate on the day.',
    actionLabel: 'View Venue Details',
    href: '#details',
  },
];

export const SEATING_TABLES: SeatingTable[] = [
  {
    table: 1,
    name: 'Table 1',
    guests: ['Nomsa Dlamini', 'Sipho Dlamini', 'Gogo Mahlangu', 'Kabelo Mokoena'],
  },
  {
    table: 2,
    name: 'Table 2',
    guests: ['Tshilidzi Makhadzi', 'Vhuhwavho Makhadzi', 'Rofhiwa Makhadzi', 'Ndivhuwo Netshivhuyu'],
  },
  {
    table: 3,
    name: 'Table 3',
    guests: ['Bongani Skosana', 'Zanele Skosana', 'Pfarelo Mudau', 'Tendani Mudau'],
  },
  {
    table: 4,
    name: 'Table 4',
    guests: ['Lerato Mahlangu', 'Busisiwe Mabena', 'Thandiwe Masango', 'Sibusiso Masango'],
  },
  {
    table: 5,
    name: 'Table 5',
    guests: ['Mulalo Ramaphosa', 'Zwivhuya Nemavhola', 'Khathutshelo Phadziri'],
  },
  {
    table: 6,
    name: 'Table 6',
    guests: ['Ayanda Khumalo', 'Tshepo Molefe', 'Karabo Molefe', 'Naledi Nkosi'],
  },
];
