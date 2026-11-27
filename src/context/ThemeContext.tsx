import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {AccentPreset, ThemeMode} from '../types/portfolio'

interface ThemeContextValue {
  theme: ThemeMode
  accent: AccentPreset
  isDarkMode: boolean
  toggleTheme: () => void
  setTheme: (mode: ThemeMode) => void
  setAccent: (preset: AccentPreset) => void
}

const THEME_STORAGE_KEY = 'pk_portfolio_theme'
const ACCENT_STORAGE_KEY = 'pk_portfolio_accent'

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  accent: 'aqua',
  isDarkMode: true,
  toggleTheme: () => {},
  setTheme: () => {},
  setAccent: () => {},
})

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark'
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage errors
  }
  return 'dark'
}

function getInitialAccent(): AccentPreset {
  if (typeof window === 'undefined') return 'aqua'
  try {
    const saved = window.localStorage.getItem(ACCENT_STORAGE_KEY)
    if (
      saved === 'aqua' ||
      saved === 'cobalt' ||
      saved === 'amber' ||
      saved === 'emerald'
    ) {
      return saved
    }
  } catch {
    // Ignore storage errors
  }
  return 'aqua'
}

export function ThemeProvider({children}: {children: React.ReactNode}) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme)
  const [accent, setAccentState] = useState<AccentPreset>(getInitialAccent)

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('dark', 'light')
    root.classList.add(theme)

    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        theme === 'dark' ? '#080A10' : '#F6F7FA',
      )
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent)
    try {
      window.localStorage.setItem(ACCENT_STORAGE_KEY, accent)
    } catch {
      // Ignore storage errors
    }
  }, [accent])

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState(prev => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const setAccent = useCallback((preset: AccentPreset) => {
    setAccentState(preset)
  }, [])

  const value = useMemo(
    () => ({
      theme,
      accent,
      isDarkMode: theme === 'dark',
      toggleTheme,
      setTheme,
      setAccent,
    }),
    [theme, accent, toggleTheme, setTheme, setAccent],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
