import { useEffect, useRef, useState } from 'react'
import { href } from '../data/seo'
import { memories } from '../data/memories'
import { stackCovers } from '../data/home'
import { EASE, still } from './motion'

const pose = ['none', 'translate(5%,1%) rotate(5deg) scale(.95)', 'translate(-5%,1%) rotate(-5deg) scale(.95)']
const n = memories.length

function Arrow({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

/** Speaking events as a stack of photos: the front one slides out and goes to the back. */
export function MemoryStack() {
  const [at, setAt] = useState(0)
  const stack = useRef<HTMLButtonElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const m = memories[at]

  // Deal the photos in when the stack scrolls into view.
  useEffect(() => {
    if (still()) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      ;[...stack.current!.children].slice(0, 3).forEach((p, j) => {
        p.animate([{ transform: `translate(${(j - 1) * 46}%,30%) rotate(${(j - 1) * 22}deg)` }, { transform: pose[j] }], { duration: 900, easing: EASE })
      })
    })
    io.observe(stack.current!)
    return () => io.disconnect()
  }, [])

  const move = (d: 1 | -1) => {
    const next = (at + d + n) % n
    const photo = stack.current!.children[d > 0 ? at : next]
    setAt(next)
    if (still()) return
    const away = 'translate(58%,-3%) rotate(9deg)'
    photo.animate(
      d > 0
        ? [
            { transform: 'none', zIndex: 20, opacity: 1 },
            { transform: away, zIndex: 20, opacity: 1, offset: 0.45 },
            { transform: away, zIndex: 0, opacity: 1, offset: 0.46 },
            { transform: pose[2], zIndex: 0, opacity: 0 },
          ]
        : [
            { transform: away, zIndex: 20, opacity: 0 },
            { transform: 'none', zIndex: 20, opacity: 1 },
          ],
      { duration: d > 0 ? 620 : 420, easing: EASE },
    )
    text.current!.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 280, easing: EASE })
  }

  return (
    <section
      className="wrap mem"
      id="memories"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }}
    >
      <button type="button" className="mem__stack" ref={stack} onClick={() => move(1)} aria-label="Show the next event">
        {memories.map((x, i) => {
          const depth = (i - at + n) % n
          // Only the photos on show and their neighbours are downloaded.
          const near = depth < 4 || depth === n - 1
          return (
            <img
              key={x.id}
              src={near ? (stackCovers[x.id] ?? x.photos[0]) : undefined}
              alt=""
              loading="lazy"
              decoding="async"
              style={{ transform: pose[Math.min(depth, 2)], zIndex: n - depth, opacity: depth < 3 ? 1 : 0 }}
            />
          )
        })}
      </button>
      <div>
        <h2 data-rise="">Memories</h2>
        <div className="mem__text" ref={text} aria-live="polite">
          <h3>{m.title}</h3>
          <p>
            {m.kind}, {m.place}
          </p>
          <p>{m.text}</p>
        </div>
        <div className="mem__step">
          <button type="button" className="btn btn--soft" onClick={() => move(-1)} aria-label="Previous event">
            <Arrow d="M19 12H5m6-6-6 6 6 6" />
          </button>
          <button type="button" className="btn btn--soft" onClick={() => move(1)} aria-label="Next event">
            <Arrow d="M5 12h14m-6-6 6 6-6 6" />
          </button>
          <span>
            {at + 1} of {n}
          </span>
          <a href={href('memories')}>All photos</a>
        </div>
      </div>
    </section>
  )
}
