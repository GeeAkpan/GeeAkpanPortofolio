import { useCallback, useEffect, useRef, type FocusEvent, type PointerEvent } from 'react'
import { href } from '../data/seo'
import { profile } from '../data/content'
import { roles } from '../data/roles'
import { useTheme } from '../hooks/useTheme'
import { Wordmark } from './Wordmark'

const links = [...roles.map((r) => ({ id: r.id, label: r.nav, colour: `var(--${r.id})` })), { id: 'writing', label: 'Writing', colour: 'var(--engineering)' }, { id: 'memories', label: 'Memories', colour: 'var(--product)' }]

/** Nav with one highlight that slides to the pointed-at link and rests on the current page. */
function Nav({ route }: { route: string }) {
  const nav = useRef<HTMLElement>(null)

  const light = useCallback((a: HTMLElement | null) => {
    const el = nav.current
    if (!el) return
    el.querySelectorAll('a').forEach((l) => l.classList.toggle('lit', l === a))
    el.style.setProperty('--no', a ? '1' : '0')
    if (!a) return
    el.style.setProperty('--nx', `${a.offsetLeft}px`)
    el.style.setProperty('--nw', `${a.offsetWidth}px`)
    el.style.setProperty('--nc', a.dataset.colour ?? '')
  }, [])
  const rest = useCallback(() => light(nav.current?.querySelector<HTMLElement>('[aria-current]') ?? null), [light])

  useEffect(() => {
    rest()
    const el = nav.current!
    const current = el.querySelector<HTMLElement>('[aria-current]')
    if (current && el.scrollWidth > el.clientWidth) el.scrollTo({ left: current.offsetLeft - 60, behavior: 'smooth' })
    const ro = new ResizeObserver(rest)
    ro.observe(el)
    document.fonts?.ready.then(rest)
    return () => ro.disconnect()
  }, [route, rest])

  const point = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === 'mouse') light(e.currentTarget)
  }
  const focus = (e: FocusEvent<HTMLAnchorElement>) => light(e.currentTarget)

  return (
    <nav className="nv" aria-label="Main" ref={nav} onPointerLeave={rest} onBlur={rest}>
      {links.map((l) => (
        <a key={l.id} href={href(l.id)} aria-current={route === l.id ? 'page' : undefined} data-colour={l.colour} onPointerEnter={point} onFocus={focus}>
          {l.label}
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
