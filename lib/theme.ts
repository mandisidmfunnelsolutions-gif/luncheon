export interface Household {
  id: string;
  label: string;
  members: string[];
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
  couple: {
    eventTitle: 'Lobola Celebration',
    dateDisplay: '24 April 2027',
    timeDisplay: '12:30 for 13:00',
    locationDisplay: '112 Summerset Estate, Bluehills, Midrand',
    themeDisplay: 'Bright Modern Traditional',
    hashtag: '#ThaboAndMoipone',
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
