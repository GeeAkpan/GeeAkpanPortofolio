// 9-ball pool. The table is 200 x 100 and lies sideways on wide screens and upright on phones. Hit the lowest ball first;
// whoever pockets the 9 on a fair shot wins. The computer tries its shots on the same physics before it plays one.
import type { Level } from './chess'
import { clamp, disc, INK, line, PAPER, rnd, TAU, type Ctx, type Make, type P } from './engine'

export type Ball = { x: number; y: number; vx: number; vy: number; in: boolean }
export const R = 2.8
const L = 200
const W = 100
const STEP = 1 / 200
const FAST = 430
const POCKETS: (P & { r: number })[] = [
  { x: -1, y: -1, r: 6.3 }, { x: 100, y: -2, r: 6 }, { x: 201, y: -1, r: 6.3 },
  { x: -1, y: 101, r: 6.3 }, { x: 100, y: 102, r: 6 }, { x: 201, y: 101, r: 6.3 },
]
const COLOURS = ['#fffdf8', '#f2c230', '#2f62c9', '#d8412f', '#6b3fa0', '#ee7d2b', '#2c8a4b', '#8b2f2b', '#1c1c1c', '#f2c230']

export function rack(): Ball[] {
  const gap = R * 1.01
  const spots: P[] = []
  for (const [col, n] of [1, 2, 3, 2, 1].entries()) for (let i = 0; i < n; i++) spots.push({ x: 146 + col * gap * 1.75, y: 50 + (i * 2 - n + 1) * gap })
  // The 1 is at the front, the 9 in the middle, the rest anywhere
  const rest = [2, 3, 4, 5, 6, 7, 8].sort(() => Math.random() - 0.5)
  const order = spots.map((_, i) => (i === 0 ? 1 : i === 4 ? 9 : rest.pop()!))
  const balls: Ball[] = Array.from({ length: 10 }, () => ({ x: 45, y: 50, vx: 0, vy: 0, in: false }))
  spots.forEach((p, i) => Object.assign(balls[order[i]], { x: p.x + rnd(-0.03, 0.03), y: p.y + rnd(-0.03, 0.03) }))
  return balls
}
export const lowest = (b: Ball[]) => b.findIndex((x, i) => i > 0 && !x.in)

