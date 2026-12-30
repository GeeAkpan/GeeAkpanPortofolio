import { useEffect, useRef } from 'react'
import { href } from '../data/seo'
import { profile } from '../data/content'
import { MailButton } from './MailButton'
import { Wordmark } from './Wordmark'
import { mountFooter } from '../home/footer'

const banner = ['Product Manager', 'Growth Marketer', 'Community Builder', 'Developer Advocate', 'Software Engineer']

function Banner() {
  return (
    <span>
      {banner.map((t) => (
        <span key={t}>
          {t}
          <i>✦</i>
        </span>
      ))}
    </span>
  )
}

/**
 * The page lifts like a curtain to show this. `.ft` is a window in the page; `.ft__in` stays fixed to the
 * screen behind it. On very short screens it is an ordinary footer.
 */
export function Footer({ route }: { route: string }) {
  const root = useRef<HTMLElement>(null)
  useEffect(() => mountFooter(root.current!), [])
  return (
    <footer className="ft" ref={root}>
      <div className="ft__in">
        <div className="ft__glow" />
        <div className="ft__grid" />
        <div className="ft__name" aria-hidden="true">
          {profile.first}
        </div>
        <div className="ft__banner" aria-hidden="true">
          <div>
            <Banner />
            <Banner />
            <Banner />
            <Banner />
          </div>
        </div>
        <div className="ft__mid">
          <h2>Let's talk for {profile.booking.length}</h2>
          <div className="ft__row">
            {route !== 'book' && (
              <a className="btn ft__main" href={href('book')} data-magnet="">
                Book a call
              </a>
            )}
            <span data-magnet="">
              <MailButton />
            </span>
          </div>
          <div className="ft__row">
            {profile.links.map((l) => (
              <a key={l.href} className="ft__pill" href={l.href} data-magnet="">
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="ft__end">
          <Wordmark className="ft__logo" />
          <p>
            © 2026 {profile.first} {profile.last}
          </p>
          <button type="button" className="ft__up" data-magnet="" onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5m-6 6 6-6 6 6" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}
