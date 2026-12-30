import { C, clamp, disc, INK, line, PAPER, preview, sling, TAU, type Make } from './engine'

const G = 120

/** Ten shots from ten spots, with a real rim and backboard to bounce off. */
export const basketball: Make = (a) => {
  let left = 10
  let goals = 0
  let clock = 0
  let net = 0
  let done = 0 // counts down once a shot is settled
  const r = () => 4.6 * a.u
  const floor = () => a.H - 6 * a.u
  const b = { x: 24, y: 0, vx: 0, vy: 0, spin: 0, live: false, rim: false, scored: false, bounces: 0, age: 0 }
  const board = 93
  const right = () => board - 2.2 * a.u
  const lip = () => right() - 15.5 * a.u
  const hoop = () => Math.max(a.H * 0.42, a.H - 62 * a.u)
  // From the fourth goal the hoop starts to float
  const rimY = () => hoop() + (goals > 3 ? Math.sin(clock * 1.1) * 6 * a.u : 0)

  const place = () => {
    const spots = [24, 38, 12, 46, 18, 52, 30, 10, 42, 26]
    Object.assign(b, { x: spots[10 - left] ?? 24, y: floor() - r(), vx: 0, vy: 0, live: false, rim: false, scored: false, bounces: 0, age: 0 })
  }
  // Full power always reaches a bit past the hoop, on any screen shape
  const top = () => {
    const rise = Math.max(6, b.y - hoop()) + 14 * a.u
    const t = Math.sqrt((2 * rise) / G) + Math.sqrt((28 * a.u) / G)
    return 1.32 * Math.hypot(Math.sqrt(2 * G * rise), (right() - b.x) / t)
  }
  const aim = sling(a, {
    angle: -1.05,
    ready: () => !b.live && left > 0,
    fire: (angle, power) => {
      const v = top() * power
      Object.assign(b, { vx: Math.cos(angle) * v, vy: Math.sin(angle) * v, live: true })
      left--
      a.left(left)
    },
  })
  place()
  a.left(10)

  /** Bounce the ball off a fixed point. */
  const peg = (x: number, y: number, pr: number) => {
    const dx = b.x - x
    const dy = b.y - y
    const d = Math.hypot(dx, dy)
    if (d >= r() + pr || d === 0) return
    const nx = dx / d
    const ny = dy / d
    b.x = x + nx * (r() + pr)
    b.y = y + ny * (r() + pr)
    const vn = b.vx * nx + b.vy * ny
    if (vn < 0) {
      b.vx -= 1.55 * vn * nx
      b.vy -= 1.55 * vn * ny
      b.rim = true
    }
  }

  return {
    down: aim.down, move: aim.move, up: aim.up, leave: aim.leave, key: aim.key,
    update(dt) {
      clock += dt
      net = Math.max(0, net - dt)
      if (!b.live) return
      b.age += dt
      const n = 8
      for (let i = 0; i < n; i++) {
        const h = dt / n
        const py = b.y
        b.vy += G * h
        b.x += b.vx * h
        b.y += b.vy * h
        b.spin += (b.vx * h) / r()
        const ry = rimY()
        if (!b.scored) {
          peg(lip(), ry, 0.55 * a.u)
          peg(right(), ry, 0.55 * a.u)
        }
        const boardTop = ry - 15 * a.u
        peg(board + 0.8 * a.u, boardTop, 0.8 * a.u)
        if (b.y > boardTop && b.y < ry + 3 * a.u && b.x + r() > board && b.x < board + 2 * a.u) {
          b.x = board - r()
          if (b.vx > 0) {
            b.vx *= -0.62
            b.rim = true
          }
        }
        if (!b.scored && py < ry && b.y >= ry && b.x > lip() && b.x < right()) {
          b.scored = true
          goals++
          net = 0.5
          b.vx *= 0.35
          b.vy *= 0.6
          done = 0.8
          a.add(b.rim ? 2 : 3, lip() + 6 * a.u, ry - 12 * a.u, b.rim ? '+2' : 'Swish +3')
          a.burst((lip() + right()) / 2, ry + 6 * a.u, C.community, 14)
        }
        if (b.y > floor() - r()) {
          b.y = floor() - r()
          b.vy *= -0.62
          b.vx *= 0.8
          b.bounces++
        }
      }
      if (done > 0) done -= dt
      const out = b.x > 100 + r() * 2 || b.x < -r() * 2 || b.bounces >= 2 || b.age > 6
      if (b.scored ? done <= 0 : out) {
        if (!b.scored) a.say('Miss', clamp(b.x, 10, 90), Math.min(b.y, floor()) - 8 * a.u)
        if (left === 0) return a.end()
        place()
      }
    },
    draw(c) {
      c.fillStyle = C.engineering
      c.fillRect(0, 0, 100, a.H)
      disc(c, 50, floor(), 26 * a.u, '#f7d253')
      c.fillStyle = '#e39a4e'
      c.fillRect(0, floor(), 100, a.H)
      c.fillStyle = '#c97f36'
      for (let x = 0; x < 100; x += 12) c.fillRect(x, floor(), 0.35 * a.u, a.H)
      c.fillStyle = INK
      c.fillRect(0, floor() - 0.25 * a.u, 100, 0.5 * a.u)
      const ry = rimY()
      // Pole and backboard
      line(c, board + 3.6 * a.u, ry - 4 * a.u, board + 3.6 * a.u, floor(), 1.8 * a.u, INK)
      c.beginPath()
      c.roundRect(board, ry - 15 * a.u, 1.8 * a.u, 18 * a.u, 0.6 * a.u)
      c.fillStyle = PAPER
      c.strokeStyle = INK
      c.lineWidth = 0.5 * a.u
      c.fill()
      c.stroke()
      const L = lip()
      const Rr = right()
      line(c, Rr, ry, board, ry, 1.1 * a.u, '#f0563f')
      const ball = () => {
        const R = r()
        c.save()
        c.translate(b.x, b.y)
        c.rotate(b.spin)
        disc(c, 0, 0, R, '#f0803c')
        c.lineWidth = 0.42 * a.u
        c.strokeStyle = INK
        c.beginPath()
        c.arc(0, 0, R, 0, TAU)
        c.moveTo(-R, 0)
        c.lineTo(R, 0)
        c.moveTo(0, -R)
        c.lineTo(0, R)
        c.stroke()
        for (const k of [-1, 1]) {
          c.beginPath()
          c.arc(k * R * 1.25, 0, R * 0.9, k > 0 ? Math.PI - 0.88 : -0.88, k > 0 ? Math.PI + 0.88 : 0.88)
          c.stroke()
        }
        c.restore()
      }
      c.save()
      c.globalAlpha = 0.16
      c.beginPath()
      c.ellipse(b.x, floor() + 1.6 * a.u, r() * 0.9, 0.9 * a.u, 0, 0, TAU)
      c.fillStyle = INK
      c.fill()
      c.restore()
      if (aim.active()) preview(c, b, aim.angle, top() * aim.power, G, 0.7, 1 * a.u)
      ball()
      // Net and rim in front of the ball
      const sway = Math.sin(net * 26) * net * 4 * a.u
      const depth = (9 + net * 6) * a.u
      for (let i = 0; i <= 5; i++) {
        const x1 = L + ((Rr - L) * i) / 5
        const f = (n: number) => L + (Rr - L) * (0.2 + 0.6 * (n / 5)) + sway
        line(c, x1, ry, f(Math.min(5, i + 1)), ry + depth, a.px(1.8), PAPER)
        line(c, x1, ry, f(Math.max(0, i - 1)), ry + depth, a.px(1.8), PAPER)
      }
      line(c, L, ry, Rr, ry, 1.2 * a.u, '#f0563f')
      if (!goals && left === 10 && !aim.active()) {
        c.globalAlpha = 0.5 + Math.sin(clock * 4) * 0.3
        c.beginPath()
        c.arc(b.x, b.y, r() * 1.5, 0, TAU)
        c.lineWidth = a.px(2.5)
        c.strokeStyle = INK
        c.stroke()
        c.globalAlpha = 1
      }
    },
  }
}