export type Shot = { first: number; rail: boolean; sunk: number[] }
/** Moves everything by one small step. Returns false once all balls are still. */
export function step(b: Ball[], shot: Shot, hit?: (kind: 'ball' | 'rail' | 'in', force: number, i: number) => void): boolean {
  let moving = false
  for (let i = 0; i < b.length; i++) {
    const o = b[i]
    if (o.in) continue
    const v = Math.hypot(o.vx, o.vy)
    if (!v) continue
    const slow = Math.max(0, v - (22 + v * 0.32) * STEP)
    if (slow < 0.8) {
      o.vx = o.vy = 0
      continue
    }
    moving = true
    o.vx *= slow / v
    o.vy *= slow / v
    o.x += o.vx * STEP
    o.y += o.vy * STEP
    if (POCKETS.some((p) => Math.hypot(o.x - p.x, o.y - p.y) < p.r)) {
      o.in = true
      o.vx = o.vy = 0
      shot.sunk.push(i)
      hit?.('in', v, i)
      continue
    }
    const rail = (at: number, max: number, vel: number): [number, number] => {
      if ((at > R || vel > 0) && (at < max - R || vel < 0)) return [at, vel]
      if (shot.first) shot.rail = true
      hit?.('rail', Math.abs(vel), i)
      return [clamp(at, R, max - R), -vel * 0.78]
    }
    ;[o.x, o.vx] = rail(o.x, L, o.vx)
    ;[o.y, o.vy] = rail(o.y, W, o.vy)
  }
  if (!moving) return false
  for (let i = 0; i < b.length; i++) {
    if (b[i].in) continue
    for (let j = i + 1; j < b.length; j++) {
      if (b[j].in) continue
      const p = b[i]
      const q = b[j]
      const dx = q.x - p.x
      const dy = q.y - p.y
      const d2 = dx * dx + dy * dy
      if (d2 >= 4 * R * R || !d2) continue
      const d = Math.sqrt(d2)
      const nx = dx / d
      const ny = dy / d
      const push = R - d / 2
      p.x -= nx * push
      p.y -= ny * push
      q.x += nx * push
      q.y += ny * push
      const v = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny
      if (v <= 0) continue
      const k = v * 0.97
      p.vx -= k * nx
      p.vy -= k * ny
      q.vx += k * nx
      q.vy += k * ny
      if (i === 0 && !shot.first) shot.first = j
      hit?.('ball', v, j)
    }
  }
  return true
}
export const strike = (b: Ball[], angle: number, power: number) => {
  b[0].vx = Math.cos(angle) * (30 + power * (FAST - 30))
  b[0].vy = Math.sin(angle) * (30 + power * (FAST - 30))
}
/** What went wrong, or '' for a fair shot. `target` was the lowest ball before the shot. */
export function foul(shot: Shot, target: number): string {
  if (shot.sunk.includes(0)) return 'The white ball went in'
  if (!shot.first) return 'No ball was hit'
  if (shot.first !== target) return `The ${target} had to be hit first`
  if (!shot.rail && !shot.sunk.length) return 'No ball reached a cushion'
  return ''
}
const copy = (b: Ball[]) => b.map((x) => ({ ...x }))
const free = (b: Ball[], p: P, skip = 0) => p.x >= R && p.x <= L - R && p.y >= R && p.y <= W - R && !POCKETS.some((k) => Math.hypot(k.x - p.x, k.y - p.y) < k.r + 1) && b.every((o, i) => i === skip || o.in || Math.hypot(o.x - p.x, o.y - p.y) > 2 * R + 0.1)
/** True when a ball can travel from one point to another without touching anything but the balls in `skip`. */
function clear(b: Ball[], from: P, to: P, skip: number[]): boolean {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const len = Math.hypot(dx, dy) || 1
  return b.every((o, i) => {
    if (o.in || skip.includes(i)) return true
    const t = clamp(((o.x - from.x) * dx + (o.y - from.y) * dy) / (len * len), 0, 1)
    return Math.hypot(from.x + dx * t - o.x, from.y + dy * t - o.y) > 2 * R
  })
}
type Aim = { angle: number; power: number; ease: number }
/** Straight shots at the target ball, the easiest first. */
function pots(b: Ball[], n: number): Aim[] {
  const cue = b[0]
  const o = b[n]
  const list: Aim[] = []
  for (const k of POCKETS) {
    const aim = { x: clamp(k.x, 0.8, L - 0.8), y: clamp(k.y, 0.8, W - 0.8) }
    const d = Math.hypot(aim.x - o.x, aim.y - o.y) || 1
    const ghost = { x: o.x - ((aim.x - o.x) / d) * 2 * R, y: o.y - ((aim.y - o.y) / d) * 2 * R }
    const far = Math.hypot(ghost.x - cue.x, ghost.y - cue.y) || 1
    const cut = ((ghost.x - cue.x) * (aim.x - o.x) + (ghost.y - cue.y) * (aim.y - o.y)) / (far * d)
    if (cut < 0.2 || !clear(b, cue, ghost, [0, n]) || !clear(b, o, aim, [0, n])) continue
    const angle = Math.atan2(ghost.y - cue.y, ghost.x - cue.x)
    const ease = cut * cut * 100 - far * 0.18 - d * 0.3
    const need = clamp(((far + d / cut) / 330) ** 0.75 / cut, 0.16, 0.8)
    for (const p of [need, need * 1.35, need * 1.9]) list.push({ angle, power: Math.min(1, p), ease })
  }
  return list.sort((x, y) => y.ease - x.ease)
}
function tryShot(b: Ball[], angle: number, power: number, target: number): number {
  const t = copy(b)
  const shot: Shot = { first: 0, rail: false, sunk: [] }
  strike(t, angle, power)
  for (let i = 0; i < 2600 && step(t, shot); i++);
  if (foul(shot, target)) return -100
  if (t[9].in) return 1000
  if (!shot.sunk.length) return -(pots(t, lowest(t))[0]?.ease ?? -30) * 0.3
  return 60 + (pots(t, lowest(t))[0]?.ease ?? -40) * 0.4
}
const WOBBLE: Record<Level, number> = { easy: 0.034, medium: 0.012, hard: 0.0035 }
export function plan(b: Ball[], level: Level, ms = 260): { angle: number; power: number } {
  const n = lowest(b)
  const end = performance.now() + ms
  let best = { angle: Math.atan2(b[n].y - b[0].y, b[n].x - b[0].x), power: 0.5 }
  let top = -Infinity
  const look = (angle: number, power: number, bonus = 0) => {
    const v = tryShot(b, angle, power, n) + bonus
    if (v > top) {
      top = v
      best = { angle, power }
    }
  }
  const list = pots(b, n)
  for (const s of level === 'easy' ? list.slice(0, 2) : list) {
    if (performance.now() > end) break
    // Easy shots are worth more: they still go in when the hand shakes
    look(s.angle, s.power, s.ease * (level === 'hard' ? 0.35 : 0.6))
  }
  // Nothing on: look all around for any fair hit, cushions included
  if (top < 40) for (let i = 0; i < 260 && performance.now() < end; i++) {
    const near = i < 60
    look(near ? Math.atan2(b[n].y - b[0].y, b[n].x - b[0].x) + rnd(-0.09, 0.09) : rnd(0, TAU), rnd(0.25, 0.9))
    if (level === 'easy' && top > -50 && i > 20) break
  }
  return { angle: best.angle + (Math.random() + Math.random() + Math.random() - 1.5) * 1.6 * WOBBLE[level], power: clamp(best.power * rnd(0.96, 1.04), 0.05, 1) }
}
/** Where the computer puts the white ball after your foul. */
export function place(b: Ball[], level: Level): P {
  const n = lowest(b)
  let best: P | null = null
  let top = -Infinity
  for (let i = 0; i < (level === 'easy' ? 6 : 160) || !best; i++) {
    const p = { x: rnd(R, L - R), y: rnd(R, W - R) }
    if (!free(b, p)) continue
    const t = copy(b)
    Object.assign(t[0], p, { in: false })
    const v = pots(t, n)[0]?.ease ?? -100
    if (v > top) {
      top = v
      best = p
    }
  }
  return best
}

