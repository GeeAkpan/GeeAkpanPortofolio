import { useEffect, useState } from 'react'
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
    const onPop = () => setRoute(read())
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
      if (to.pathname !== window.location.pathname) window.history.pushState(null, '', to.pathname)
      setRoute(id)
      window.scrollTo({ top: 0 })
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
