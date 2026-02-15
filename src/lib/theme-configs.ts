import type { ThemeConfig, ThemeName } from '../types'

export const themeConfigs: Record<Exclude<ThemeName, 'custom'>, ThemeConfig> = {
  pirate: {
    bg: '#1a0f0a',
    surface: '#2a1f15',
    primary: '#d4a953',
    primaryHover: '#c49a43',
    secondary: '#8b4513',
    accent: '#d4a953',
    text: '#f0e6d3',
    textMuted: '#a89880',
    border: '#3a2f25',
    fontFamily: "'Pirata One', cursive, serif",
  },
  valentine: {
    bg: '#1a0a14',
    surface: '#2a1520',
    primary: '#e91e63',
    primaryHover: '#c2185b',
    secondary: '#880e4f',
    accent: '#f48fb1',
    text: '#fce4ec',
    textMuted: '#c9829a',
    border: '#3a1f2f',
  },
  noir: {
    bg: '#0f0f0f',
    surface: '#1a1a1a',
    primary: '#c0c0c0',
    primaryHover: '#a0a0a0',
    secondary: '#404040',
    accent: '#e0e0e0',
    text: '#e8e8e8',
    textMuted: '#888888',
    border: '#2a2a2a',
    fontFamily: "'Courier New', monospace",
  },
  masquerade: {
    bg: '#0f0a1a',
    surface: '#1a1528',
    primary: '#9c27b0',
    primaryHover: '#7b1fa2',
    secondary: '#4a148c',
    accent: '#ce93d8',
    text: '#f3e5f5',
    textMuted: '#a080a8',
    border: '#2a1f3a',
  },
}

export function getThemeConfig(theme: ThemeName, customConfig?: ThemeConfig | null): ThemeConfig {
  if (theme === 'custom' && customConfig) return customConfig
  return themeConfigs[theme === 'custom' ? 'noir' : theme]
}
