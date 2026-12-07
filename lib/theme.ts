export interface Household {
  id: string;
  label: string;
  members: string[];
}

export interface SeatingTable {
  table: number;
  name: string;
  shortLabel: string;
  x: number;
  y: number;
  guests: string[];
}

export interface DressSwatch {
  name: string;
  hex: string;
  note: string;
}

export const THEME_CONFIG = {
  themeId: 'sunset-botanical-ndebele-venda',
  couple: {
    groom: 'Thabo',
    bride: 'Moipone',
    groomHeritage: 'VhaVenda',
    brideHeritage: 'AmaNdebele',
    hashtag: '#ThaboAndMoipone',
    eventTitle: 'Engagement Luncheon',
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
    chartreuse: '#A9B04A',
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

export const DIETARY_OPTIONS = [
  'No Restrictions',
  'Vegetarian',
  'Vegan',
  'Halal',
  'Gluten-Free',
  'Nut / Dairy Allergy',
] as const;

export const DRESS_SWATCHES: DressSwatch[] = [
  {
    name: 'Raspberry Dahlia',
    hex: '#A8263D',
    note: 'Raspberry Dahlia (#A8263D) — Rich berry silk, structured tailoring, or beaded accents that shine in golden-hour photos.',
  },
  {
    name: 'Orchid Fuchsia',
    hex: '#D6378A',
    note: 'Orchid Fuchsia (#D6378A) — Joyful statement dresses, headwraps, or vibrant Minwenda stripe pairings.',
  },
  {
    name: 'Coral Charm',
    hex: '#EE6B6E',
    note: 'Coral Charm (#EE6B6E) — Effortless afternoon garden romance in linen, chiffon, or satin.',
  },
  {
    name: 'Tangerine',
    hex: '#E8742A',
    note: 'Tangerine Sunset (#E8742A) — Bold celebratory warmth that pairs beautifully with burnished brass jewelry.',
  },
  {
    name: 'Garden Peach',
    hex: '#F4A47E',
    note: 'Garden Rose Peach (#F4A47E) — Soft, airy sunset tones ideal for daytime luncheon elegance.',
  },
  {
    name: 'Burnished Brass',
    hex: '#C69C53',
    note: 'Idzilla Burnished Brass (#C69C53) — Metallic gold/brass jewelry, cufflinks, and warm neutral accents.',
  },
  {
    name: 'Slate Indigo',
    hex: '#3F556B',
    note: 'Woven Slate Indigo (#3F556B) — A refined cool contrast for suits, pocket squares, and classic tailoring.',
  },
];

export const SEATING_TABLES: SeatingTable[] = [
  {
    table: 1,
    name: 'Table 1 · Idzilla',
    shortLabel: 'IDZILLA',
    x: 105,
    y: 130,
    guests: ['Nomsa Dlamini', 'Sipho Dlamini', 'Gogo Mahlangu', 'Kabelo Mokoena'],
  },
  {
    table: 2,
    name: 'Table 2 · Mufaro',
    shortLabel: 'MUFARO',
    x: 260,
    y: 130,
    guests: ['Tshilidzi Makhadzi', 'Vhuhwavho Makhadzi', 'Rofhiwa Makhadzi', 'Ndivhuwo Netshivhuyu'],
  },
  {
    table: 3,
    name: 'Table 3 · Marula',
    shortLabel: 'MARULA',
    x: 415,
    y: 130,
    guests: ['Bongani Skosana', 'Zanele Skosana', 'Pfarelo Mudau', 'Tendani Mudau'],
  },
  {
    table: 4,
    name: 'Table 4 · Ijogolo',
    shortLabel: 'IJOGOLO',
    x: 105,
    y: 248,
    guests: ['Lerato Mahlangu', 'Busisiwe Mabena', 'Thandiwe Masango', 'Sibusiso Masango'],
  },
  {
    table: 5,
    name: 'Table 5 · Tshikona',
    shortLabel: 'TSHIKONA',
    x: 260,
    y: 248,
    guests: ['Mulalo Ramaphosa', 'Zwivhuya Nemavhola', 'Khathutshelo Phadziri'],
  },
  {
    table: 6,
    name: 'Table 6 · Sunset Garden',
    shortLabel: 'SUNSET',
    x: 415,
    y: 248,
    guests: ['Ayanda Khumalo', 'Tshepo Molefe', 'Karabo Molefe', 'Naledi Nkosi'],
  },
];
