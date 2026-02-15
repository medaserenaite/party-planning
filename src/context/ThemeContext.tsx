import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { getThemeConfig } from '../lib/theme-configs'
import type { ThemeConfig, ThemeName } from '../types'

interface ThemeState {
  theme: ThemeName
  config: ThemeConfig
}

const ThemeContext = createContext<ThemeState | undefined>(undefined)

interface ThemeProviderProps {
  theme: ThemeName
  customConfig?: ThemeConfig | null
  children: ReactNode
}

export function ThemeProvider({ theme, customConfig, children }: ThemeProviderProps) {
  const config = getThemeConfig(theme, customConfig)

  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--theme-bg', config.bg)
    root.style.setProperty('--theme-surface', config.surface)
    root.style.setProperty('--theme-primary', config.primary)
    root.style.setProperty('--theme-primary-hover', config.primaryHover)
    root.style.setProperty('--theme-secondary', config.secondary)
    root.style.setProperty('--theme-accent', config.accent)
    root.style.setProperty('--theme-text', config.text)
    root.style.setProperty('--theme-text-muted', config.textMuted)
    root.style.setProperty('--theme-border', config.border)

    if (config.fontFamily) {
      root.style.setProperty('--theme-font', config.fontFamily)
    }

    return () => {
      // Reset to defaults on unmount
      const props = ['--theme-bg', '--theme-surface', '--theme-primary', '--theme-primary-hover',
        '--theme-secondary', '--theme-accent', '--theme-text', '--theme-text-muted',
        '--theme-border', '--theme-font']
      props.forEach(p => root.style.removeProperty(p))
    }
  }, [config])

  return (
    <ThemeContext.Provider value={{ theme, config }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
