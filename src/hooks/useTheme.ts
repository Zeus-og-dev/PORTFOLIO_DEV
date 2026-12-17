import { useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const listeners = new Set<() => void>()

function getTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

export function setTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'light' ? '#f3f6fb' : '#05070d')
  try {
    localStorage.setItem('theme', theme)
  } catch {
    /* storage may be unavailable (private mode) – theme still applies for the session */
  }
  listeners.forEach((fn) => fn())
}

export function useTheme(): [Theme, () => void] {
  const theme = useSyncExternalStore(
    (fn) => {
      listeners.add(fn)
      return () => {
        listeners.delete(fn)
      }
    },
    getTheme,
    () => 'dark' as Theme,
  )
  return [theme, () => setTheme(theme === 'dark' ? 'light' : 'dark')]
}
