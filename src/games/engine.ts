/*
 * A small 2D canvas engine shared by the four games. The world is always 100 units wide; its height follows the shape of
 * the screen. `u` is a size unit that keeps things a sensible size on wide laptops and tall phones alike.
 */
export type P = { x: number; y: number }
export type Ctx = CanvasRenderingContext2D
export type Pointer = P & { touch: boolean }

export type Api = {
  W: number
  H: number
  u: number
  /** Converts screen pixels to world units, for text. */
  px: (n: number) => number
  score: () => number
  add: (points: number, x: number, y: number, label?: string) => void
  say: (text: string, x: number, y: number) => void
  burst: (x: number, y: number, colour: string, n?: number) => void
  left: (n: number) => void
  end: () => void
}
export type Game = {
  update: (dt: number) => void
  draw: (c: Ctx) => void
  down?: (p: Pointer) => void
  move?: (p: Pointer) => void
  up?: (p: Pointer) => void
  leave?: () => void
  key?: (key: string) => boolean
  hideCursor?: boolean
}
export type Make = (a: Api) => Game

export const INK = '#141414'
export const PAPER = '#fffdf8'
export const C = { product: '#ffc296', growth: '#c4eda0', community: '#f4b9e2', devrel: '#b4d4ff', engineering: '#ffe070' }
export const TAU = Math.PI * 2
export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
export const rnd = (lo: number, hi: number) => lo + Math.random() * (hi - lo)

export function disc(c: Ctx, x: number, y: number, r: number, fill: string) {
  c.beginPath()
  c.arc(x, y, Math.max(0, r), 0, TAU)
  c.fillStyle = fill
  c.fill()
}
export function line(c: Ctx, x1: number, y1: number, x2: number, y2: number, w: number, colour: string) {
  c.beginPath()
  c.moveTo(x1, y1)
  c.lineTo(x2, y2)
  c.lineWidth = w
  c.lineCap = 'round'
  c.strokeStyle = colour
  c.stroke()
}

export function mountGame(canvas: HTMLCanvasElement, make: Make, hud: { score: (n: number) => void; left: (n: number) => void; end: (n: number) => void }) {
  const c = canvas.getContext('2d')!
  const off = new AbortController()
  const on = { signal: off.signal }
  let s = 1
  let score = 0
  let over = false
  let raf = 0
  let last = 0
  let floats: { x: number; y: number; t: number; text: string }[] = []
  let bits: { x: number; y: number; vx: number; vy: number; t: number; r: number; colour: string }[] = []

  const a: Api = {
    W: 100, H: 60, u: 1,
    px: (n) => n / s,
    score: () => score,
    add: (points, x, y, label) => {
      score = Math.max(0, score + points)
      hud.score(score)
      a.say(label ?? `${points > 0 ? '+' : ''}${points}`, x, y)
    },
    say: (text, x, y) => {
      // A new label replaces an older one in the same spot
      floats = floats.filter((f) => Math.hypot(f.x - x, f.y - y) > a.px(110))
      floats.push({ x, y, t: 0, text })
    },
    burst: (x, y, colour, n = 12) => {
      for (let i = 0; i < n; i++) {
        const d = rnd(0, TAU)
        const v = rnd(14, 42) * a.u
        bits.push({ x, y, vx: Math.cos(d) * v, vy: Math.sin(d) * v - 14 * a.u, t: 0, r: rnd(0.5, 1.3) * a.u, colour })
      }
    },
    left: (n) => hud.left(n),
    end: () => {
      if (over) return
      over = true
      hud.end(score)
    },
  }

  const size = () => {
    const b = canvas.getBoundingClientRect()
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = Math.round(b.width * dpr)
    canvas.height = Math.round(b.height * dpr)
    s = b.width / 100
    a.H = b.height / s
    a.u = Math.min(100, a.H * 1.3) / 100
    c.setTransform(dpr * s, 0, 0, dpr * s, 0, 0)
  }
  size()
  const game = make(a)
  if (game.hideCursor) canvas.style.cursor = 'none'
  // Phones change the visible height as their toolbars slide away; only a real change of width starts over.
  const ro = new ResizeObserver(size)
  ro.observe(canvas)

  const at = (e: PointerEvent): Pointer => {
    const b = canvas.getBoundingClientRect()
    return { x: (e.clientX - b.left) / s, y: (e.clientY - b.top) / s, touch: e.pointerType !== 'mouse' }
  }
  let held = -1
  canvas.addEventListener('pointerdown', (e) => {
    if (over || held !== -1 || e.button) return
    held = e.pointerId
    canvas.setPointerCapture(e.pointerId)
    game.down?.(at(e))
  }, on)
  canvas.addEventListener('pointermove', (e) => {
    if (!over && (held === -1 || held === e.pointerId)) game.move?.(at(e))
  }, on)
  canvas.addEventListener('pointerup', (e) => {
    if (held !== e.pointerId) return
    held = -1
    if (!over) game.up?.(at(e))
  }, on)
  canvas.addEventListener('pointercancel', () => {
    held = -1
    game.leave?.()
  }, on)
  canvas.addEventListener('pointerleave', () => held === -1 && game.leave?.(), on)
  canvas.addEventListener('keydown', (e) => {
    if (!over && !e.metaKey && !e.ctrlKey && !e.altKey && game.key?.(e.key)) e.preventDefault()
  }, on)

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    // A hidden tab stops asking for frames, so capping the step also pauses the game.
    const dt = Math.min(1 / 20, (now - (last || now)) / 1000)
    last = now
    if (!over) game.update(dt)
    c.clearRect(0, 0, 100, a.H)
    game.draw(c)
    bits = bits.filter((b) => (b.t += dt) < 0.7)
    for (const b of bits) {
      b.vy += 90 * a.u * dt
      b.x += b.vx * dt
      b.y += b.vy * dt
      disc(c, b.x, b.y, b.r * (1 - b.t / 0.7), b.colour)
    }
    floats = floats.filter((f) => (f.t += dt) < 1.1)
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    for (const f of floats) {
      c.globalAlpha = Math.min(1, (1.1 - f.t) * 3)
      c.font = `800 ${a.px(22)}px 'Schibsted Grotesk', sans-serif`
      const w = c.measureText(f.text).width + a.px(24)
      const h = a.px(36)
      const x = clamp(f.x, w / 2 + 1, 99 - w / 2)
      const y = clamp(f.y - f.t * a.px(46), h, a.H - h)
      c.beginPath()
      c.roundRect(x - w / 2, y - h / 2, w, h, h / 2)
      c.fillStyle = INK
      c.fill()
      c.fillStyle = PAPER
      c.fillText(f.text, x, y + a.px(1))
      c.globalAlpha = 1
    }
  }
  raf = requestAnimationFrame(frame)

  return () => {
    off.abort()
    ro.disconnect()
    cancelAnimationFrame(raf)
  }
}

