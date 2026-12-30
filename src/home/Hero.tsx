import { Fragment, memo, useEffect, useRef, type CSSProperties } from 'react'
import { href } from '../data/seo'
import { profile } from '../data/content'
import { highlights, titles } from '../data/home'
import { firstVisit } from '../hooks/useRoute'
import { MailButton } from '../components/MailButton'
import { mountOrbit } from './orbit'
import me from '../assets/home/cut-bw.webp'

function Letters({ word, from }: { word: string; from: number }) {
  return (
    <span aria-hidden="true">
      {[...word].map((c, i) => (
        <i key={i} style={{ '--i': i + from } as CSSProperties}>
          {c}
        </i>
      ))}
    </span>
  )
}

// memo: orbit.ts updates the number, colours and highlight directly, so React should not draw this twice.
export const Hero = memo(function Hero() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => mountOrbit(root.current!, href), [])
  return (
    <section className={firstVisit ? 'orbit is-intro' : 'orbit'} ref={root}>
      <div className="orbit__stage">
        <div className="orbit__flood" />
        <h1>
          <span className="sr">
            {profile.first} {profile.last}
          </span>
          <Letters word={profile.first} from={0} />
          <Letters word={profile.last} from={6} />
        </h1>
        <div className="orbit__space">
          <div className="orbit__world">
            <img className="orbit__me" src={me} width="1072" height="782" alt="Godswill smiling, in a black and white portrait" draggable="false" fetchPriority="high" />
            <div className="orbit__tip">
              <div className="orbit__ring" aria-hidden="true" />
            </div>
          </div>
        </div>
        <a className="orbit__stat" href={href('product')}>
          <span>
            <b>{highlights.product.value}</b>
            {highlights.product.short}
          </span>
        </a>
        <button type="button" className="orbit__play" aria-pressed="false" aria-label="Pause the spinning cards">
          <svg className="a" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
            <path d="M17 15h5v18h-5zM26 15h5v18h-5z" />
          </svg>
          <svg className="b" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
            <path d="M18 14l16 10-16 10z" />
          </svg>
          <span>Drag to spin</span>
        </button>
        <div className="orbit__probe" />
      </div>
      <div className="orbit__about">
        <div>
          <p className="orbit__line">
            {titles.map((t, i) => (
              <Fragment key={t.role}>
                {i > 0 && (i === titles.length - 1 ? ' and ' : ' ')}
                <span>
                  <button type="button" data-role={t.role} aria-pressed={i === 0}>
                    {t.text}
                  </button>
                  {i === titles.length - 1 ? '.' : ','}
                </span>
              </Fragment>
            ))}
          </p>
          <p className="orbit__open">{profile.availability}</p>
        </div>
        <div>
          <div className="orbit__go">
            <a className="btn btn--ink" href={href('book')}>
              Book a call
            </a>
            <MailButton />
          </div>
          <div className="orbit__links">
            {profile.links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
})
