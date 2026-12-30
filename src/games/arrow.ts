import { C, disc, INK, line, PAPER, preview, sling, TAU, type Ctx, type Make } from './engine'

const G = 62
const V = 128
const X = 87 // where the target stands

type Shot = { x: number; y: number; vx: number; vy: number }

/** Ten arrows at a target that rides up and down, faster every time. */
export const arrow: Make = (a) => {
  let left = 10
  let clock = 0
  let wait = 0
  let shot: Shot | null = null
  let stuck: { dy: number; angle: number }[] = []
  let ground: { x: number; angle: number }[] = []
  const R = () => 10 * a.u
  const floor = () => a.H - 7 * a.u
  const bow = () => ({ x: 13, y: a.H * 0.62 })
  const mid = () => (R() + 3 + floor() - R() * 1.4) / 2
  const ty = () => mid() + Math.sin(clock) * (mid() - R() - 3)

  const land = () => {
    shot = null
    wait = 0.55
    left--
    a.left(left)
  }
  const aim = sling(a, {
    angle: -0.35,
    ready: () => !shot && wait <= 0 && left > 0,
    fire: (angle, power) => {
      const b = bow()
      shot = { x: b.x, y: b.y, vx: Math.cos(angle) * V * power, vy: Math.sin(angle) * V * power }
    },
  })
  a.left(10)

  const drawArrow = (c: Ctx, x: number, y: number, angle: number, len = 15 * a.u) => {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    line(c, -len, 0, 0, 0, 0.75 * a.u, INK)
    c.beginPath()
    c.moveTo(1.2 * a.u, 0)
    c.lineTo(-2.2 * a.u, -1.5 * a.u)
    c.lineTo(-2.2 * a.u, 1.5 * a.u)
    c.fillStyle = INK
    c.fill()
    c.beginPath()
    c.moveTo(-len - a.u, -1.8 * a.u)
    c.lineTo(-len + 3 * a.u, 0)
    c.lineTo(-len - a.u, 1.8 * a.u)
    c.lineTo(-len + 0.8 * a.u, 0)
    c.fillStyle = '#f0563f'
    c.fill()
    c.restore()
  }

  return {
    down: aim.down, move: aim.move, up: aim.up, leave: aim.leave, key: aim.key,
    update(dt) {
      clock += dt * (0.7 + (10 - left) * 0.13)
      if (wait > 0 && (wait -= dt) <= 0 && left === 0) return a.end()
      for (let i = 0; shot && i < 4; i++) {
        const h = dt / 4
        const px = shot.x
        const py = shot.y
        shot.vy += G * h
        shot.x += shot.vx * h
        shot.y += shot.vy * h
        if (px < X && shot.x >= X) {
          const y = py + ((shot.y - py) * (X - px)) / (shot.x - px)
          const d = Math.abs(y - ty()) / R()
          if (d <= 1) {
            stuck.push({ dy: y - ty(), angle: Math.atan2(shot.vy, shot.vx) })
            a.burst(X, y, PAPER, 8)
            a.add(d < 0.2 ? 10 : d < 0.45 ? 8 : d < 0.75 ? 5 : 3, X - 6, y - R(), d < 0.2 ? 'Bullseye +10' : undefined)
            land()
            break
          }
        }
        if (shot.y > floor()) {
          ground.push({ x: shot.x, angle: Math.atan2(shot.vy, shot.vx) })
          a.say('Miss', Math.min(shot.x, 92), floor() - 6 * a.u)
          land()
        } else if (shot.x > 108 || shot.x < -10) {
          a.say('Miss', shot.x > 50 ? 92 : 8, Math.max(10, shot.y))
          land()
        }
      }
    },
    draw(c) {
      c.fillStyle = C.growth
      c.fillRect(0, 0, 100, a.H)
      disc(c, 72, a.H * 0.2, 7 * a.u, C.engineering)
      c.beginPath()
      c.ellipse(24, a.H, 46, a.H * 0.24, 0, 0, TAU)
      c.fillStyle = '#afdd88'
      c.fill()
      c.beginPath()
      c.ellipse(88, a.H, 50, a.H * 0.3, 0, 0, TAU)
      c.fillStyle = '#a3d47b'
      c.fill()
      c.fillStyle = '#7fb857'
      c.fillRect(0, floor(), 100, a.H)
      for (const g of ground) drawArrow(c, g.x, floor() + a.u, g.angle)
      // Target, seen from the side
      const y = ty()
      line(c, X + 1.5 * a.u, 0, X + 1.5 * a.u, floor(), 0.9 * a.u, '#6f9f4c')
      const rings: [number, string][] = [[1.06, INK], [1, PAPER], [0.75, C.devrel], [0.45, '#f0563f'], [0.2, C.engineering]]
      for (const [k, colour] of rings) {
        c.beginPath()
        c.ellipse(X, y, R() * k * 0.36, R() * k, 0, 0, TAU)
        c.fillStyle = colour
        c.fill()
      }
      for (const s of stuck) drawArrow(c, X + a.u, y + s.dy, s.angle, 11 * a.u)
      // Bow
      const b = bow()
      const ready = !shot && wait <= 0 && left > 0
      const on = aim.active()
      const pull = on ? aim.power * 8 * a.u : 0
      if (on) preview(c, b, aim.angle, V * aim.power, G, 0.42, 1 * a.u)
      c.save()
      c.translate(b.x, b.y)
      c.rotate(aim.angle)
      c.beginPath()
      c.arc(-6 * a.u, 0, 11 * a.u, -1.05, 1.05)
      c.lineWidth = 1.5 * a.u
      c.lineCap = 'round'
      c.strokeStyle = '#8a5a34'
      c.stroke()
      const ex = -6 * a.u + Math.cos(1.05) * 11 * a.u
      const ey = Math.sin(1.05) * 11 * a.u
      line(c, ex, -ey, ex - pull, 0, a.px(2), INK)
      line(c, ex - pull, 0, ex, ey, a.px(2), INK)
      c.restore()
      if (ready) drawArrow(c, b.x + Math.cos(aim.angle) * (9 * a.u - pull), b.y + Math.sin(aim.angle) * (9 * a.u - pull), aim.angle)
      if (shot) drawArrow(c, shot.x, shot.y, Math.atan2(shot.vy, shot.vx))
    },
  }
}
