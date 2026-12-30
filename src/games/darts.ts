import { C, clamp, disc, INK, line, PAPER, TAU, type Ctx, type Make, type P } from './engine'

const ORDER = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5]
// Ring edges as a share of the board. The thin rings are a little wider than on a real board, to suit thumbs.
const BULL = 0.055
const OUTER = 0.125
const TREBLE = [0.54, 0.64]
const DOUBLE = [0.91, 1]

type Hit = { n: number; ring: 'single' | 'double' | 'treble' | 'outer' | 'bull' | 'miss'; points: number }
type Round = { name: string; wants: (h: Hit) => boolean; glow: (i: number) => [number, number][]; bull?: boolean }
const number = (n: number): Round => ({ name: `${n}s`, wants: (h) => h.n === n, glow: (i) => (ORDER[i] === n ? [[OUTER, 1]] : []) })

// Halve It: each round names a target. Only that target counts, and three misses cut the score in half.
const ROUNDS: Round[] = [
  number(20),
  number(16),
  { name: 'any double', wants: (h) => h.ring === 'double' || h.ring === 'bull', glow: () => [[DOUBLE[0], DOUBLE[1]]] },
  number(17),
  { name: 'any treble', wants: (h) => h.ring === 'treble', glow: () => [[TREBLE[0], TREBLE[1]]] },
  number(19),
  { name: 'bullseye', wants: (h) => h.ring === 'bull' || h.ring === 'outer', glow: () => [], bull: true },
]
const START = 40

/** The pub game Halve It: 21 darts, seven targets, and a hand you steady by holding your breath. */
export const darts: Make = (a) => {
  let left = ROUNDS.length * 3
  let scored = false // has this round hit its target yet
  let breath = -1 // seconds held, or -1
  let clock = Math.random() * 9
  let wait = 0
  let touch = false
  let holding = false
  let flying: { p: P; t: number } | null = null
  let stuck: P[] = []
  const mid = () => ({ x: 50, y: a.H * 0.5 })
  const R = () => Math.min(100, a.H) * 0.4
  const hand = { x: 50, y: a.H * 0.5, show: false }
  const now = () => ROUNDS[Math.min(ROUNDS.length - 1, Math.floor((ROUNDS.length * 3 - left - (flying || wait > 0 ? 1 : 0)) / 3))]
  // Holding steadies the hand for about a second and a half, then it starts to shake
  const sway = () => {
    if (breath < 0) return 1
    return breath < 0.8 ? 1 - breath * 0.95 : breath < 1.6 ? 0.24 : Math.min(1.7, 0.24 + (breath - 1.6) * 0.9)
  }
  const aim = (): P => ({
    x: hand.x + (Math.sin(clock * 2.1) + Math.sin(clock * 3.7) * 0.6) * R() * 0.1 * sway(),
    y: hand.y + (Math.cos(clock * 1.7) + Math.sin(clock * 4.3) * 0.6) * R() * 0.1 * sway(),
  })
  const throwDart = () => {
    if (flying || wait > 0 || left === 0) return
    flying = { p: aim(), t: 0 }
    breath = -1
    left--
    a.left(left)
  }
  const read = (p: P): Hit => {
    const m = mid()
    const d = Math.hypot(p.x - m.x, p.y - m.y) / R()
    const n = ORDER[Math.floor(((Math.atan2(p.x - m.x, m.y - p.y) / TAU + 1 + 1 / 40) % 1) * 20)]
    if (d < BULL) return { n: 25, ring: 'bull', points: 50 }
    if (d < OUTER) return { n: 25, ring: 'outer', points: 25 }
    if (d > 1) return { n: 0, ring: 'miss', points: 0 }
    if (d >= TREBLE[0] && d <= TREBLE[1]) return { n, ring: 'treble', points: n * 3 }
    if (d >= DOUBLE[0]) return { n, ring: 'double', points: n * 2 }
    return { n, ring: 'single', points: n }
  }
  const label = (h: Hit) => (h.ring === 'bull' ? 'Bullseye' : h.ring === 'outer' ? 'Outer bull' : h.ring === 'single' ? `${h.n}` : `${h.ring === 'treble' ? 'Treble' : 'Double'} ${h.n}`)
  const land = (p: P) => {
    const round = now()
    stuck.push(p)
    const h = read(p)
    const y = p.y - 5 * a.u
    if (round.wants(h)) {
      scored = true
      a.add(h.points, p.x, y, `${label(h)} +${h.points}`)
    } else a.say(h.ring === 'miss' ? 'Off the board' : label(h), p.x, y)
    wait = left % 3 === 0 ? 1.1 : 0.2
    if (left % 3 === 0 && !scored) {
      const half = Math.ceil(a.score() / 2)
      a.add(-half, 50, a.H * 0.5, `No ${round.name}. Score halved`)
      wait = 1.5
    }
  }
  a.start(START)
  a.left(left)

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
      if (breath >= 0) breath += dt
      if (flying && (flying.t += dt / 0.16) >= 1) {
        const p = flying.p
        flying = null
        land(p)
      }
      if (wait > 0 && (wait -= dt) <= 0 && left % 3 === 0) {
        if (left === 0) return a.end()
        stuck = []
        scored = false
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
      // Light up what counts this round
      const round = now()
      c.globalAlpha = 0.5 + Math.sin(clock * 5) * 0.2
      for (let i = 0; i < 20; i++) for (const [from, to] of round.glow(i)) wedge(c, i, from, to, C.engineering)
      if (round.bull) disc(c, m.x, m.y, R() * OUTER, C.engineering)
      c.globalAlpha = 1
      const at = Math.min(ROUNDS.length, ROUNDS.indexOf(round) + 1)
      c.textAlign = 'left'
      c.fillStyle = INK
      c.font = `500 ${a.px(15)}px 'Schibsted Grotesk', sans-serif`
      c.fillText(`Round ${at} of ${ROUNDS.length}`, a.px(22), a.px(28))
      c.font = `800 ${a.px(24)}px 'Schibsted Grotesk', sans-serif`
      c.fillText(`Hit ${round.name}`, a.px(22), a.px(53))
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
        if (breath >= 0) {
          c.beginPath()
          c.arc(p.x, p.y, r + a.px(7), -TAU / 4, -TAU / 4 + TAU * Math.max(0, 1 - breath / 3))
          c.lineWidth = a.px(5)
          c.strokeStyle = breath < 0.8 ? '#f29a2e' : breath < 1.6 ? '#5fae3b' : '#f0563f'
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
      if (!flying && wait <= 0) breath = 0
    },
    move(p) {
      if (p.touch && !holding) return
      touch = p.touch
      hand.show = true
      Object.assign(hand, { x: p.x, y: p.y - (touch ? a.px(70) : 0) })
    },
    up() {
      if (holding && breath >= 0) throwDart()
      holding = false
      breath = -1
    },
    leave() {
      holding = false
      breath = -1
      hand.show = false
    },
    key(k, repeat) {
      const mv: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
      if (mv[k]) {
        hand.x = clamp(hand.x + mv[k][0] * R() * 0.05, 0, 100)
        hand.y = clamp(hand.y + mv[k][1] * R() * 0.05, 0, a.H)
      } else if (k === ' ' || k === 'Enter') {
        if (repeat) return true
        if (breath >= 0) throwDart()
        else if (!flying && wait <= 0) breath = 0
      } else return false
      touch = false
      hand.show = true
      return true
    },
  }
}
