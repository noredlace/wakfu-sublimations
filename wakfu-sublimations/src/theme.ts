import { useEffect, useState } from 'react'

export type ThemeMode = 'dark' | 'light'

// Keep in sync with the inline script in index.html, which applies the saved theme before first paint
export const THEME_STORAGE_KEY = 'wakfu-sublimations-theme'

export const CARBON_THEMES = {
  dark: 'g100',
  light: 'white',
} as const

const DEFAULT_THEME: ThemeMode = 'dark'

export function getStoredTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'dark' || stored === 'light') return stored
  } catch {
    // localStorage can be unavailable (e.g. blocked storage); fall back to the default
  }
  return DEFAULT_THEME
}

export function applyTheme(mode: ThemeMode) {
  const root = document.documentElement
  for (const theme of Object.values(CARBON_THEMES)) {
    root.classList.remove(`cds--${theme}`)
  }
  root.classList.add(`cds--${CARBON_THEMES[mode]}`)
}

export function useThemeMode(): [ThemeMode, () => void] {
  const [mode, setMode] = useState<ThemeMode>(getStoredTheme)

  useEffect(() => {
    applyTheme(mode)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode)
    } catch {
      // Ignore: the theme still applies for this visit
    }
  }, [mode])

  const toggle = () => setMode(current => (current === 'dark' ? 'light' : 'dark'))
  return [mode, toggle]
}
