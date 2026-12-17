import type { Theme } from '../hooks/useTheme'

export interface Palette {
  bg: string
  accent: string
  accent2: string
  metal: string
  particle: string
}

export const palettes: Record<Theme, Palette> = {
  dark: {
    bg: '#05070d',
    accent: '#22d3ee',
    accent2: '#8b5cf6',
    metal: '#0d1a36',
    particle: '#9ae9f7',
  },
  light: {
    bg: '#f3f6fb',
    accent: '#0e7490',
    accent2: '#6d28d9',
    metal: '#c7d4e8',
    particle: '#0e7490',
  },
}
