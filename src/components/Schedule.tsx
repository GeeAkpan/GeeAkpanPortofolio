import { useCallback, useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { bookCall, takeSlots, type Booking } from '../data/calls'
import { ServerError } from '../data/server'
import type { Service } from '../data/services'

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
const clock = (d: Date) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
const longDay = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

const problems: Record<string, string> = {
  taken: 'Someone just took that time. Please pick another one.',
  limit: 'You already have calls booked. Email me to add another.',
  details: 'Please check your name and email address.',
}

/** Month calendar, open times, then name and email. Everything shows in the visitor's own time zone. */
export function Schedule({ items, onBooked }: { items: Service[]; onBooked: (b: Booking) => void }) {
  const [slots, setSlots] = useState<Date[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [day, setDay] = useState('')
  const [time, setTime] = useState<Date | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', note: '' })
  const side = useRef<HTMLDivElement>(null)

  const load = useCallback(
    () =>
      takeSlots().then(
        (s) => {
          setSlots(s)
          setFailed(false)
          setDay((d) => (s.some((x) => dayKey(x) === d) ? d : s[0] ? dayKey(s[0]) : ''))
        },
        () => setFailed(true),
      ),
    [],
  )
  useEffect(() => {
    void load()
  }, [load])

  if (failed || (slots && !slots.length))
    return (
      <p className="sch__none">
        {failed ? 'The calendar could not load.' : 'Every time in the next 30 days is taken.'} Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a> and we'll
        find a time.{' '}
        {failed && (
          <button type="button" className="btn btn--soft" onClick={() => void load()}>
            Try again
          </button>
        )}
      </p>
    )
  if (!slots) return <div className="sch is-loading" role="status" aria-label="Loading times" />

  const byDay = new Map<string, Date[]>()
  slots.forEach((s) => byDay.set(dayKey(s), [...(byDay.get(dayKey(s)) ?? []), s]))
  // Whole weeks, Monday to Sunday, from the first open day to the last one.
  const a = slots[0]
  const z = slots[slots.length - 1]
  const first = new Date(a.getFullYear(), a.getMonth(), a.getDate() - ((a.getDay() + 6) % 7))
  const last = new Date(z.getFullYear(), z.getMonth(), z.getDate() + ((7 - z.getDay()) % 7))
  const days: Date[] = []
  for (let d = first; d <= last; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) days.push(d)
  const times = byDay.get(day) ?? []
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone

  const show = (t: Date | null) => {
    setTime(t)
    setError('')
    requestAnimationFrame(() => {
      side.current?.querySelector<HTMLElement>(t ? 'input' : '.sch__times button')?.focus({ preventScroll: true })
      if (window.innerWidth < 861) side.current?.scrollIntoView({ block: 'start' })
    })
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy || !time) return
    setBusy(true)
    setError('')
    try {
      onBooked(await bookCall({ start: time.toISOString(), ...form, services: items.map((s) => s.name), timeZone: zone }))
    } catch (err) {
      const code = err instanceof ServerError ? err.message : ''
      setError(problems[code] ?? 'That did not go through. Please try again.')
      if (code === 'taken') {
        setTime(null)
        void load()
      }
      setBusy(false)
    }
  }

  return (
    <div className="sch">
      <div className="sch__cal">
        <h2>Next 30 days</h2>
        <div className="sch__grid">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
            <small key={d}>{d}</small>
          ))}
          {days.map((d, i) => {
            const open = byDay.get(dayKey(d))
            return (
              <button
                key={dayKey(d)}
                type="button"
                disabled={!open}
                aria-pressed={dayKey(d) === day}
                aria-label={`${longDay(d)}, ${open ? `${open.length} times open` : 'no times'}`}
                onClick={() => {
                  setDay(dayKey(d))
                  show(null)
                }}
              >
                {(i === 0 || d.getDate() === 1) && <em>{d.toLocaleDateString('en-GB', { month: 'short' })}</em>}
                {d.getDate()}
              </button>
            )
          })}
        </div>
        <p className="sch__zone">Times are in {zone.replace(/_/g, ' ')}</p>
      </div>

      <div className="sch__side" ref={side}>
        {error && (
          <p className="sch__error" role="alert">
            {error}
          </p>
        )}
        {!time ? (
          <>
            <h2>{times[0] ? longDay(times[0]) : 'Pick a day'}</h2>
            <div className="sch__times" key={day}>
              {times.map((t) => (
                <button key={t.getTime()} type="button" onClick={() => show(t)}>
                  {clock(t)}
                </button>
              ))}
            </div>
          </>
        ) : (
          <form onSubmit={submit}>
            <div className="sch__chosen">
              <b>
                {longDay(time)}, {clock(time)}
              </b>
              <button type="button" onClick={() => show(null)}>
                Change
              </button>
            </div>
            <label>
              Your name
              <input required maxLength={80} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label>
              Email
              <input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label>
              Anything I should know? (optional)
              <textarea rows={3} maxLength={1000} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
            </label>
            <button type="submit" className="btn btn--ink" aria-disabled={busy}>
              {busy ? 'Booking' : 'Book this call'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
