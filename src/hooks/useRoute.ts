import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { roles } from '../data/roles'
import { idForPath, pageFor, pathFor, siteRoot, SITE_URL } from '../data/seo'

function read(): string {
  // Old links like /#product still work: move them to /product/.
  const { pathname, hash } = window.location
  const here = idForPath(pathname)
  const fromHash = hash.length > 1 ? idForPath(`/${hash.slice(1)}/`) : 'overview'
  if (fromHash !== 'overview') {
    window.history.replaceState(null, '', siteRoot(pathname, here) + pathFor(fromHash).slice(1))
    return fromHash
  }
  return here
}

/** Keep the tab title, description and canonical link in step with the page being shown. */
function syncHead(id: string) {
  const p = pageFor(id)
  document.title = p.title
  const set = (sel: string, attr: string, value: string) => document.head.querySelector(sel)?.setAttribute(attr, value)
  set('meta[name="description"]', 'content', p.description)
  set('link[rel="canonical"]', 'href', `${SITE_URL}${p.path}`)
  set('meta[property="og:title"]', 'content', p.title)
  set('meta[property="og:description"]', 'content', p.description)
  set('meta[property="og:url"]', 'content', `${SITE_URL}${p.path}`)
}

const isRole = (id: string) => roles.some((r) => r.id === id)
const cardFor = (id: string) => document.getElementById(`card-${id}`)
const inView = (el: HTMLElement) => {
  const b = el.getBoundingClientRect()
  return b.bottom > 90 && b.top < window.innerHeight
}

/** False once the visitor has moved between pages, so the hero entrance plays only on arrival. */
export let firstVisit = true

/**
 * Swap pages with a view transition. A role card on the home page grows into its role page, and shrinks
 * back into place on the way out. Browsers without view transitions, and visitors who asked for less motion, get a plain swap.
 */
let homeY = 0
function swapPage(from: string, to: string, update: () => void, backHome: boolean) {
  firstVisit = false
  let card: HTMLElement | null = null
  const tag = (id: string) => {
    const el = cardFor(id)
    if (el && inView(el)) {
      card = el
      el.classList.add('is-from')
    }
  }
  if (from === 'overview') homeY = window.scrollY
  if (from === 'overview' && isRole(to)) tag(to)
  const swap = () => {
    update()
    window.scrollTo({ top: to === 'overview' && backHome ? homeY : 0, behavior: 'instant' })
    if (to === 'overview' && isRole(from)) tag(from)
  }
  const done = () => {
    card?.classList.remove('is-from')
    document.querySelector<HTMLElement>('[data-page-title]')?.focus({ preventScroll: true })
  }
  if (from === to || !document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    swap()
    done()
    return
  }
  document.startViewTransition(swap).finished.then(done, done)
}

/**
 * Which page is showing: 'overview' or a page id ('product', 'growth', ...), taken from the URL path.
 * Every page is also prerendered as its own HTML file, so search engines see each one at its own URL;
 * in the browser, clicks on internal links switch pages without a full reload.
 */
export function useRoute(initial?: string) {
  const [route, setRoute] = useState(() => initial ?? (typeof window === 'undefined' ? 'overview' : read()))

  useEffect(() => {
    syncHead(route)
  }, [route])

  useEffect(() => {
    let current = read()
    const go = (id: string, backHome: boolean, url?: string) => {
      const from = current
      current = id
      const update = () => {
        flushSync(() => setRoute(id))
        // After the new page is in: prerendered images have relative addresses, which would break if the URL changed first.
        if (url) window.history.pushState(null, '', url)
      }
      swapPage(from, id, update, backHome)
    }
    const onPop = () => {
      const id = read()
      if (id !== current) go(id, true)
    }
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element).closest?.('a')
      const raw = a?.getAttribute('href')
      if (!a || !raw || raw.startsWith('#') || a.target) return
      const to = new URL(raw, window.location.href)
      if (to.origin !== window.location.origin) return
      const id = idForPath(to.pathname)
      const root = siteRoot(window.location.pathname, idForPath(window.location.pathname))
      if (to.pathname !== root + pathFor(id).slice(1)) return
      e.preventDefault()
      if (id === current) window.scrollTo({ top: 0 })
      else go(id, a.hasAttribute('data-back'), to.pathname)
    }
    window.addEventListener('popstate', onPop)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', onPop)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return route
}
