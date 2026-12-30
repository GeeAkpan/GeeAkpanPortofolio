import { useEffect, useMemo, useRef, useState } from 'react'
import snapshot from '../data/github-snapshot.json'
import { EASE, still } from './motion'

/** [date, contributions, GitHub's colour level 0-4] */
type Day = [string, number, number]
type Calendar = { total: number; days: Day[]; at: string }

const SOURCE = '/api/github/'
const EVERY = 5 * 60 * 1000
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const month = (d: string) => MONTHS[Number(d.slice(5, 7)) - 1]
const nice = (d: string) => `${Number(d.slice(8, 10))} ${month(d)}`
const plural = (n: number) => `${n || 'No'} contribution${n === 1 ? '' : 's'}`

/** Contribution calendar. Starts from the saved snapshot, then keeps itself up to date from /api/github while the page is open. */
export function GitHub() {
  const [data, setData] = useState<Calendar>(snapshot as unknown as Calendar)
  const [live, setLive] = useState<string | null>(null)
  const [tip, setTip] = useState('')
  const cal = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let gone = false
    const pull = async () => {
      try {
        const r = await fetch(SOURCE)
        if (!r.ok) return
        const next: Calendar = await r.json()
        if (gone || !next.days?.length) return
        setData(next)
        setLive(new Date(next.at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))
      } catch {
        // GitHub or the network is down: the last good calendar stays
      }
    }
    pull()
    const t = setInterval(() => !document.hidden && pull(), EVERY)
    return () => {
      gone = true
      clearInterval(t)
    }
  }, [])

  // Squares pop in from left to right the first time the calendar is on screen.
  useEffect(() => {
    const el = cal.current!
    el.parentElement!.scrollLeft = 1e4
    if (still()) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        el.querySelectorAll<HTMLElement>('i').forEach((c, i) => {
          if (c.dataset.l === '0') return
          c.animate(
            [
              { scale: 0, rotate: '-90deg' },
              { scale: 1.25, rotate: '0deg', offset: 0.7 },
              { scale: 1, rotate: '0deg' },
            ],
            { duration: 620, delay: Math.floor(i / 7) * 17 + (i % 7) * 26, easing: EASE, fill: 'backwards' },
          )
        })
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const { days, total } = data
  const top = days.reduce((m, d) => (d[1] > m[1] ? d : m))
  const recent = days.slice(-30).reduce((s, d) => s + d[1], 0)
  const squares = useMemo(
    () =>
      days.flatMap((d, i) => {
        const week = Math.floor(i / 7)
        const before = days[i - 7]
        const starts = i % 7 === 0 && (before ? month(before[0]) !== month(d[0]) : Number(d[0].slice(8)) < 20)
        const cell = <i key={d[0]} data-l={d[2]} data-t={`${plural(d[1])} on ${nice(d[0])}`} style={{ gridArea: `${(i % 7) + 2} / ${week + 1}` }} />
        return starts
          ? [
              <span key={`m${d[0]}`} style={{ gridColumn: week + 1 }}>
                {month(d[0]).slice(0, 3)}
              </span>,
              cell,
            ]
          : [cell]
      }),
    [days],
  )

  return (
    <section className="wrap gh" id="github">
      <h2 data-rise="">On GitHub</h2>
      <div className="gh__panel" data-rise="">
        <div className="gh__top">
          <p>
            <b>{total.toLocaleString('en-US')}</b>contributions in the last year
          </p>
          <p>
            <b>{recent}</b>in the last 30 days
          </p>
          <p>
            <b>{top[1]}</b>on my busiest day, {nice(top[0])}
          </p>
        </div>
        <div className="gh__scroll" tabIndex={0} role="region" aria-label="Contribution calendar">
          <div className="gh__cal" ref={cal} onPointerOver={(e) => setTip((e.target as HTMLElement).dataset.t ?? '')} onPointerLeave={() => setTip('')}>
            {squares}
          </div>
        </div>
        <div className="gh__foot">
          <span>{tip || (live ? `Updated at ${live}` : `As of ${nice(data.at)} ${data.at.slice(0, 4)}`)}</span>
          <a href="https://github.com/GeeAkpan">See my code on GitHub</a>
        </div>
      </div>
    </section>
  )
}
