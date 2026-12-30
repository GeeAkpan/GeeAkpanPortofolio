import { C, clamp, disc, INK, line, PAPER, rnd, TAU, type Make } from './engine'

type T = { x: number; row: number; v: number; r: number; kind: 'target' | 'star' | 'duck'; hit: number }

/** A fairground gallery: targets ride along three rows for 30 seconds. */
export const shooting: Make = (a) => {
  let time = 30
  let ammo = 6
  let reload = 0
  let flash = 0
  let list: T[] = []
  const next = [0, 0.5, 1]
  const aim = { x: 50, y: a.H / 2, show: false }
  const rowY = (i: number) => a.H * (0.25 + i * 0.25)
  const yOf = (t: T) => rowY(t.row) + Math.sin(t.x * 0.12 + t.row) * 1.2 * a.u

  const spawn = (row: number) => {
    const dir = row % 2 ? -1 : 1
    const roll = Math.random()
    const kind = roll < 0.14 ? 'star' : roll < 0.34 ? 'duck' : 'target'
    const pace = 1 + (30 - time) / 45
    list.push({ x: dir > 0 ? -10 : 110, row, v: dir * rnd(13, 19) * pace * (kind === 'star' ? 1.6 : 1) * (0.55 + a.u * 0.45), r: (kind === 'star' ? 5 : 7) * a.u, kind, hit: 0 })
  }

  const shoot = (x: number, y: number) => {
    if (reload > 0) return
    ammo--
    flash = 0.09
    if (ammo === 0) reload = 0.9
    // Front row first
    const t = [...list].reverse().sort((p, q) => q.row - p.row).find((o) => !o.hit && Math.hypot(o.x - x, yOf(o) - y) < o.r * 1.12)
    if (!t) return
    t.hit = 0.001
    const d = Math.hypot(t.x - x, yOf(t) - y) / t.r
    if (t.kind === 'duck') a.add(-10, t.x, yOf(t) - t.r, 'Not the duck! -10')
    else if (t.kind === 'star') a.add(25, t.x, yOf(t) - t.r)
    else a.add(d < 0.36 ? 15 : 10, t.x, yOf(t) - t.r, d < 0.36 ? 'Bullseye +15' : '+10')
    a.burst(t.x, yOf(t), t.kind === 'star' ? C.engineering : PAPER)
  }

  // Start with a target already on each row
  for (const row of [0, 1, 2]) {
    spawn(row)
    Object.assign(list[row], { x: [22, 74, 46][row], kind: 'target', r: 7 * a.u })
  }
  a.left(30)
  return {
    hideCursor: true,
    update(dt) {
      const before = Math.ceil(time)
      time -= dt
      if (Math.ceil(time) !== before) a.left(Math.max(0, Math.ceil(time)))
      if (time <= 0) return a.end()
      if (reload > 0 && (reload -= dt) <= 0) ammo = 6
      flash -= dt
      next.forEach((_, i) => {
        if ((next[i] -= dt) <= 0) {
          spawn(i)
          next[i] = rnd(1, 1.9)
        }
      })
      for (const t of list) {
        t.x += t.v * dt
        if (t.hit) t.hit += dt
      }
      list = list.filter((t) => t.x > -14 && t.x < 114 && t.hit < 0.35)
    },
    draw(c) {
      c.fillStyle = C.product
      c.fillRect(0, 0, 100, a.H)
      for (let row = 0; row < 3; row++) {
        const y = rowY(row)
        for (const t of list) {
          if (t.row !== row) continue
          const ty = yOf(t)
          line(c, t.x, ty, t.x, y + 16 * a.u, 0.9 * a.u, '#8a5a34')
          c.save()
          c.translate(t.x, ty)
          if (t.hit) c.scale(1, Math.max(0.02, 1 - t.hit * 3.2))
          if (t.kind === 'target') {
            disc(c, 0, 0, t.r, INK)
            disc(c, 0, 0, t.r * 0.86, PAPER)
            disc(c, 0, 0, t.r * 0.6, '#f0563f')
            disc(c, 0, 0, t.r * 0.34, PAPER)
          } else if (t.kind === 'star') {
            c.beginPath()
            for (let i = 0; i < 10; i++) c.lineTo(Math.sin((i * TAU) / 10) * t.r * (i % 2 ? 0.48 : 1.1), -Math.cos((i * TAU) / 10) * t.r * (i % 2 ? 0.48 : 1.1))
            c.closePath()
            c.fillStyle = C.engineering
            c.strokeStyle = INK
            c.lineWidth = 0.7 * a.u
            c.lineJoin = 'round'
            c.fill()
            c.stroke()
          } else {
            const f = Math.sign(t.v)
            c.scale(f, 1)
            c.beginPath()
            c.ellipse(-t.r * 0.15, t.r * 0.3, t.r * 0.95, t.r * 0.6, 0, 0, TAU)
            c.fillStyle = PAPER
            c.fill()
            disc(c, t.r * 0.45, -t.r * 0.38, t.r * 0.48, PAPER)
            c.beginPath()
            c.moveTo(t.r * 0.85, -t.r * 0.5)
            c.lineTo(t.r * 1.35, -t.r * 0.28)
            c.lineTo(t.r * 0.85, -t.r * 0.12)
            c.fillStyle = '#f29a2e'
            c.fill()
            disc(c, t.r * 0.56, -t.r * 0.48, t.r * 0.09, INK)
            c.beginPath()
            c.ellipse(-t.r * 0.25, t.r * 0.25, t.r * 0.45, t.r * 0.28, 0.2, 0, TAU)
            c.fillStyle = '#e4dfd2'
            c.fill()
          }
          c.restore()
        }
        // The wave in front hides the sticks
        const top = y + 10.5 * a.u
        c.beginPath()
        c.moveTo(0, a.H)
        for (let x = 0; x <= 100; x += 2) c.lineTo(x, top + Math.sin(x * 0.3 + row * 2) * 1.1 * a.u)
        c.lineTo(100, a.H)
        c.fillStyle = ['#f7ab78', '#ef955c', '#e27f43'][row]
        c.fill()
      }
      // Bullets
      for (let i = 0; i < 6; i++) {
        c.globalAlpha = i < ammo && reload <= 0 ? 1 : 0.22
        c.beginPath()
        c.roundRect(3 + i * a.px(17), a.H - a.px(40), a.px(9), a.px(24), a.px(5))
        c.fillStyle = INK
        c.fill()
      }
      c.globalAlpha = 1
      if (reload > 0) {
        c.font = `700 ${a.px(16)}px 'Schibsted Grotesk', sans-serif`
        c.textAlign = 'left'
        c.fillStyle = INK
        c.fillText('Reloading', 3 + a.px(114), a.H - a.px(27))
      }
      if (aim.show) {
        const r = a.px(flash > 0 ? 22 : 17)
        c.beginPath()
        c.arc(aim.x, aim.y, r, 0, TAU)
        c.lineWidth = a.px(3)
        c.strokeStyle = INK
        c.stroke()
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) line(c, aim.x + dx * r * 0.6, aim.y + dy * r * 0.6, aim.x + dx * r * 1.4, aim.y + dy * r * 1.4, a.px(3), INK)
        disc(c, aim.x, aim.y, a.px(2.5), INK)
      }
    },
    down(p) {
      Object.assign(aim, { x: p.x, y: p.y, show: true })
      shoot(p.x, p.y)
    },
    move: (p) => void Object.assign(aim, { x: p.x, y: p.y, show: true }),
    leave: () => void (aim.show = false),
    key(k) {
      const m: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
      if (m[k]) {
        aim.x = clamp(aim.x + m[k][0] * 3.2, 0, 100)
        aim.y = clamp(aim.y + m[k][1] * 3.2, 0, a.H)
      } else if (k === ' ' || k === 'Enter') shoot(aim.x, aim.y)
      else return false
      aim.show = true
      return true
    },
  }
}
