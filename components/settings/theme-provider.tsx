'use client'

import { createContext, useCallback, useEffect, useState, type ReactNode, useContext } from 'react'
import {
  applyTheme,
  getStoredTheme,
  resolveTheme,
  saveTheme,
  type Theme,
} from '@/lib/theme'

export type { Theme }

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  resolvedTheme: 'light' | 'dark'
}

const ThemeContext = createContext<ThemeContextType | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('system')
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light')

  // After hydration, read the saved theme from localStorage and apply it
  useEffect(() => {
    const storedTheme = getStoredTheme()
    if (storedTheme) {
      setThemeState(storedTheme)
      applyTheme(storedTheme)
    }
  }, [])

  useEffect(() => {
    applyTheme(theme)
    setResolvedTheme(resolveTheme(theme))

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const handler = () => {
        applyTheme('system')
        setResolvedTheme(resolveTheme('system'))
      }
      mediaQuery.addEventListener('change', handler)
      return () => mediaQuery.removeEventListener('change', handler)
    }
  }, [theme])

  const setTheme = useCallback((next: Theme) => {
    saveTheme(next)
    setThemeState(next)
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
