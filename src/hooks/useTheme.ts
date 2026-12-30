import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const KEY = 'ga-theme'
const listeners = new Set<() => void>()

/** The visitor's own choice if they made one (index.html sets data-theme from it), otherwise their system setting. */
function read(): Theme {
  const chosen = document.documentElement.dataset.theme
  if (chosen === 'light' || chosen === 'dark') return chosen
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function subscribe(fn: () => void) {
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  listeners.add(fn)
  mq.addEventListener('change', fn)
  return () => {
    listeners.delete(fn)
    mq.removeEventListener('change', fn)
  }
}

function toggle() {
  const next = read() === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  try {
    localStorage.setItem(KEY, next)
  } catch {
    // storage unavailable: the choice lasts for this visit
  }
  listeners.forEach((fn) => fn())
}

export function useTheme() {
  return { theme: useSyncExternalStore(subscribe, read, () => 'light' as Theme), toggle }
}
