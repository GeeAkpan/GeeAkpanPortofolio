import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { href } from '../data/seo'
import { profile } from '../data/content'
import { useTheme } from '../hooks/useTheme'
import { still } from '../home/motion'
import { Wordmark } from './Wordmark'

type Item = { id: string; label: string; from: string; to: string; icon: ReactNode }

// Each pill blends its role's colour into a neighbour's. Icons are from Lucide.
const items: Item[] = [
  { id: 'growth', label: 'Growth', from: 'growth', to: 'engineering', icon: <path d="M22 7 13.5 15.5l-5-5L2 17M16 7h6v6" /> },
  { id: 'product', label: 'Product', from: 'product', to: 'community', icon: <path d="M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8" /> },
  { id: 'community', label: 'Community', from: 'community', to: 'devrel', icon: <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /> },
  { id: 'devrel', label: 'DevRel', from: 'devrel', to: 'growth', icon: <path d="m3 11 18-5v12L3 14v-3ZM11.6 16.8a3 3 0 1 1-5.8-1.6" /> },
  { id: 'engineering', label: 'Engineering', from: 'engineering', to: 'product', icon: <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" /> },
  { id: 'writing', label: 'Writing', from: 'growth', to: 'devrel', icon: <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /> },
  { id: 'memories', label: 'Memories', from: 'community', to: 'product', icon: <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM21 15l-3.1-3.1a2 2 0 0 0-2.8 0L6 21" /> },
]

/**
 * Icon pills that open to show their name, after the 21st.dev Gradient Menu. In the header on laptops, in a bar at the
 * bottom of the screen on phones and tablets. The current page stays open.
 */
function Nav({ route }: { route: string }) {
  const nav = useRef<HTMLElement>(null)

  // Touch screens have no hover, so once per visit each pill opens in turn to say its name.
  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches || still()) return
    try {
      if (sessionStorage.getItem('nav-seen')) return
      sessionStorage.setItem('nav-seen', '1')
    } catch {
      return
    }
    const links = [...nav.current!.querySelectorAll('a')]
    const timers = links.flatMap((a, i) => [
      window.setTimeout(() => a.classList.add('is-open'), 1400 + i * 420),
      window.setTimeout(() => a.classList.remove('is-open'), 1400 + (i + 1) * 420),
    ])
    return () => {
      timers.forEach(clearTimeout)
      links.forEach((a) => a.classList.remove('is-open'))
    }
  }, [])

  return (
    <nav className="gm" aria-label="Main" ref={nav}>
      {items.map((l) => (
        <a key={l.id} href={href(l.id)} aria-current={route === l.id ? 'page' : undefined} style={{ '--from': `var(--${l.from})`, '--to': `var(--${l.to})` } as CSSProperties}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {l.icon}
          </svg>
          <span>{l.label}</span>
        </a>
      ))}
    </nav>
  )
}

export function Header({ route }: { route: string }) {
  const { theme, toggle } = useTheme()
  return (
    <header className="hd">
      <div className="wrap hd__in">
        <a className="hd__logo" href={href('overview')} aria-label={`${profile.first} ${profile.last}, home`}>
          <Wordmark />
        </a>
        <Nav route={route} />
        <a className="btn btn--ink" href={href('book')} aria-current={route === 'book' ? 'page' : undefined}>
          Book a call
        </a>
        <button type="button" className="btn btn--soft hd__theme" onClick={toggle} aria-label="Dark mode" aria-pressed={theme === 'dark'}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="8" />
            <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  )
}
