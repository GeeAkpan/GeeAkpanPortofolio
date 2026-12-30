import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { services, type Service } from '../data/services'
import { warmSlots, type Booking } from '../data/calls'
import { EASE, still } from '../home/motion'
import { CancelCall } from './CancelCall'
import { Receipt } from './Receipt'
import { Schedule } from './Schedule'

const { hours, length } = profile.booking
const count = (n: number) => `${n} ${n === 1 ? 'service' : 'services'}`

/** /book/: add services to the call, pick a time, then a receipt prints. */
export function BookPage() {
  const [cart, setCart] = useState<string[]>([])
  const [step, setStep] = useState<'pick' | 'time' | 'done'>('pick')
  const [booking, setBooking] = useState<Booking | null>(null)
  const [cancel, setCancel] = useState('')
  const top = useRef<HTMLHeadingElement>(null)
  const badge = useRef<HTMLElement>(null)
  const items = cart.map((id) => services.find((s) => s.id === id)!)

  useEffect(() => {
    // Read after the first render: the prerendered HTML has no query string.
    warmSlots()
    setCancel(new URLSearchParams(window.location.search).get('cancel') ?? '')
  }, [])

  const go = (next: typeof step) => {
    setStep(next)
    requestAnimationFrame(() => {
      top.current?.focus({ preventScroll: true })
      top.current?.closest('.hero')?.scrollIntoView({ behavior: 'instant' })
    })
  }

  const toggle = (s: Service, from: HTMLElement) => {
    const adding = !cart.includes(s.id)
    setCart(adding ? [...cart, s.id] : cart.filter((id) => id !== s.id))
    if (!adding || still()) return
    // A dot in the service's colour drops into the cart.
    const a = from.getBoundingClientRect()
    const b = badge.current!.getBoundingClientRect()
    const dot = document.createElement('i')
    dot.className = 'fly'
    dot.style.background = `var(--${s.role})`
    document.body.append(dot)
    const at = (x: number, y: number, k: number) => `translate(${x}px, ${y}px) scale(${k})`
    const x0 = a.right - 38
    const y0 = a.top + 38
    const x1 = b.left + b.width / 2
    const y1 = b.top + b.height / 2
    dot.animate([{ transform: at(x0, y0, 1) }, { transform: at((x0 + x1) / 2, Math.min(y0, y1) - 60, 1.3) }, { transform: at(x1, y1, 0.5) }], {
      duration: 480,
      easing: 'cubic-bezier(.4,0,.5,1)',
    }).onfinish = () => {
      dot.remove()
      badge.current?.animate([{ scale: 1.5 }, { scale: 1 }], { duration: 360, easing: EASE })
    }
  }

  if (cancel)
    return (
      <CancelCall
        id={cancel}
        onDone={() => {
          window.history.replaceState(null, '', window.location.pathname)
          setCancel('')
        }}
      />
    )

  return (
    <>
      <div className="hero hero--role hero--book">
        <h1 className="role-title" ref={top} tabIndex={-1} data-page-title="">
          {step === 'pick' ? 'What do you need?' : step === 'time' ? 'Pick a time' : "You're booked"}
        </h1>
        <p>
          {step === 'pick'
            ? 'Add the services you want to talk about, then pick a time. You can add more than one.'
            : step === 'time'
              ? `${length}, ${hours}.`
              : booking?.emailed
                ? 'The meeting details are in your email. Here is your receipt.'
                : "Here is your receipt. I'll email you the meeting link before the call."}
        </p>
      </div>

      {step === 'pick' && (
        <section className="shop">
          <div className="shop__items">
            {services.map((s) => (
              <button
                key={s.id}
                type="button"
                className="svc"
                style={{ '--c': `var(--${s.role})` } as React.CSSProperties}
                aria-pressed={cart.includes(s.id)}
                onClick={(e) => toggle(s, e.currentTarget)}
              >
                <small>{s.area}</small>
                <b>{s.name}</b>
                <span>{s.text}</span>
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
          <aside className="cart" aria-label="Your call">
            <h2>
              Your call <em ref={badge}>{cart.length}</em>
            </h2>
            <ul>
              {items.map((s) => (
                <li key={s.id} style={{ '--c': `var(--${s.role})` } as React.CSSProperties}>
                  {s.name}
                  <button type="button" aria-label={`Remove ${s.name}`} onClick={() => setCart(cart.filter((id) => id !== s.id))}>
                    ×
                  </button>
                </li>
              ))}
            </ul>
            {!cart.length && <p className="cart__empty">Nothing added yet. You can also pick a time first and tell me on the call.</p>}
            <p className="cart__sum">
              <span>{count(cart.length)}</span>
              <span>{length}</span>
            </p>
            <button type="button" className="btn btn--ink" onClick={() => go('time')}>
              Pick a time
            </button>
          </aside>
        </section>
      )}

      {step === 'time' && (
        <section>
          <div className="picked">
            {items.map((s) => (
              <span key={s.id} style={{ background: `var(--${s.role})` }}>
                {s.name}
              </span>
            ))}
            <button type="button" className="btn btn--soft" onClick={() => go('pick')}>
              {cart.length ? 'Change services' : 'Add services'}
            </button>
          </div>
          <Schedule
            items={items}
            onBooked={(b) => {
              setBooking(b)
              go('done')
            }}
          />
        </section>
      )}

      {step === 'done' && booking && (
        <section>
          <Receipt
            items={items}
            booking={booking}
            onAgain={() => {
              setCart([])
              setBooking(null)
              go('pick')
            }}
          />
        </section>
      )}
    </>
  )
}
