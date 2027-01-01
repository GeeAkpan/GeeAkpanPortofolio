import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { href } from '../data/seo'
import { profile } from '../data/content'
import { highlights, type RoleId } from '../data/home'
import { roles } from '../data/roles'
import { useTheme } from '../hooks/useTheme'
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
  { id: 'speaking', label: 'Speaking', from: 'product', to: 'engineering', icon: <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3ZM19 10v2a7 7 0 0 1-14 0v-2M12 19v3M8 22h8" /> },
  { id: 'games', label: 'Games', from: 'engineering', to: 'growth', icon: <path d="M6 11h4M8 9v4M15 12h.01M18 10h.01M17.32 5H6.68a4 4 0 0 0-3.98 3.59C2.6 9.42 2 14.46 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.41-1.41A2 2 0 0 1 9.83 16h4.34a2 2 0 0 1 1.42.59L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.54-.6-6.58-.7-7.41A4 4 0 0 0 17.32 5Z" /> },
]

/** Laptops: icon pills that open to show their name, after the 21st.dev Gradient Menu. The current page stays open. */
function Nav({ route }: { route: string }) {
  return (
    <nav className="gm" aria-label="Main">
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

const themeIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="8" />
    <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
  </svg>
)

/** Phones and tablets: a full-screen menu, one band per role in its own colour. */
function Menu({ route, theme, toggle }: { route: string; theme: string; toggle: () => void }) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const behind = document.querySelectorAll<HTMLElement>('main, .ft')
    behind.forEach((el) => (el.inert = true))
    document.documentElement.classList.add('is-menu')
    const wide = window.matchMedia('(min-width: 1101px)')
    const close = () => setOpen(false)
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      close()
      button.current?.focus()
    }
    wide.addEventListener('change', close)
    document.addEventListener('keydown', key)
    return () => {
      behind.forEach((el) => (el.inert = false))
      document.documentElement.classList.remove('is-menu')
      wide.removeEventListener('change', close)
      document.removeEventListener('keydown', key)
    }
  }, [open])

  const at = (id: string) => (route === id ? 'page' : undefined)
  const close = () => setOpen(false)
  return (
    <>
      <button type="button" ref={button} className="btn btn--soft mn__btn" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
        <i />
        <i />
      </button>
      <nav className="mn" id="menu" aria-label="Main" hidden={!open}>
        {roles.map((r, i) => (
          <a key={r.id} className="mn__role" href={href(r.id)} aria-current={at(r.id)} onClick={close} style={{ background: `var(--${r.id})`, '--i': i } as CSSProperties}>
            <b>{r.nav}</b>
            <span>
              {highlights[r.id as RoleId].value} {highlights[r.id as RoleId].short}
            </span>
          </a>
        ))}
        <div className="mn__more" style={{ '--i': roles.length } as CSSProperties}>
          <a href={href('writing')} aria-current={at('writing')} onClick={close}>
            Writing
          </a>
          <a href={href('memories')} aria-current={at('memories')} onClick={close}>
            Memories
          </a>
          <a href={href('speaking')} aria-current={at('speaking')} onClick={close}>
            Speaking
          </a>
          <a href={href('games')} aria-current={at('games')} onClick={close}>
            Games
          </a>
          <button type="button" onClick={toggle} aria-label="Dark mode" aria-pressed={theme === 'dark'}>
            {themeIcon}
          </button>
        </div>
      </nav>
    </>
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
          {themeIcon}
        </button>
        <Menu route={route} theme={theme} toggle={toggle} />
      </div>
    </header>
  )
}