export type Told = { text: string; note: string; next: number }
export const nineball = (level: Level, tell: (t: Told) => void): Make => (a) => {
  const b = rack()
  let phase: 'aim' | 'place' | 'roll' | 'wait' | 'over' = 'aim'
  let mine = true
  let breaking = true
  let angle = 0
  let power = 0
  let pulling = false
  let turning = false
  let holding = false
  let clock = 0
  let spare = 0
  let target = 1
  let shot: Shot = { first: 0, rail: false, sunk: [] }
  let next: { angle: number; power: number } | null = null
  const drops: { x: number; y: number; t: number; i: number }[] = []
  let keyed = 0.5

  // Table to screen. The strip beside the table holds the power bar.
  const view = () => {
    const tall = a.H > 105
    const bar = a.px(54)
    const rim = 7
    const w = tall ? W + rim * 2 : L + rim * 2
    const h = tall ? L + rim * 2 : W + rim * 2
    const k = Math.min((100 - bar) / (w + 3), a.H / (h + 3))
    const x0 = bar + (100 - bar - w * k) / 2 + rim * k
    const y0 = (a.H - h * k) / 2 + rim * k
    return { tall, bar, k, x0, y0, h: h * k }
  }
  const toTable = (p: P): P => {
    const v = view()
    const x = (p.x - v.x0) / v.k
    const y = (p.y - v.y0) / v.k
    return v.tall ? { x: L - y, y: x } : { x, y }
  }
  const toScreen = (p: P): P => {
    const v = view()
    return v.tall ? { x: v.x0 + p.y * v.k, y: v.y0 + (L - p.x) * v.k } : { x: v.x0 + p.x * v.k, y: v.y0 + p.y * v.k }
  }
  const say = (note: string) => {
    const n = lowest(b)
    tell({ next: n, note, text: mine ? (phase === 'place' ? 'Place the white ball' : breaking ? 'Your break' : 'Your turn') : 'Computer’s turn' })
  }
  const fire = (ang: number, pow: number) => {
    target = lowest(b)
    shot = { first: 0, rail: false, sunk: [] }
    strike(b, ang, pow)
    phase = 'roll'
    breaking = false
    power = 0
    clock = 0
  }
  const face = () => {
    const n = lowest(b)
    angle = Math.atan2(b[n].y - b[0].y, b[n].x - b[0].x)
  }
  const settle = () => {
    const bad = foul(shot, target)
    const nine = shot.sunk.includes(9)
    if (nine && !bad) {
      phase = 'over'
      a.start(mine ? 1 : 0)
      tell({ next: 9, note: mine ? 'You pocketed the 9' : 'The computer pocketed the 9', text: mine ? 'You won' : 'The computer won' })
      a.end()
      return
    }
    if (nine) {
      // Pocketed on a foul: the 9 goes back on its spot
      const p = { x: 150, y: 50 }
      while (!free(b, p, 9) && p.x < L - R) p.x += 0.5
      while (!free(b, p, 9)) p.x -= 0.5
      Object.assign(b[9], p, { in: false })
    }
    const who = mine ? 'You' : 'The computer'
    const got = shot.sunk.filter((i) => i && i !== 9)
    if (bad) {
      mine = !mine
      phase = mine ? 'place' : 'wait'
      if (b[0].in || mine) {
        const p = { x: 45, y: 50 }
        while (!free(b, p)) p.y = rnd(R, W - R)
        Object.assign(b[0], p, { in: false })
      }
      if (!mine) Object.assign(b[0], place(b, level))
      say(`Foul: ${bad.charAt(0).toLowerCase()}${bad.slice(1)}.`)
    } else {
      if (!got.length) mine = !mine
      phase = mine ? 'aim' : 'wait'
      say(got.length ? `${who} pocketed the ${got.join(' and ')}.` : '')
    }
    clock = 0
    next = null
    if (mine) face()
  }
  face()
  // Called a moment later, so the page can update itself first
  queueMicrotask(() => say(''))

  const onBar = (p: P) => p.x < view().bar
  const pull = (p: P) => {
    const v = view()
    return clamp((p.y - (a.H / 2 - v.h * 0.36)) / (v.h * 0.72), 0, 1)
  }
  const drawBall = (c: Ctx, i: number, x: number, y: number, r: number) => {
    disc(c, x + r * 0.16, y + r * 0.22, r, '#00000038')
    if (i === 9) {
      disc(c, x, y, r, PAPER)
      c.save()
      c.beginPath()
      c.arc(x, y, r, 0, TAU)
      c.clip()
      c.fillStyle = COLOURS[9]
      c.fillRect(x - r, y - r * 0.62, r * 2, r * 1.24)
      c.restore()
    } else disc(c, x, y, r, COLOURS[i])
    if (i) {
      disc(c, x, y, r * 0.55, PAPER)
      c.fillStyle = INK
      c.font = `800 ${r * 0.95}px 'Schibsted Grotesk', sans-serif`
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText(String(i), x, y + r * 0.06)
    }
    disc(c, x - r * 0.38, y - r * 0.42, r * 0.17, '#ffffffb0')
  }

  return {
    update(dt) {
      for (const d of drops) d.t += dt
      if (phase === 'roll') {
        spare = Math.min(spare + dt, 0.1)
        while (spare >= STEP) {
          spare -= STEP
          const go = step(b, shot, (kind, _force, i) => {
            if (kind === 'in') drops.push({ x: b[i].x, y: b[i].y, t: 0, i })
          })
          if (!go) {
            clock += STEP
            if (clock > 0.35) {
              spare = 0
              settle()
              break
            }
          }
        }
      } else if (phase === 'wait') {
        clock += dt
        if (!next && clock > 0.35) {
          next = plan(b, level)
          angle = next.angle
          clock = 0.4
        }
        if (next) {
          power = next.power * clamp((clock - 0.9) / 0.5, 0, 1)
          if (clock > 1.5) fire(next.angle, next.power)
        }
      }
    },
    down(p) {
      if (!mine) return
      const t = toTable(p)
      if ((phase === 'aim' || phase === 'place') && onBar(p)) {
        phase = 'aim'
        say('')
        pulling = true
        power = pull(p)
      } else if (phase === 'place' && Math.hypot(t.x - b[0].x, t.y - b[0].y) < (p.touch ? 14 : 8)) holding = true
      else if (phase === 'aim' || phase === 'place') {
        turning = true
        this.move!(p)
      }
    },
    move(p) {
      const t = toTable(p)
      if (pulling) power = pull(p)
      else if (holding) {
        const spot = { x: clamp(t.x, R, L - R), y: clamp(t.y, R, W - R) }
        if (free(b, spot)) Object.assign(b[0], spot)
        face()
      } else if (turning && Math.hypot(t.x - b[0].x, t.y - b[0].y) > R) angle = Math.atan2(t.y - b[0].y, t.x - b[0].x)
    },
    up() {
      if (pulling && power > 0.06) fire(angle, power)
      else power = 0
      pulling = turning = holding = false
    },
    leave() {
      if (pulling) power = 0
      pulling = turning = holding = false
    },
    key(key, repeat) {
      if (!mine || (phase !== 'aim' && phase !== 'place')) return key === ' '
      const turn = { ArrowLeft: -1, ArrowRight: 1 }[key]
      if (turn) angle += turn * (repeat ? 0.03 : 0.006)
      else if (key === 'ArrowUp' || key === 'ArrowDown') power = keyed = clamp(keyed + (key === 'ArrowUp' ? 0.04 : -0.04), 0.08, 1)
      else if (key === ' ' || key === 'Enter') {
        if (!repeat) fire(angle, keyed)
      } else return false
      return true
    },
    draw(c) {
      const v = view()
      const r = R * v.k
      const A = toScreen({ x: 0, y: 0 })
      const B = toScreen({ x: L, y: W })
      const x = Math.min(A.x, B.x)
      const y = Math.min(A.y, B.y)
      const w = Math.abs(B.x - A.x)
      const h = Math.abs(B.y - A.y)
      const box = (o: number, rad: number, fill: string) => {
        c.beginPath()
        c.roundRect(x - o * v.k, y - o * v.k, w + o * 2 * v.k, h + o * 2 * v.k, rad * v.k)
        c.fillStyle = fill
        c.fill()
      }
      box(7, 8, '#5a3a22')
      box(2.6, 3, '#2c7c55')
      box(0, 0.5, '#379a69')
      for (const p of POCKETS) {
        const s = toScreen({ x: clamp(p.x, -1.2, L + 1.2), y: clamp(p.y, -2, W + 2) })
        disc(c, s.x, s.y, 5 * v.k, INK)
      }
      for (let i = 1; i < 8; i++) if (i !== 4) for (const e of [-4.8, W + 4.8]) {
        const s = toScreen({ x: i * 25, y: e })
        disc(c, s.x, s.y, 0.7 * v.k, '#ffffff90')
      }
      const cue = toScreen(b[0])
      const n = lowest(b)
      if (phase === 'aim' || phase === 'place' || (phase === 'wait' && next)) {
        // Where the white ball goes and which way the first ball leaves
        const dx = Math.cos(angle)
        const dy = Math.sin(angle)
        let far = Math.min(dx > 0 ? (L - R - b[0].x) / dx : dx < 0 ? (R - b[0].x) / dx : 1e9, dy > 0 ? (W - R - b[0].y) / dy : dy < 0 ? (R - b[0].y) / dy : 1e9)
        let hit = 0
        b.forEach((o, i) => {
          if (!i || o.in) return
          const t = (o.x - b[0].x) * dx + (o.y - b[0].y) * dy
          const off = Math.abs((o.x - b[0].x) * dy - (o.y - b[0].y) * dx)
          if (t <= 0 || off >= 2 * R) return
          const d = t - Math.sqrt(4 * R * R - off * off)
          if (d < far) {
            far = Math.max(0, d)
            hit = i
          }
        })
        const g = { x: b[0].x + dx * far, y: b[0].y + dy * far }
        const s = toScreen(g)
        if (phase !== 'wait') {
          line(c, cue.x, cue.y, s.x, s.y, a.px(1.5), '#ffffffb0')
          c.beginPath()
          c.arc(s.x, s.y, r, 0, TAU)
          c.lineWidth = a.px(1.5)
          c.strokeStyle = hit && hit !== n ? '#ff9a86' : '#ffffffd0'
          c.stroke()
          if (hit) {
            const nx = (b[hit].x - g.x) / (2 * R)
            const ny = (b[hit].y - g.y) / (2 * R)
            const o = toScreen(b[hit])
            const e = toScreen({ x: b[hit].x + nx * 15, y: b[hit].y + ny * 15 })
            line(c, o.x, o.y, e.x, e.y, a.px(2), hit === n ? '#ffe070' : '#ff9a86')
          }
        }
        // The cue
        const tail = (d: number) => toScreen({ x: b[0].x - dx * d, y: b[0].y - dy * d })
        const back = R + 2 + power * 22
        const p0 = tail(back)
        const p1 = tail(back + 78)
        const p2 = tail(back + 3)
        line(c, p0.x, p0.y, p1.x, p1.y, 1.9 * v.k, '#8a5a34')
        line(c, p0.x, p0.y, tail(back + 44).x, tail(back + 44).y, 1.6 * v.k, '#e8c48f')
        line(c, p0.x, p0.y, p2.x, p2.y, 1.6 * v.k, '#6f9fe0')
      }
      if (n > 0 && phase !== 'roll') {
        const s = toScreen(b[n])
        c.beginPath()
        c.arc(s.x, s.y, r * 1.45, 0, TAU)
        c.lineWidth = a.px(2.5)
        c.strokeStyle = '#ffe070'
        c.stroke()
      }
      b.forEach((o, i) => {
        if (o.in) return
        const s = toScreen(o)
        drawBall(c, i, s.x, s.y, r)
      })
      for (const d of drops) if (d.t < 0.22) {
        const s = toScreen(d)
        drawBall(c, d.i, s.x, s.y, r * (1 - d.t / 0.22))
      }
      if (phase === 'place' && mine) {
        c.beginPath()
        c.arc(cue.x, cue.y, r * 1.9, 0, TAU)
        c.lineWidth = a.px(2.5)
        c.setLineDash([a.px(5), a.px(5)])
        c.strokeStyle = PAPER
        c.stroke()
        c.setLineDash([])
      }
      // Power bar
      const bx = v.bar * 0.42
      const y0 = a.H / 2 - v.h * 0.36
      const len = v.h * 0.72
      const live = mine && (phase === 'aim' || phase === 'place')
      c.globalAlpha = live ? 1 : 0.35
      const bw = a.px(18)
      c.beginPath()
      c.roundRect(bx - bw / 2, y0 - bw / 2, bw, len + bw, bw / 2)
      c.fillStyle = '#14141424'
      c.fill()
      if (power > 0) line(c, bx, y0, bx, y0 + len * power, bw * 0.62, power > 0.75 ? '#e2533c' : power > 0.4 ? '#f0963c' : '#5fae3b')
      disc(c, bx, y0 + len * power, a.px(17), INK)
      c.fillStyle = PAPER
      c.beginPath()
      const ky = y0 + len * power
      const t = a.px(6)
      c.moveTo(bx - t, ky - t * 0.5)
      c.lineTo(bx + t, ky - t * 0.5)
      c.lineTo(bx, ky + t * 0.8)
      c.fill()
      c.globalAlpha = 1
    },
  }
}
