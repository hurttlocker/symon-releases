export type OrbThemeTier = 'official' | 'alpha';

export interface OrbTheme {
  id: string;
  name: string;
  tier: OrbThemeTier;
  description: string;
  baseColor: string;
  accentColor: string;
  valleyColor: string;
  peakColor: string;
  glowColor: string;
  opacity: number;
}

export const DEFAULT_ORB_THEME_ID = 'official-blue';
export const DEFAULT_LOCK_OFFICIAL_ACTIVE_ORB = true;

export const orbThemes: OrbTheme[] = [
  {
    id: 'official-blue',
    name: 'Official Blue',
    tier: 'official',
    description: 'The canonical Symon look. Premium, default, and fully locked as the main identity.',
    baseColor: '#4058FF',
    accentColor: '#67A1FF',
    valleyColor: '#1825B6',
    peakColor: '#C8D3FF',
    glowColor: '#4058FF',
    opacity: 1,
  },
  {
    id: 'glass-mint',
    name: 'Glass Mint',
    tier: 'alpha',
    description: 'Cool aqua glass with a cleaner, softer halo.',
    baseColor: '#58D7D0',
    accentColor: '#A0FFF1',
    valleyColor: '#1C8481',
    peakColor: '#E8FFF9',
    glowColor: '#7BE7D5',
    opacity: 0.9,
  },
  {
    id: 'sunset-coral',
    name: 'Sunset Coral',
    tier: 'alpha',
    description: 'Warm coral and amber energy with a softer translucent body.',
    baseColor: '#FF8B92',
    accentColor: '#FFB38B',
    valleyColor: '#FF617D',
    peakColor: '#FFD66B',
    glowColor: '#FF9B86',
    opacity: 0.92,
  },
  {
    id: 'lilac-fog',
    name: 'Lilac Fog',
    tier: 'alpha',
    description: 'Muted violet haze with a more atmospheric edge.',
    baseColor: '#B7A7FF',
    accentColor: '#E1C8FF',
    valleyColor: '#6F63DA',
    peakColor: '#F1EBFF',
    glowColor: '#D5C9FF',
    opacity: 0.84,
  },
  {
    id: 'candy-mesh',
    name: 'Candy Mesh',
    tier: 'alpha',
    description: 'A brighter mesh-gradient direction inspired by layered translucent blobs.',
    baseColor: '#66C1FF',
    accentColor: '#FF92D2',
    valleyColor: '#9B2BFF',
    peakColor: '#B6FFD4',
    glowColor: '#FF9FD1',
    opacity: 0.86,
  },
  {
    id: 'ghost-clear',
    name: 'Ghost Clear',
    tier: 'alpha',
    description: 'A lighter almost-glass read with the core orb still intact.',
    baseColor: '#C6D8FF',
    accentColor: '#E9F4FF',
    valleyColor: '#87A9F7',
    peakColor: '#FFFFFF',
    glowColor: '#E7EEFF',
    opacity: 0.64,
  },
];

export function getOrbTheme(themeId?: string | null): OrbTheme {
  return orbThemes.find((theme) => theme.id === themeId) ?? orbThemes[0];
}

export function isOfficialOrbTheme(themeId?: string | null): boolean {
  return getOrbTheme(themeId).tier === 'official';
}
