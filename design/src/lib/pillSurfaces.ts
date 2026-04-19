export interface PillSurface {
  id: string;
  name: string;
  badge: string;
  description: string;
  background: string;
  solid: string;
  border: string;
  shadow: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
}

export const DEFAULT_PILL_SURFACE_ID = 'frost';

export const pillSurfaces: PillSurface[] = [
  {
    id: 'midnight',
    name: 'Midnight Glass',
    badge: 'Default',
    description: 'Darker glass for focus-heavy dictation and ambient pulses.',
    background: 'linear-gradient(135deg, rgba(8, 16, 28, 0.8), rgba(9, 14, 24, 0.7))',
    solid: 'rgba(8, 14, 24, 0.88)',
    border: 'rgba(255, 255, 255, 0.08)',
    shadow: '0 16px 34px rgba(3, 8, 17, 0.22)',
    textPrimary: '#f8fafc',
    textSecondary: 'rgba(241, 245, 249, 0.78)',
    textTertiary: 'rgba(241, 245, 249, 0.5)',
  },
  {
    id: 'frost',
    name: 'Frost Light',
    badge: 'Light',
    description: 'Brighter, whiter glass with dark type for a cleaner desktop feel.',
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.58))',
    solid: 'rgba(248, 250, 253, 0.9)',
    border: 'rgba(255, 255, 255, 0.62)',
    shadow: '0 16px 36px rgba(148, 163, 184, 0.18)',
    textPrimary: '#111827',
    textSecondary: 'rgba(17, 24, 39, 0.72)',
    textTertiary: 'rgba(17, 24, 39, 0.46)',
  },
  {
    id: 'mist',
    name: 'Mist Glass',
    badge: 'Glass',
    description: 'More transparent glass that lets the desktop breathe through.',
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0.14))',
    solid: 'rgba(255, 255, 255, 0.28)',
    border: 'rgba(255, 255, 255, 0.24)',
    shadow: '0 16px 34px rgba(15, 23, 42, 0.14)',
    textPrimary: '#f8fafc',
    textSecondary: 'rgba(248, 250, 252, 0.78)',
    textTertiary: 'rgba(248, 250, 252, 0.5)',
  },
];

export function getPillSurface(id: string): PillSurface {
  return pillSurfaces.find((surface) => surface.id === id) ?? pillSurfaces[0];
}

export function pillSurfaceVars(surface: PillSurface): string {
  return [
    `--pill-surface-bg:${surface.background}`,
    `--pill-surface-border:${surface.border}`,
    `--pill-surface-shadow:${surface.shadow}`,
    `--pill-text-primary:${surface.textPrimary}`,
    `--pill-text-secondary:${surface.textSecondary}`,
    `--pill-text-tertiary:${surface.textTertiary}`,
    `--claude-surface-bg:${surface.solid}`,
    `--claude-surface-border:${surface.border}`,
    `--claude-surface-shadow:${surface.shadow}`,
    `--claude-text-primary:${surface.textPrimary}`,
    `--claude-text-secondary:${surface.textSecondary}`,
    `--claude-text-tertiary:${surface.textTertiary}`,
  ].join(';');
}
