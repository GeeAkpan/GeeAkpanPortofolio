import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'

export type Square = { piece?: ReactNode; label: string; mark?: string }
/** The last move, so its piece can slide in from where it was. */
export type Slide = { from: number; to: number; key: number | string }

/** An 8 x 8 board of buttons. Tap a piece and then a square, or drag, or use the arrow keys. */
export function Board({ name, squares, mine, onPick, slide }: { name: string; squares: Square[]; mine: (i: number) => boolean; onPick: (i: number) => void; slide?: Slide }) {
  const box = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(60)
  const [dropped, setDropped] = useState<number | null>(null)
  const drag = useRef<{ id: number; i: number; x: number; y: number; el: HTMLElement; moved: boolean } | null>(null)
  const pressed = useRef(-1)

  const down = (e: PointerEvent<HTMLButtonElement>, i: number) => {
    pressed.current = -1
    if (e.button || !mine(i)) return
    pressed.current = i
    setDropped(null)
    onPick(i)
    const el = e.currentTarget.firstElementChild as HTMLElement | null
    if (el) drag.current = { id: e.pointerId, i, x: e.clientX, y: e.clientY, el, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (!d.moved && Math.hypot(dx, dy) < 7) return
    d.moved = true
    d.el.classList.add('is-held')
    d.el.style.translate = `${dx}px ${dy}px`
  }
  const up = (e: PointerEvent, cancel = false) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    d.el.classList.remove('is-held')
    d.el.style.translate = ''
    if (!d.moved || cancel) return
    const to = document.elementsFromPoint(e.clientX, e.clientY).find((x) => x instanceof HTMLElement && x.dataset.sq && box.current?.contains(x)) as HTMLElement | undefined
    if (!to || Number(to.dataset.sq) === d.i) return
    setDropped(Number(to.dataset.sq))
    onPick(Number(to.dataset.sq))
  }
  const key = (e: KeyboardEvent) => {
    const [dr, df] = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key] ?? [0, 0]
    if (!dr && !df) return
    e.preventDefault()
    const r = (at >> 3) + dr
    const f = (at & 7) + df
    if (r < 0 || r > 7 || f < 0 || f > 7) return
    setAt(r * 8 + f)
    box.current?.querySelector<HTMLElement>(`[data-sq="${r * 8 + f}"]`)?.focus()
  }
  return (
    <div className="bd" ref={box} role="group" aria-label={name} onKeyDown={key}>
      {squares.map((s, i) => {
        const slid = slide?.to === i && dropped !== i
        return (
          <button
            key={i}
            type="button"
            data-sq={i}
            tabIndex={i === at ? 0 : -1}
            aria-label={s.label}
            className={`${((i >> 3) + i) % 2 ? 'is-dark' : ''} ${mine(i) ? 'is-mine' : ''} ${s.mark ?? ''}`}
            onFocus={() => setAt(i)}
            onPointerDown={(e) => down(e, i)}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={(e) => up(e, true)}
            onClick={(e) => {
              // Presses on your own pieces were handled as they went down
              if (e.detail > 0 && pressed.current === i) return
              setDropped(null)
              onPick(i)
            }}
          >
            {s.piece && (
              <span key={slid ? slide.key : 'still'} className={slid ? 'is-slid' : undefined} style={slid ? ({ '--dx': (slide.from & 7) - (i & 7), '--dy': (slide.from >> 3) - (i >> 3) } as CSSProperties) : undefined}>
                {s.piece}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