/** Pull back and let go: used by the bow and the basketball. */
export function sling(a: Api, o: { angle: number; ready: () => boolean; fire: (angle: number, power: number) => void }) {
  let start: P | null = null
  let keys = false
  const st = { angle: o.angle, power: 0, active: () => o.ready() && (keys || (start !== null && st.power > 0.1)) }
  const loose = () => {
    if (o.ready() && st.power > 0.12) o.fire(st.angle, st.power)
  }
  return Object.assign(st, {
    down: (p: Pointer) => {
      keys = false
      st.power = 0
      start = p
    },
    move: (p: Pointer) => {
      if (!start) return
      const dx = start.x - p.x
      const dy = start.y - p.y
      st.power = Math.min(1, Math.hypot(dx, dy) / (30 * a.u))
      if (st.power > 0.05) st.angle = Math.atan2(dy, dx)
    },
    up: () => {
      if (start) loose()
      start = null
      st.power = 0
    },
    leave: () => {
      start = null
      if (!keys) st.power = 0
    },
    key: (k: string) => {
      const step: Record<string, [number, number]> = { ArrowUp: [-0.035, 0], ArrowDown: [0.035, 0], ArrowRight: [0, 0.03], ArrowLeft: [0, -0.03] }
      if (!keys && (step[k] || k === ' ' || k === 'Enter')) {
        keys = true
        if (!st.power) st.power = 0.65
        if (!step[k]) return true
      }
      if (step[k]) {
        st.angle = clamp(st.angle + step[k][0], -1.5, 0.6)
        st.power = clamp(st.power + step[k][1], 0.2, 1)
        return true
      }
      if (k === ' ' || k === 'Enter') {
        loose()
        return true
      }
      return false
    },
  })
}

/** Dots showing the first part of the flight. */
export function preview(c: Ctx, from: P, angle: number, v: number, g: number, time: number, r: number) {
  for (let i = 1; i <= 9; i++) {
    const t = (i / 9) * time
    c.globalAlpha = 1 - i / 12
    disc(c, from.x + Math.cos(angle) * v * t, from.y + Math.sin(angle) * v * t + (g * t * t) / 2, r * (1 - i / 18), INK)
  }
  c.globalAlpha = 1
}
