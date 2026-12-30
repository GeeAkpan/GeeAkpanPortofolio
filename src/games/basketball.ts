import { C, clamp, disc, INK, line, PAPER, TAU, type Ctx, type Make, type P } from './engine'

/*
 * Free throws in real 3D: x runs right, y runs down and z runs away from you, all measured in `u`. Things shrink with
 * distance, and the ball bounces off a round rim and a backboard.
 */
const FAR = 180 // from you to the middle of the hoop
const SMALL = 0.45 // how much smaller things look over there
const BALL = 11
const RIM = 25
const LOFT = 48 * (Math.PI / 180)
const TIME = 1.05 // flight time of a perfect shot
const SPOTS = [0, -26, 30, 0, 46, -44, 20, -58, 58, 0]

export const basketball: Make = (a) => {
  let left = 10
  let goals = 0
  let clock = 0
  let net = 0
  let settle = 0
  const b = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, spin: 0, live: false, touched: false, scored: false, bounces: 0, age: 0 }

  // Screen layout, turned into world heights
  const tall = () => a.H / a.u
  const eye = () => tall() * 0.3
  const rimY = () => (tall() * 0.5 - eye()) / SMALL
  const floorY = () => (tall() * 0.88 - eye()) / SMALL
  const startY = () => tall() - 15 - eye()
  // From the fifth goal the hoop slides from side to side
  const hoopX = () => (goals > 4 ? Math.sin(clock * 0.9) * 34 : 0)
  const scale = (z: number) => 1 / (1 + (z / FAR) * (1 / SMALL - 1))
  const show = (x: number, y: number, z: number) => {
    const k = scale(z)
    return { x: 50 + x * k * a.u, y: (eye() + y * k) * a.u, k: k * a.u }
  }

  const g = () => (2 * (FAR * Math.tan(LOFT) - (startY() - rimY()))) / TIME ** 2
  const place = () => Object.assign(b, { x: (SPOTS[10 - left] ?? 0) * Math.min(1, 100 / a.u / 130), y: startY(), z: 0, vx: 0, vy: 0, vz: 0, spin: 0, live: false, touched: false, scored: false, bounces: 0, age: 0 })
  place()
  a.left(10)

  // The throw: `side` is how far the swipe leans, `power` its length from 0 to 1. Just over half is a perfect distance.
  const speeds = (side: number, power: number) => {
    const push = 0.74 + power * 0.46
    const vz = (FAR / TIME) * push
    return { vx: vz * Math.tan(side) * 0.5, vy: -vz * Math.tan(LOFT), vz }
  }
  let start: P | null = null
  let keys = false
  const aim = { side: 0, power: 0 }
  const ready = () => !b.live && left > 0
  const shoot = () => {
    if (!ready() || aim.power < 0.08) return
    Object.assign(b, speeds(aim.side, aim.power), { live: true })
    left--
    a.left(left)
  }

  const step = (h: number) => {
    const py = b.y
    b.vy += g() * h
    b.x += b.vx * h
    b.y += b.vy * h
    b.z += b.vz * h
    b.spin += h * 5
    const hx = hoopX()
    const ry = rimY()
    const dx = b.x - hx
    const dz = b.z - FAR
    const flat = Math.hypot(dx, dz) || 0.001
    // Nearest point on the round rim
    if (!b.scored) {
      const nx = dx - (dx / flat) * RIM
      const nz = dz - (dz / flat) * RIM
      const ny = b.y - ry
      const d = Math.hypot(nx, ny, nz)
      if (d < BALL && d > 0) {
        const v = (b.vx * nx + b.vy * ny + b.vz * nz) / d
        if (v < 0) {
          b.touched = true
          for (const [p, q, n] of [['x', 'vx', nx], ['y', 'vy', ny], ['z', 'vz', nz]] as const) {
            b[q] -= (1.5 * v * n) / d
            b[p] += ((BALL - d) * n) / d
          }
        }
      }
      if (py < ry && b.y >= ry && flat < RIM) {
        b.scored = true
        goals++
        net = 0.5
        settle = 0.75
        b.vx *= 0.15
        b.vz *= 0.1
        b.vy *= 0.55
        const p = show(hx, ry - 46, FAR)
        a.add(b.touched ? 2 : 3, p.x, p.y, b.touched ? '+2' : 'Swish +3')
        const q = show(hx, ry + 20, FAR)
        a.burst(q.x, q.y, C.community, 14)
      }
    }
    const board = FAR + RIM + 4
    if (b.vz > 0 && b.z + BALL > board && b.z < board + 14 && Math.abs(dx) < 62 && b.y > ry - 76 && b.y < ry + 12) {
      b.z = board - BALL
      b.vz *= -0.5
      b.touched = true
    }
    if (b.y > floorY() - BALL) {
      b.y = floorY() - BALL
      b.vy *= -0.6
      b.bounces++
    }
  }

  const drawBall = (c: Ctx) => {
    const p = show(b.x, b.y, b.z)
    const r = BALL * p.k
    c.save()
    c.translate(p.x, p.y)
    c.rotate(-0.35)
    disc(c, 0, 0, r, '#f0803c')
    c.beginPath()
    c.arc(0, 0, r, 0, TAU)
    c.clip()
    c.lineWidth = r * 0.085
    c.strokeStyle = INK
    // Seams roll towards you as the ball spins
    for (let i = 0; i < 3; i++) {
      const y = Math.cos(b.spin + (i * Math.PI) / 3)
      c.beginPath()
      c.ellipse(0, 0, r, Math.abs(y) * r, 0, y > 0 ? 0 : Math.PI, y > 0 ? Math.PI : TAU)
      c.stroke()
    }
    c.beginPath()
    c.moveTo(0, -r)
    c.lineTo(0, r)
    c.stroke()
    c.restore()
    c.beginPath()
    c.arc(p.x, p.y, r, 0, TAU)
    c.lineWidth = r * 0.085
    c.strokeStyle = INK
    c.stroke()
  }

  return {
    update(dt) {
      clock += dt
      net = Math.max(0, net - dt)
      if (!b.live) return
      b.age += dt
      for (let i = 0; i < 8; i++) step(dt / 8)
      if (settle > 0) settle -= dt
      if (b.scored ? settle <= 0 : b.bounces >= 2 || b.age > 3.2) {
        if (!b.scored) {
          const p = show(clamp(b.x, -80, 80), rimY(), FAR)
          a.say('Miss', p.x, p.y + 30 * a.u)
        }
        if (left === 0) return a.end()
        place()
      }
    },
    draw(c) {
      const hx = hoopX()
      const ry = rimY()
      const u = a.u
      // Hall
      c.fillStyle = C.engineering
      c.fillRect(0, 0, 100, a.H)
      const back = a.H * 0.76
      c.fillStyle = '#f7d253'
      c.fillRect(0, back - 9 * u, 100, 9 * u)
      c.fillStyle = '#e39a4e'
      c.fillRect(0, back, 100, a.H)
      c.strokeStyle = '#d18a3f'
      c.lineWidth = a.px(2)
      for (let i = -12; i <= 12; i++) {
        c.beginPath()
        c.moveTo(50 + i * 7, back)
        c.lineTo(50 + i * 24, a.H)
        c.stroke()
      }
      // Painted key
      c.beginPath()
      c.moveTo(50 - 20 * u, back)
      c.lineTo(50 + 20 * u, back)
      c.lineTo(50 + 58 * u, a.H + 2)
      c.lineTo(50 - 58 * u, a.H + 2)
      c.closePath()
      c.fillStyle = '#f0563f'
      c.globalAlpha = 0.75
      c.fill()
      c.globalAlpha = 1
      c.lineWidth = a.px(4)
      c.strokeStyle = PAPER
      c.stroke()

      const h = show(hx, ry, FAR)
      const k = h.k
      // Post and backboard, face on
      line(c, h.x, h.y - 20 * k, h.x, back + 2 * u, 9 * k, INK)
      c.beginPath()
      c.roundRect(h.x - 58 * k, h.y - 74 * k, 116 * k, 82 * k, 5 * k)
      c.fillStyle = PAPER
      c.fill()
      c.lineWidth = 3.4 * k
      c.strokeStyle = INK
      c.stroke()
      c.lineWidth = 3 * k
      c.strokeStyle = '#f0563f'
      c.strokeRect(h.x - 23 * k, h.y - 46 * k, 46 * k, 32 * k)

      // Shadow on the floor
      if (b.live) {
        const s = show(b.x, floorY(), b.z)
        c.globalAlpha = 0.18
        c.beginPath()
        c.ellipse(s.x, s.y, BALL * s.k, BALL * s.k * 0.3, 0, 0, TAU)
        c.fillStyle = INK
        c.fill()
        c.globalAlpha = 1
      }

      const rx = RIM * k
      const flat = rx * 0.3
      const half = (from: number) => {
        c.beginPath()
        c.ellipse(h.x, h.y, rx, flat, 0, from, from + Math.PI)
        c.lineWidth = 3.6 * k
        c.lineCap = 'round'
        c.strokeStyle = '#f0563f'
        c.stroke()
      }
      const sway = Math.sin(net * 26) * net * 7 * k
      const deep = (34 + net * 16) * k
      const nets = (front: boolean) => {
        const n = 12
        for (let i = 0; i < n; i++) {
          const q = (i / n) * TAU
          if (Math.sin(q) >= 0 !== front) continue
          for (const d of [-1, 1]) {
            const w = q + (d * TAU) / n
            line(c, h.x + Math.cos(q) * rx, h.y + Math.sin(q) * flat, h.x + Math.cos(w) * rx * 0.55 + sway, h.y + deep + Math.sin(w) * flat * 0.55, 1.5 * k, front ? '#ffffff' : '#e9e2cc')
          }
        }
      }
      // In front of the hoop until it has gone over the near side of the rim
      const inside = b.live && (b.scored || b.z > FAR - RIM * 0.8)
      half(Math.PI)
      nets(false)
      if (inside) drawBall(c)
      nets(true)
      half(0)

      if (ready() && aim.power >= 0.08 && (start || keys)) {
        const v = speeds(aim.side, aim.power)
        for (let i = 1; i <= 11; i++) {
          const t = (i / 11) * TIME * 0.66
          const p = show(b.x + v.vx * t, b.y + v.vy * t + (g() * t * t) / 2, v.vz * t)
          c.globalAlpha = 1 - i / 14
          disc(c, p.x, p.y, 2.6 * p.k, INK)
        }
        c.globalAlpha = 1
      }
      if (!inside && (b.live || left > 0)) drawBall(c)
    },
    down(p) {
      keys = false
      aim.power = 0
      start = p
    },
    move(p) {
      if (!start) return
      // Swiping up throws; pulling back works too
      const flip = p.y > start.y ? -1 : 1
      const dx = (p.x - start.x) * flip
      const dy = (start.y - p.y) * flip
      aim.side = clamp(Math.atan2(dx, dy), -1.1, 1.1)
      aim.power = clamp(Math.hypot(dx, dy) / (48 * a.u), 0, 1)
    },
    up() {
      if (start) shoot()
      start = null
      aim.power = 0
    },
    leave() {
      start = null
      if (!keys) aim.power = 0
    },
    key(k) {
      const m: Record<string, [number, number]> = { ArrowLeft: [-0.03, 0], ArrowRight: [0.03, 0], ArrowUp: [0, 0.02], ArrowDown: [0, -0.02] }
      const go = k === ' ' || k === 'Enter'
      if (!m[k] && !go) return false
      if (!keys) {
        keys = true
        Object.assign(aim, { side: 0, power: 0.5 })
        if (go) return true
      }
      if (m[k]) {
        aim.side = clamp(aim.side + m[k][0], -1.1, 1.1)
        aim.power = clamp(aim.power + m[k][1], 0.1, 1)
      } else shoot()
      return true
    },
  }
}
