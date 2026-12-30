import { still } from './motion'

const TEAR = 74 // px of pulling before the paper gives
const LINES = 21

/** The motor feeds one line, takes a breath, then the next. Longer breaths where the layout changes. */
function feed(): Keyframe[] {
  const weight = Array.from({ length: LINES }, (_, i) => 1 + ((i * 7) % 5) * 0.13 + ([4, 11, 16].includes(i) ? 0.9 : 0))
  const sum = weight.reduce((a, b) => a + b, 0)
  const at = (n: number) => `translateY(${(n / LINES - 1) * 100}%)`
  const frames: Keyframe[] = [{ transform: at(0), offset: 0 }]
  let t = 0
  weight.forEach((w, i) => {
    frames.push({ transform: at(i + 1), offset: (t + Math.min(0.62, w * 0.6)) / sum })
    t += w
    frames.push({ transform: at(i + 1), offset: i === LINES - 1 ? 1 : t / sum })
  })
  return frames
}

/** Print the paper, then let it be pulled until it tears. Inspired by the 21st.dev receipt printer. */
export function mountReceipt(root: HTMLElement, onPhase: (p: 'printed' | 'torn') => void) {
  const paper = root.querySelector<HTMLElement>('.rcpt__paper')!
  const off = new AbortController()
  const on = { signal: off.signal }
  let phase: 'printing' | 'printed' | 'torn' = 'printing'
  let x = 0
  let y = 0
  let drag: { id: number; sx: number; sy: number; bx: number; by: number } | null = null

  const place = (r: number) => {
    paper.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${r.toFixed(2)}deg)`
  }
  const rest = () => {
    paper.classList.remove('is-held')
    x = 0
    y = phase === 'torn' ? 30 : 0
    place(phase === 'torn' ? -2.2 : 0)
  }
  const tear = () => {
    if (phase !== 'printed') return
    phase = 'torn'
    navigator.vibrate?.([8, 14, 12])
    onPhase('torn')
  }

  const motor = paper.animate(feed(), { duration: still() ? 1 : 2300, delay: still() ? 0 : 500, fill: 'backwards' })
  motor.onfinish = () => {
    phase = 'printed'
    onPhase('printed')
  }

  paper.addEventListener('pointerdown', (e) => {
    if (phase === 'printing' || drag || e.button) return
    paper.setPointerCapture(e.pointerId)
    paper.classList.add('is-held')
    drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, bx: x, by: y }
  }, on)
  paper.addEventListener('pointermove', (e) => {
    if (drag?.id !== e.pointerId) return
    const dx = e.clientX - drag.sx
    const dy = e.clientY - drag.sy
    if (phase === 'printed' && dy > TEAR) tear()
    if (phase === 'torn') {
      x = drag.bx + dx
      y = drag.by + dy
      place(Math.max(-9, Math.min(9, dx * 0.035)))
    } else {
      // The cutter still holds the top edge, so the paper gives only a little and leans toward the hand.
      x = dx * 0.03
      y = dy * (dy < 0 ? 0.06 : 0.24)
      place(Math.max(-2.4, Math.min(2.4, -dx * 0.014)))
    }
  }, on)
  const up = () => {
    if (!drag) return
    drag = null
    rest()
  }
  paper.addEventListener('pointerup', up, on)
  paper.addEventListener('pointercancel', up, on)
  root.addEventListener('receipt:tear', () => {
    tear()
    rest()
  }, on)

  return () => {
    off.abort()
    motor.cancel()
  }
}
