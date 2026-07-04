import type { GradientOrientation } from './layout';

export interface Theme {
  id: string;
  name: string; // Persian display name
  // Colors accept an optional 8th/4th hex alpha pair (#RRGGBBAA) — the library
  // converts it to Android #AARRGGBB, so translucent values show the wallpaper.
  gradientFrom: `#${string}`;
  gradientTo: `#${string}`;
  orientation: GradientOrientation;
  textPrimary: `#${string}`;
  textSecondary: `#${string}`;
  textMuted: `#${string}`;
  accent: `#${string}`; // used when the user turns off weather-based accent
  divider: `#${string}`; // include an alpha suffix, e.g. #FFFFFF14
  /** Two colors used to render the swatch in the picker. */
  swatch: [`#${string}`, `#${string}`];
  /** true for light themes — flips the weather icon/text contrast expectations. */
  light?: boolean;
  /** Frosted-glass surface: translucent background + hairline border. */
  glass?: boolean;
  borderColor?: `#${string}`;
  borderWidth?: number;
}

export const THEMES: Theme[] = [
  {
    id: 'midnight',
    name: 'نیمه‌شب',
    gradientFrom: '#13203B',
    gradientTo: '#0A1120',
    orientation: 'TL_BR',
    textPrimary: '#FFFFFF',
    textSecondary: '#CBD5E1',
    textMuted: '#64748B',
    accent: '#38BDF8',
    divider: '#FFFFFF14',
    swatch: ['#13203B', '#0A1120'],
  },
  {
    id: 'ocean',
    name: 'اقیانوس',
    gradientFrom: '#0E4166',
    gradientTo: '#062033',
    orientation: 'TL_BR',
    textPrimary: '#F0F9FF',
    textSecondary: '#BAE6FD',
    textMuted: '#5B90AE',
    accent: '#38BDF8',
    divider: '#FFFFFF1A',
    swatch: ['#0E4166', '#062033'],
  },
  {
    id: 'sunset',
    name: 'غروب',
    gradientFrom: '#4A1D3F',
    gradientTo: '#1A0B26',
    orientation: 'TL_BR',
    textPrimary: '#FFF1F2',
    textSecondary: '#FBCFE8',
    textMuted: '#9D6B8E',
    accent: '#FB7185',
    divider: '#FFFFFF1A',
    swatch: ['#F97316', '#4A1D3F'],
  },
  {
    id: 'emerald',
    name: 'زمرد',
    gradientFrom: '#0B3D2E',
    gradientTo: '#04160F',
    orientation: 'TL_BR',
    textPrimary: '#ECFDF5',
    textSecondary: '#A7F3D0',
    textMuted: '#4F7D68',
    accent: '#34D399',
    divider: '#FFFFFF1A',
    swatch: ['#0B3D2E', '#04160F'],
  },
  {
    id: 'graphite',
    name: 'گرافیت',
    gradientFrom: '#2A2A2E',
    gradientTo: '#141416',
    orientation: 'TL_BR',
    textPrimary: '#FFFFFF',
    textSecondary: '#D4D4D8',
    textMuted: '#71717A',
    accent: '#A78BFA',
    divider: '#FFFFFF14',
    swatch: ['#2A2A2E', '#141416'],
  },
  {
    id: 'paper',
    name: 'کاغذ',
    gradientFrom: '#FFFFFF',
    gradientTo: '#EEF2F6',
    orientation: 'TL_BR',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
    accent: '#2563EB',
    divider: '#0F172A14',
    swatch: ['#FFFFFF', '#E2E8F0'],
    light: true,
  },
  {
    // Frosted dark glass — translucent so the wallpaper shows through. Alpha is
    // the last hex pair (#RRGGBBAA): B3 ≈ 70%, A6 ≈ 65%.
    id: 'glass-dark',
    name: 'شیشه‌ای تیره',
    gradientFrom: '#1E293BB3',
    gradientTo: '#0B1220A6',
    orientation: 'TL_BR',
    textPrimary: '#FFFFFF',
    textSecondary: '#E2E8F0',
    textMuted: '#B2BDCD',
    accent: '#7DD3FC',
    divider: '#FFFFFF24',
    swatch: ['#1E293BCC', '#0B1220AA'],
    glass: true,
    borderColor: '#FFFFFF33',
    borderWidth: 1,
  },
  {
    // Frosted light glass.
    id: 'glass-light',
    name: 'شیشه‌ای روشن',
    gradientFrom: '#FFFFFFC2',
    gradientTo: '#E8EEF7A6',
    orientation: 'TL_BR',
    textPrimary: '#0F172A',
    textSecondary: '#334155',
    textMuted: '#5B6675',
    accent: '#2563EB',
    divider: '#0F172A24',
    swatch: ['#FFFFFFCC', '#DCE5F2AA'],
    glass: true,
    light: true,
    borderColor: '#FFFFFF80',
    borderWidth: 1,
  },
];

export const DEFAULT_THEME_ID = 'midnight';

export function getTheme(themeId: string): Theme {
  return THEMES.find((t) => t.id === themeId) ?? THEMES[0];
}
