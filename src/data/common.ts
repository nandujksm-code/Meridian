export type Access = 'free' | 'limited' | 'subscription';

export type Region =
  | 'North America'
  | 'Latin America'
  | 'Europe'
  | 'Middle East'
  | 'Africa'
  | 'Asia'
  | 'Oceania'
  | 'International';

export interface SubLink {
  label: string;
  url: string;
}

export interface Outlet {
  id: string;
  name: string;
  /** ISO 3166-1 alpha-2 of where the publisher is based, or 'INT' for international */
  country: string;
  /** ISO 639-1 language code of the linked page */
  lang: string;
  access: Access;
  /** Tab-specific type key (see each tab's typeLabels) */
  type: string;
  /** Main link */
  url: string;
  /** Extra deep links shown as chips (Arts: Collection, Learn, Stories…) */
  links?: SubLink[];
  /** Tab-specific focus tags (Arts: period / tradition) */
  focus?: string[];
  /** Arts: public-domain / CC0 images can be downloaded free */
  openAccess?: boolean;
  /** Short personal note shown on the card */
  note?: string;
}

export const ACCESS_ORDER: Access[] = ['free', 'limited', 'subscription'];

export const ACCESS_LABEL: Record<Access, string> = {
  free: 'Free',
  limited: 'Free with limits',
  subscription: 'Subscription',
};

export const LANGUAGE_LABEL: Record<string, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  pt: 'Portuguese',
  nl: 'Dutch',
  sv: 'Swedish',
  no: 'Norwegian',
  da: 'Danish',
  fi: 'Finnish',
  pl: 'Polish',
  cs: 'Czech',
  el: 'Greek',
  tr: 'Turkish',
  ja: 'Japanese',
  zh: 'Chinese',
  ko: 'Korean',
  ar: 'Arabic',
  he: 'Hebrew',
  hi: 'Hindi',
  id: 'Indonesian',
};

export const COUNTRIES: Record<string, { name: string; region: Region }> = {
  US: { name: 'United States', region: 'North America' },
  CA: { name: 'Canada', region: 'North America' },
  MX: { name: 'Mexico', region: 'Latin America' },
  AR: { name: 'Argentina', region: 'Latin America' },
  BR: { name: 'Brazil', region: 'Latin America' },
  CL: { name: 'Chile', region: 'Latin America' },
  CO: { name: 'Colombia', region: 'Latin America' },
  PE: { name: 'Peru', region: 'Latin America' },
  GB: { name: 'United Kingdom', region: 'Europe' },
  IE: { name: 'Ireland', region: 'Europe' },
  DE: { name: 'Germany', region: 'Europe' },
  FR: { name: 'France', region: 'Europe' },
  ES: { name: 'Spain', region: 'Europe' },
  IT: { name: 'Italy', region: 'Europe' },
  VA: { name: 'Vatican City', region: 'Europe' },
  NL: { name: 'Netherlands', region: 'Europe' },
  CH: { name: 'Switzerland', region: 'Europe' },
  AT: { name: 'Austria', region: 'Europe' },
  PT: { name: 'Portugal', region: 'Europe' },
  SE: { name: 'Sweden', region: 'Europe' },
  NO: { name: 'Norway', region: 'Europe' },
  DK: { name: 'Denmark', region: 'Europe' },
  FI: { name: 'Finland', region: 'Europe' },
  PL: { name: 'Poland', region: 'Europe' },
  CZ: { name: 'Czechia', region: 'Europe' },
  BE: { name: 'Belgium', region: 'Europe' },
  GR: { name: 'Greece', region: 'Europe' },
  TR: { name: 'Türkiye', region: 'Europe' },
  IL: { name: 'Israel', region: 'Middle East' },
  AE: { name: 'United Arab Emirates', region: 'Middle East' },
  QA: { name: 'Qatar', region: 'Middle East' },
  SA: { name: 'Saudi Arabia', region: 'Middle East' },
  EG: { name: 'Egypt', region: 'Africa' },
  MA: { name: 'Morocco', region: 'Africa' },
  GH: { name: 'Ghana', region: 'Africa' },
  ZA: { name: 'South Africa', region: 'Africa' },
  NG: { name: 'Nigeria', region: 'Africa' },
  KE: { name: 'Kenya', region: 'Africa' },
  SN: { name: 'Senegal', region: 'Africa' },
  IN: { name: 'India', region: 'Asia' },
  PK: { name: 'Pakistan', region: 'Asia' },
  BD: { name: 'Bangladesh', region: 'Asia' },
  JP: { name: 'Japan', region: 'Asia' },
  CN: { name: 'China', region: 'Asia' },
  TW: { name: 'Taiwan', region: 'Asia' },
  TH: { name: 'Thailand', region: 'Asia' },
  PH: { name: 'Philippines', region: 'Asia' },
  VN: { name: 'Vietnam', region: 'Asia' },
  SG: { name: 'Singapore', region: 'Asia' },
  MY: { name: 'Malaysia', region: 'Asia' },
  ID: { name: 'Indonesia', region: 'Asia' },
  HK: { name: 'Hong Kong', region: 'Asia' },
  KR: { name: 'South Korea', region: 'Asia' },
  AU: { name: 'Australia', region: 'Oceania' },
  NZ: { name: 'New Zealand', region: 'Oceania' },
  INT: { name: 'International', region: 'International' },
};

export const REGION_ORDER: Region[] = [
  'North America',
  'Europe',
  'Asia',
  'Oceania',
  'Latin America',
  'Middle East',
  'Africa',
  'International',
];

export const regionOf = (code: string): Region => COUNTRIES[code]?.region ?? 'International';
export const countryName = (code: string) => COUNTRIES[code]?.name ?? code;

export const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
