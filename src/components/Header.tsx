import { useCallback, useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react'
import { href } from '../data/seo'
import { profile } from '../data/content'
import { highlights, type RoleId } from '../data/home'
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
    const wide = window.matchMedia('(min-width: 1021px)')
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
          <a key={r.id} className="mn__role" href={href(r.id)} aria-current={at(r.id)} onClick={close} style={{ background: `var(--${r.id})`, '--i': i } as React.CSSProperties}>
            <b>{r.nav}</b>
            <span>
              {highlights[r.id as RoleId].value} {highlights[r.id as RoleId].short}
            </span>
          </a>
        ))}
        <div className="mn__more" style={{ '--i': roles.length } as React.CSSProperties}>
          <a href={href('writing')} aria-current={at('writing')} onClick={close}>
            Writing
          </a>
          <a href={href('memories')} aria-current={at('memories')} onClick={close}>
            Memories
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
