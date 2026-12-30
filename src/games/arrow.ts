import { C, clamp, disc, INK, line, PAPER, rnd, TAU, type Make, type P } from './engine'

const FLIGHT = 0.5 // seconds from the bow to the target
const DRAW = 0.75 // seconds to pull the string all the way back

/** Archery from behind the bow: the target faces you and drifts about, and the wind pushes the arrow sideways. */
export const arrow: Make = (a) => {
  let left = 10
  let clock = rnd(0, 9)
  let wait = 0
  let wind = 0
  let far = 1
  let drawn = -1 // -1 when resting, otherwise 0 to 1
  let touch = false
  let shot: { from: P; to: P; t: number } | null = null
  let stuck: (P & { far: number })[] = []
  let missed: (P & { t: number }) | null = null
  const hand = { x: 50, y: a.H * 0.45, show: false }
  const horizon = () => a.H * 0.5
  const R = () => 15 * a.u * far

  const target = (): P => {
    const n = 10 - left
    const pace = 0.75 + n * 0.09
    return { x: 50 + Math.sin(clock * pace) * Math.min(30, 9 + n * 2.6), y: a.H * 0.4 + Math.sin(clock * pace * 1.7) * Math.min(6, n) * a.u }
  }
  const aim = (): P => {
    const shake = (drawn > 0.98 ? 1.1 : 0.6) * a.u
    return { x: hand.x + Math.sin(clock * 3.1) * shake, y: hand.y + Math.cos(clock * 2.3) * shake }
  }
  const fresh = () => {
    wind = 10 - left < 2 ? 0 : Math.round(rnd(-3.4, 3.4))
    far = [1, 0.92, 1, 0.84, 0.94, 0.78, 0.88, 0.72, 0.82, 0.7][10 - left] ?? 1
    stuck = []
    missed = null
  }
  const bow = (): P => ({ x: 50 + 17 * a.u + (hand.x - 50) * 0.3, y: a.H + 3 * a.u })
  const loose = () => {
    if (drawn < 0) return
    const p = aim()
    // A half-drawn bow drops short
    const power = clamp(drawn, 0, 1)
    const b = bow()
    shot = { from: { x: b.x, y: b.y - 10 * a.u }, to: { x: p.x + wind * 2.1 * a.u, y: p.y + (1 - power) * 42 * a.u }, t: 0 }
    drawn = -1
    left--
    a.left(left)
  }
  const ready = () => !shot && wait <= 0 && left > 0
  fresh()
  a.left(10)

  return {
    hideCursor: true,
    update(dt) {
      clock += dt
      if (drawn >= 0) drawn = Math.min(1, drawn + dt / DRAW)
      if (missed) missed.t += dt
      if (wait > 0 && (wait -= dt) <= 0) {
        if (left === 0) return a.end()
        fresh()
      }
      if (shot && (shot.t += dt / FLIGHT) >= 1) {
        const { to } = shot
        shot = null
        wait = 0.75
        const t = target()
        const d = Math.hypot(to.x - t.x, to.y - t.y) / R()
        const y = Math.min(to.y, t.y) - R()
        if (d <= 1) {
          stuck.push({ x: (to.x - t.x) / R(), y: (to.y - t.y) / R(), far })
          a.burst(to.x, to.y, PAPER, 8)
          a.add(d < 0.22 ? 10 : d < 0.48 ? 8 : d < 0.75 ? 5 : 3, t.x, y, d < 0.22 ? 'Bullseye +10' : undefined)
        } else {
          missed = { ...to, t: 0 }
          a.say('Miss', to.x, to.y - 6 * a.u)
        }
      }
    },
    draw(c) {
      const hz = horizon()
      c.fillStyle = '#d5f2ba'
      c.fillRect(0, 0, 100, a.H)
      disc(c, 80, a.H * 0.15, 6 * a.u, C.engineering)
      for (const [x, w, h, colour] of [[18, 40, 15, '#b7e091'], [70, 52, 20, '#b7e091'], [44, 34, 10, '#a6d67d']] as const) {
        c.beginPath()
        c.ellipse(x, hz, w, h * a.u, 0, Math.PI, TAU)
        c.fillStyle = colour
        c.fill()
      }
      c.fillStyle = '#8fc768'
      c.fillRect(0, hz, 100, a.H)
      // The lane runs away from you
      c.beginPath()
      c.moveTo(50 - 7, hz)
      c.lineTo(50 + 7, hz)
      c.lineTo(50 + 62, a.H)
      c.lineTo(50 - 62, a.H)
      c.fillStyle = '#9dd276'
      c.fill()

      const t = target()
      const r = R()
      // Stand
      line(c, t.x - r * 0.5, t.y + r * 0.6, t.x - r * 0.85, hz + r * 1.05, r * 0.11, '#8a5a34')
      line(c, t.x + r * 0.5, t.y + r * 0.6, t.x + r * 0.85, hz + r * 1.05, r * 0.11, '#8a5a34')
      for (const [k, colour] of [[1.05, INK], [1, PAPER], [0.75, '#6f9fe0'], [0.48, '#f0563f'], [0.22, C.engineering]] as const) disc(c, t.x, t.y, r * k, colour)
      // An arrow in the target points away from you, so mostly its feathers show
      const end = (p: P, k: number) => {
        line(c, p.x, p.y, p.x + 2.2 * k, p.y + 3.4 * k, 0.9 * k, INK)
        for (const q of [-0.6, 1, 2.6]) line(c, p.x + 2.2 * k, p.y + 3.4 * k, p.x + 2.2 * k + Math.cos(q) * 1.9 * k, p.y + 3.4 * k + Math.sin(q) * 1.9 * k, 0.8 * k, '#f0563f')
      }
      for (const s of stuck) end({ x: t.x + s.x * r, y: t.y + s.y * r }, a.u * 1.15)
      if (missed && missed.t < 0.7) {
        c.globalAlpha = 1 - missed.t / 0.7
        end({ x: missed.x, y: missed.y + missed.t * 14 * a.u }, a.u * 0.9)
        c.globalAlpha = 1
      }

      if (shot) {
        const k = 1 - (1 - shot.t) ** 1.8 // quick at first, slower as it gets further away
        const size = (1 - k) * 5 + 1.1
        const at = (q: number): P => ({ x: shot!.from.x + (shot!.to.x - shot!.from.x) * q, y: shot!.from.y + (shot!.to.y - shot!.from.y) * q - Math.sin(q * Math.PI) * 7 * a.u })
        const tip = at(k)
        const tail = at(Math.max(0, k - 0.1 * (1.2 - k)))
        line(c, tail.x, tail.y + size * 0.6 * a.u, tip.x, tip.y, 0.34 * size * a.u, INK)
        for (const q of [-0.5, 1.57, 3.64]) line(c, tail.x, tail.y + size * 0.6 * a.u, tail.x + Math.cos(q) * size * 0.8 * a.u, tail.y + (size * 0.6 + Math.sin(q) * size * 0.8) * a.u, 0.34 * size * a.u, '#f0563f')
      }

      // Bow in your hands
      const b = bow()
      const pull = Math.max(0, drawn)
      const p = aim()
      const u = a.u
      const top = { x: b.x - 9 * u, y: b.y - 31 * u }
      const nock = { x: b.x - 6 * u - pull * 2 * u, y: b.y - (4 - pull * 7) * u }
      line(c, top.x, top.y, nock.x, nock.y, a.px(2), PAPER)
      line(c, nock.x, nock.y, b.x - 9 * u, b.y + 34 * u, a.px(2), PAPER)
      if (ready()) {
        const dx = p.x - nock.x
        const dy = p.y - nock.y
        const len = Math.hypot(dx, dy) || 1
        const reach = (22 - pull * 5) * u
        const tip = { x: nock.x + (dx / len) * reach, y: nock.y + (dy / len) * reach }
        line(c, nock.x, nock.y, tip.x, tip.y, 1.1 * u, INK)
        disc(c, tip.x, tip.y, 1.1 * u, INK)
        for (const q of [-1, 1]) line(c, nock.x + (dx / len) * 2 * u, nock.y + (dy / len) * 2 * u, nock.x + q * 2.6 * u, nock.y + 3.6 * u, 1.3 * u, '#f0563f')
      }
      c.beginPath()
      c.moveTo(top.x, top.y)
      c.bezierCurveTo(b.x + 5 * u, b.y - 25 * u, b.x + 2 * u, b.y - 17 * u, b.x + 3 * u, b.y - 8 * u)
      c.bezierCurveTo(b.x + 4 * u, b.y + 4 * u, b.x + 6 * u, b.y + 20 * u, b.x - 9 * u, b.y + 34 * u)
      c.lineWidth = 2.6 * u
      c.lineCap = 'round'
      c.strokeStyle = '#8a5a34'
      c.stroke()
      line(c, b.x + 2.6 * u, b.y - 13 * u, b.x + 3.2 * u, b.y - 2 * u, 4.4 * u, INK)

      // Wind
      c.font = `700 ${a.px(16)}px 'Schibsted Grotesk', sans-serif`
      c.textAlign = 'left'
      c.textBaseline = 'middle'
      c.fillStyle = INK
      const wx = a.px(24)
      const wy = a.px(32)
      c.fillText(wind ? 'Wind' : 'No wind', wx, wy)
      if (wind) {
        const from = wx + a.px(52)
        const mid = from + a.px(42)
        const reach = a.px(10 + Math.abs(wind) * 8) * Math.sign(wind)
        line(c, mid - reach, wy, mid + reach, wy, a.px(3.5), INK)
        for (const q of [-1, 1]) line(c, mid + reach, wy, mid + reach - a.px(8) * Math.sign(wind), wy + q * a.px(7), a.px(3.5), INK)
      }

      // Sight, with a ring that fills as you draw
      if (hand.show && ready() && (!touch || drawn >= 0)) {
        const s = a.px(18)
        for (const [w, colour] of [[6, PAPER], [2.5, INK]] as const) {
          c.beginPath()
          c.arc(p.x, p.y, s, 0, TAU)
          c.lineWidth = a.px(w)
          c.strokeStyle = colour
          c.stroke()
        }
        if (drawn >= 0) {
          c.beginPath()
          c.arc(p.x, p.y, s, -TAU / 4, -TAU / 4 + TAU * drawn)
          c.lineWidth = a.px(6)
          c.strokeStyle = drawn < 1 ? '#f29a2e' : INK
          c.stroke()
        }
        disc(c, p.x, p.y, a.px(4.5), PAPER)
        disc(c, p.x, p.y, a.px(3), INK)
      }
    },
    down(p) {
      touch = p.touch
      Object.assign(hand, { x: p.x, y: p.y - (touch ? a.px(80) : 0), show: true })
      if (ready()) drawn = 0
    },
    move(p) {
      if (p.touch && drawn < 0) return
      touch = p.touch
      Object.assign(hand, { x: p.x, y: p.y - (touch ? a.px(80) : 0), show: true })
    },
    up: loose,
    leave() {
      drawn = -1
      hand.show = false
    },
    key(k, repeat) {
      const m: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
      if (m[k]) {
        hand.x = clamp(hand.x + m[k][0] * 1.4 * a.u, 0, 100)
        hand.y = clamp(hand.y + m[k][1] * 1.4 * a.u, 0, a.H)
      } else if (k === ' ' || k === 'Enter') {
        if (!repeat) {
          if (drawn >= 0) loose()
          else if (ready()) drawn = 0
        }
      } else return false
      touch = false
      hand.show = true
      return true
    },
  }
}
