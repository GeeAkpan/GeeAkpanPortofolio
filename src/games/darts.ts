import { C, clamp, disc, INK, line, PAPER, TAU, type Ctx, type Make, type P } from './engine'

const ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5]
// Ring edges as a share of the board. The thin rings are a little wider than on a real board, to suit thumbs.
const BULL = 0.055
const OUTER = 0.125
const TREBLE = [0.54, 0.64]
const DOUBLE = [0.91, 1]

/** Nine darts, three at a time, with an aim that never quite sits still. */
export const darts: Make = (a) => {
  let left = 9
  let clock = Math.random() * 9
  let wait = 0
  let touch = false
  let holding = false
  let flying: { p: P; t: number } | null = null
  let stuck: P[] = []
  const mid = () => ({ x: 50, y: a.H * 0.5 })
  const R = () => Math.min(100, a.H) * 0.4
  const hand = { x: 50, y: a.H * 0.5, show: false }
  const aim = (): P => ({
    x: hand.x + (Math.sin(clock * 2.1) + Math.sin(clock * 3.7) * 0.6) * R() * 0.085,
    y: hand.y + (Math.cos(clock * 1.7) + Math.sin(clock * 4.3) * 0.6) * R() * 0.085,
  })
  const throwDart = () => {
    if (flying || wait > 0 || left === 0) return
    flying = { p: aim(), t: 0 }
    left--
    a.left(left)
  }
  const land = (p: P) => {
    stuck.push(p)
    const m = mid()
    const d = Math.hypot(p.x - m.x, p.y - m.y) / R()
    const n = ORDER[Math.floor(((Math.atan2(p.x - m.x, m.y - p.y) / TAU + 1 + 1 / 40) % 1) * 20)]
    const y = p.y - 5 * a.u
    if (d < BULL) a.add(50, p.x, y, 'Bullseye 50')
    else if (d < OUTER) a.add(25, p.x, y, 'Outer bull 25')
    else if (d > 1) a.say('Miss', p.x, y)
    else if (d >= TREBLE[0] && d <= TREBLE[1]) a.add(n * 3, p.x, y, `Treble ${n} = ${n * 3}`)
    else if (d >= DOUBLE[0]) a.add(n * 2, p.x, y, `Double ${n} = ${n * 2}`)
    else a.add(n, p.x, y, `${n}`)
    wait = left % 3 === 0 ? 0.95 : 0.2
  }
  a.left(9)

  const dart = (c: Ctx, p: P, k: number) => {
    c.save()
    c.translate(p.x, p.y)
    c.scale(k * a.u, k * a.u)
    c.rotate(0.55)
    line(c, 0, 0, 0, 3.4, 0.5, '#8d8f96')
    line(c, 0, 3.4, 0, 7.4, 1.5, INK)
    line(c, 0, 7.4, 0, 11, 0.6, INK)
    c.beginPath()
    c.moveTo(0, 9)
    c.lineTo(2.2, 11.4)
    c.lineTo(2.2, 14.4)
    c.lineTo(0, 13)
    c.lineTo(-2.2, 14.4)
    c.lineTo(-2.2, 11.4)
    c.closePath()
    c.fillStyle = '#f0563f'
    c.fill()
    c.restore()
  }
  const wedge = (c: Ctx, i: number, from: number, to: number, colour: string) => {
    const s = -TAU / 4 - TAU / 40 + (i * TAU) / 20
    const m = mid()
    c.beginPath()
    c.arc(m.x, m.y, R() * to, s, s + TAU / 20)
    c.arc(m.x, m.y, R() * from, s + TAU / 20, s, true)
    c.closePath()
    c.fillStyle = colour
    c.fill()
  }

  return {
    hideCursor: true,
    update(dt) {
      clock += dt
      if (flying && (flying.t += dt / 0.16) >= 1) {
        const p = flying.p
        flying = null
        land(p)
      }
      if (wait > 0 && (wait -= dt) <= 0 && left % 3 === 0) {
        if (left === 0) return a.end()
        stuck = []
      }
    },
    draw(c) {
      c.fillStyle = C.devrel
      c.fillRect(0, 0, 100, a.H)
      const m = mid()
      disc(c, m.x, m.y + 1.4 * a.u, R() * 1.2, '#7fa9e0')
      disc(c, m.x, m.y, R() * 1.2, INK)
      c.font = `800 ${R() * 0.12}px 'Schibsted Grotesk', sans-serif`
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      ORDER.forEach((n, i) => {
        const odd = i % 2
        wedge(c, i, 0, 1, odd ? PAPER : '#2b2b2b')
        wedge(c, i, TREBLE[0], TREBLE[1], odd ? '#5fae3b' : '#f0563f')
        wedge(c, i, DOUBLE[0], DOUBLE[1], odd ? '#5fae3b' : '#f0563f')
        c.fillStyle = PAPER
        c.fillText(String(n), m.x + Math.sin((i * TAU) / 20) * R() * 1.1, m.y - Math.cos((i * TAU) / 20) * R() * 1.1)
      })
      disc(c, m.x, m.y, R() * OUTER, '#5fae3b')
      disc(c, m.x, m.y, R() * BULL, '#f0563f')
      for (const p of stuck) dart(c, p, 1)
      if (flying) dart(c, { x: flying.p.x, y: flying.p.y + (1 - flying.t) * 14 * a.u }, 1 + (1 - flying.t) * 2.4)
      if (hand.show && !flying && wait <= 0 && left > 0 && (!touch || holding)) {
        const p = aim()
        const r = a.px(13)
        for (const [w, colour] of [[6, PAPER], [2.5, INK]] as const) {
          c.beginPath()
          c.arc(p.x, p.y, r, 0, TAU)
          c.lineWidth = a.px(w)
          c.strokeStyle = colour
          c.stroke()
        }
        disc(c, p.x, p.y, a.px(4), PAPER)
        disc(c, p.x, p.y, a.px(2.5), INK)
      }
    },
    down(p) {
      touch = p.touch
      hand.show = true
      holding = true
      // On a phone the aim sits above the finger, so the finger does not cover it
      Object.assign(hand, { x: p.x, y: p.y - (touch ? a.px(70) : 0) })
      if (!touch) throwDart()
    },
    move(p) {
      if (p.touch && !holding) return
      touch = p.touch
      hand.show = true
      Object.assign(hand, { x: p.x, y: p.y - (touch ? a.px(70) : 0) })
    },
    up() {
      if (touch && holding) throwDart()
      holding = false
    },
    leave() {
      holding = false
      hand.show = false
    },
    key(k) {
      const mv: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
      if (mv[k]) {
        hand.x = clamp(hand.x + mv[k][0] * R() * 0.05, 0, 100)
        hand.y = clamp(hand.y + mv[k][1] * R() * 0.05, 0, a.H)
      } else if (k === ' ' || k === 'Enter') throwDart()
      else return false
      touch = false
      hand.show = true
      return true
    },
  }
}
