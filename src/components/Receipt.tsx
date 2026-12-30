import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import type { Service } from '../data/services'
import type { Booking } from '../data/calls'
import { mountReceipt } from '../home/receipt'

export function Receipt({ items, booking, onAgain }: { items: Service[]; booking: Booking; onAgain: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<'printing' | 'printed' | 'torn'>('printing')
  useEffect(() => mountReceipt(root.current!, setPhase), [])

  const start = new Date(booking.start)
  const day = start.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
  const time = start.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' })
  const { ref } = booking
  const seed = [...ref].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7)

  return (
    <div className={`rcpt is-${phase}`} ref={root}>
      <div className="rcpt__box">
        <div className="rcpt__screen">
          <div>
            <small>Booked</small>
            <b>{start.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</b>
          </div>
          <p role="status">
            {phase === 'printing' ? 'Printing' : phase === 'printed' ? 'Pull to tear' : 'Thank you'}
            <i />
          </p>
        </div>
        <button
          type="button"
          className="btn"
          aria-disabled={phase === 'printing'}
          onClick={() => {
            if (phase === 'printed') root.current!.dispatchEvent(new Event('receipt:tear'))
            else if (phase === 'torn') onAgain()
          }}
        >
          {phase === 'printing' ? 'Printing' : phase === 'printed' ? 'Tear off' : 'Book another call'}
        </button>
        <div className="rcpt__slot" />
      </div>
      <div className="rcpt__out">
        <div className="rcpt__paper" role="group" aria-label="Your receipt">
          <div>
            <h3>
              {profile.first} {profile.last}
            </h3>
            <p className="rcpt__mid">geeakpan.co</p>
            <hr />
            <p>
              <span>Booking</span>
              <span>{ref}</span>
            </p>
            <p>
              <span>Date</span>
              <span>{day}</span>
            </p>
            <p>
              <span>Time</span>
              <span>{time}</span>
            </p>
            <hr />
            {items.length ? (
              items.map((s) => (
                <p key={s.id}>
                  <span>1 {s.name}</span>
                  <span>{s.area}</span>
                </p>
              ))
            ) : (
              <p>
                <span>1 Call</span>
                <span>Open topic</span>
              </p>
            )}
            <hr />
            <p>
              <span>Call length</span>
              <span>{profile.booking.length}</span>
            </p>
            <p className="rcpt__total">
              <span>Services</span>
              <span>{items.length}</span>
            </p>
            <svg viewBox="0 0 220 34" preserveAspectRatio="none" aria-hidden="true">
              {Array.from({ length: 55 }, (_, i) => (
                <rect key={i} x={i * 4} width={[1.3, 2.6, 1.3, 3.2, 0, 2][(i * 13 + seed + ((i * i) % 7)) % 6]} height={34} />
              ))}
            </svg>
            <p className="rcpt__mid">See you on the call</p>
          </div>
        </div>
      </div>
    </div>
  )
}
