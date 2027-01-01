import { useRef, useState, type CSSProperties, type FormEvent } from 'react'
import cut from '../assets/home/cut-bw.webp'
import { profile } from '../data/content'
import { stackCovers } from '../data/home'
import { memories } from '../data/memories'
import { href } from '../data/seo'
import { ServerError } from '../data/server'
import { formats, sendRequest, sizes, topics, type Request } from '../data/speaking'

const blank: Request = { formats: [], topics: [], event: '', date: '', place: '', size: '', budget: '', about: '', name: '', email: '', org: '' }
const shown = ['innovate-24', 'growth-masterclass', 'heralds', 'doxazo'].map((id) => memories.find((m) => m.id === id)!)
const problems: Record<string, string> = {
  limit: 'You have sent a few requests today. Email me directly and I will see it there.',
  date: 'That date has passed. Pick another one, or leave it empty.',
  details: 'Something is missing. Check the event name, the place, your name and your email.',
}
const day = (d: string) => new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`))

/** The event poster. It fills in while the organiser types. */
function Poster({ r, sent }: { r: Request; sent: string }) {
  const chosen = formats.filter((f) => r.formats.includes(f.id))
  const event = r.event.trim() || 'Your event'
  const size = event.length > 44 ? 's' : event.length > 24 ? 'm' : event.length > 12 ? 'l' : 'xl'
  return (
    <div className="pst" style={{ '--c': `var(--${chosen[0]?.role ?? 'engineering'})` } as CSSProperties} role="img" aria-label={`Poster: ${event} with ${profile.first} ${profile.last}`}>
      <p className={`pst__event pst__event--${size}`}>{event}</p>
      <p className="pst__when">
        {r.date ? day(r.date) : 'Your date'}
        <br />
        {r.place.trim() || 'Your venue'}
      </p>
      <img src={cut} alt="" width="1072" height="782" />
      <div className="pst__who">
        <b>
          {profile.first} {profile.last}
        </b>
        <span>{chosen.map((f) => f.name).join(', ') || 'Speaker'}</span>
      </div>
      {sent && <i className="pst__stamp">Requested</i>}
    </div>
  )
}

/** /speaking/: ask for a talk, a workshop or a host. The request goes to Supabase and to his email. */
export function SpeakingPage() {
  const [r, setR] = useState(blank)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState<{ ref: string; emailed: boolean } | null>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const set = (k: keyof Request) => (e: { target: { value: string } }) => setR({ ...r, [k]: e.target.value })
  const flip = (k: 'formats' | 'topics', v: string) => {
    setError('')
    setR({ ...r, [k]: r[k].includes(v) ? r[k].filter((x) => x !== v) : [...r[k], v] })
  }
  const toTop = () =>
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    })

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (busy) return
    if (!r.formats.length) return setError('Choose what you need me for at the top of the form.')
    setBusy(true)
    setError('')
    try {
      setSent(await sendRequest(r))
      toTop()
    } catch (err) {
      setError((err instanceof ServerError && problems[err.message]) || `That did not send. Try again, or email ${profile.email}.`)
    }
    setBusy(false)
  }

  return (
    <>
      <div className="hero hero--role hero--book">
        <h1 className="role-title" ref={title} tabIndex={-1} data-page-title="">
          {sent ? 'Request sent' : 'Book me to speak'}
        </h1>
        <p>
          {sent
            ? `${sent.emailed ? `A copy is in your inbox at ${r.email}.` : 'I have your request.'} I'll reply there about ${r.event}. Your reference is ${sent.ref}.`
            : "I speak about product, growth, community and careers in tech, and I speak at faith events. I hosted Innovate'24 for more than 1,700 people and Innovate'25 for more than 5,000."}
        </p>
        {!sent && (
          <a className="spk__past" href={href('memories')}>
            See photos from past events
          </a>
        )}
      </div>

      <section className={`spk${sent ? ' is-sent' : ''}`}>
        <aside>
          <Poster r={r} sent={sent?.ref ?? ''} />
        </aside>
        {sent ? (
          <div className="spk__after">
            <a className="btn btn--ink" href={href('memories')}>
              See past events
            </a>
            <button
              type="button"
              className="btn btn--soft"
              onClick={() => {
                setR({ ...blank, name: r.name, email: r.email, org: r.org })
                setSent(null)
                toTop()
              }}
            >
              Send another request
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <fieldset>
              <legend>What do you need?</legend>
              <div className="spk__formats">
                {formats.map((f) => (
                  <button key={f.id} type="button" aria-pressed={r.formats.includes(f.id)} style={{ '--c': `var(--${f.role})` } as CSSProperties} onClick={() => flip('formats', f.id)}>
                    <img src={f.photo} alt="" loading="lazy" decoding="async" style={{ objectPosition: f.at }} />
                    <b>{f.name}</b>
                    <span>{f.text}</span>
                    <i aria-hidden="true" />
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>What should I talk about?</legend>
              <div className="spk__chips">
                {topics.map((t) => (
                  <button key={t} type="button" aria-pressed={r.topics.includes(t)} onClick={() => flip('topics', t)}>
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>The event</legend>
              <div className="spk__fields">
                <label className="is-wide">
                  Event name
                  <input required maxLength={80} value={r.event} onChange={set('event')} />
                </label>
                <label>
                  <span>
                    Date <small>Leave empty if it isn't fixed</small>
                  </span>
                  <input type="date" value={r.date} onChange={set('date')} />
                </label>
                <label>
                  <span>
                    Place <small>City and venue, or online</small>
                  </span>
                  <input required maxLength={80} value={r.place} onChange={set('place')} />
                </label>
                <label>
                  People expected
                  <select value={r.size} onChange={set('size')}>
                    <option value="">Not sure yet</option>
                    {sizes.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>
                    Speaker budget <small>Optional</small>
                  </span>
                  <input maxLength={60} value={r.budget} onChange={set('budget')} />
                </label>
                <label className="is-wide">
                  <span>
                    About the event <small>Optional</small>
                  </span>
                  <textarea rows={4} maxLength={1500} placeholder="Who is coming, how long I'll speak for, a link to the event" value={r.about} onChange={set('about')} />
                </label>
              </div>
            </fieldset>

            <fieldset>
              <legend>You</legend>
              <div className="spk__fields">
                <label>
                  Your name
                  <input required maxLength={80} autoComplete="name" value={r.name} onChange={set('name')} />
                </label>
                <label>
                  Email
                  <input required type="email" maxLength={254} autoComplete="email" value={r.email} onChange={set('email')} />
                </label>
                <label className="is-wide">
                  <span>
                    Organisation <small>Optional</small>
                  </span>
                  <input maxLength={80} autoComplete="organization" value={r.org} onChange={set('org')} />
                </label>
              </div>
            </fieldset>
            {error && (
              <p className="spk__error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn btn--ink spk__send" aria-disabled={busy}>
              {busy ? 'Sending' : 'Send request'}
            </button>
          </form>
        )}
      </section>

      <section className="spk__seen">
        <h2>Where I've spoken</h2>
        <ul>
          {shown.map((m) => (
            <li key={m.id}>
              <img src={stackCovers[m.id]} alt={`Godswill at ${m.title}, ${m.place}`} loading="lazy" decoding="async" />
              <b>{m.title}</b>
              <span>{m.place}</span>
            </li>
          ))}
        </ul>
        <a className="btn btn--soft" href={href('memories')}>
          See all {memories.length} events
        </a>
      </section>
    </>
  )
}
