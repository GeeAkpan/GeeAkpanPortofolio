// The hero ring: bent cards on a cylinder, two per role. Its angle is the only state; everything else follows it.
import { heroOrder, highlights, type RoleId } from '../data/home'
import { EASE, still } from './motion'

const STEP = 360 / heroOrder.length
const RADIUS = 345
const ARC = 30 // degrees one card covers
const STRIPS = 6 // each card is cut into this many flat strips so it bends
const CARD_H = 114

/** Every strip has an outside and an inside face, so cards read correctly at the back too. */
function ringHtml() {
  const d = ARC / STRIPS
  const rad = Math.PI / 180
  const w = RADIUS * ARC * rad
  const slice = w / STRIPS
  const chord = 2 * RADIUS * Math.sin((d * rad) / 2) + 0.8
  const face = (src: string, k: number, cls: string) => {
    const r = k === 0 ? '12px 0 0 12px' : k === STRIPS - 1 ? '0 12px 12px 0' : '0'
    return `<b class="${cls}" style="width:${chord}px;height:${CARD_H}px;background-image:url('${src}');background-size:${w}px ${CARD_H}px;background-position:${-k * slice}px 0;border-radius:${r}"></b>`
  }
  return heroOrder
    .flatMap((role, r) => highlights[role].ring.map((src, c) => ({ src, mid: r * STEP + (c ? 18 : -18), y: c ? 26 : -30 })))
    .map(({ src, mid, y }) =>
      Array.from({ length: STRIPS }, (_, i) => {
        const a = mid - ARC / 2 + d * (i + 0.5)
        return `<div style="left:${-chord / 2}px;top:${y - CARD_H / 2}px;width:${chord}px;height:${CARD_H}px;transform:rotateY(${a}deg) translateZ(${RADIUS}px)">${face(src, i, '')}${face(src, STRIPS - 1 - i, 'in')}</div>`
      }).join(''),
    )
    .join('')
}

export function mountOrbit(hero: HTMLElement, linkFor: (role: RoleId) => string) {
  const $ = <T extends HTMLElement>(s: string) => hero.querySelector<T>(s)!
  const stage = $('.orbit__stage')
  const ring = $('.orbit__ring')
  const line = $('.orbit__line')
  const stat = $<HTMLAnchorElement>('.orbit__stat')
  const play = $<HTMLButtonElement>('.orbit__play')
  const probe = $('.orbit__probe')
  const words = [...line.querySelectorAll('button')]
  const letters = [...hero.querySelectorAll<HTMLElement>('h1 i')]
  const reduced = still()
  const off = new AbortController()
  const on = { signal: off.signal }

  let now: RoleId | null = null
  let angle = 0
  let speed = reduced || !hero.classList.contains('is-intro') ? 0 : -560 // degrees a second; the entrance starts fast
  let goal: number | null = null
  let drag: { x: number; t: number; from: number } | null = null
  let stopped = false
  let visible = true
  let raf = 0
  let last = 0

  ring.innerHTML = ringHtml()

  /** Slide the highlight behind the title of the role that faces front. */
  const pill = () => {
    const b = words.find((w) => w.dataset.role === now)
    line.style.setProperty('--o', b ? '1' : '0')
    if (!b) return
    line.style.setProperty('--x', `${b.offsetLeft}px`)
    line.style.setProperty('--y', `${b.offsetTop}px`)
    line.style.setProperty('--w', `${b.offsetWidth}px`)
    line.style.setProperty('--h', `${b.offsetHeight}px`)
  }

  const front = (role: RoleId) => {
    if (role === now) return
    const first = now === null
    now = role
    hero.style.setProperty('--c', `var(--${role})`)
    words.forEach((w) => w.setAttribute('aria-pressed', String(w.dataset.role === role)))
    pill()
    stat.setAttribute('href', linkFor(role))

    const oldText = [...stat.children]
    const text = document.createElement('span')
    const num = document.createElement('b')
    num.textContent = highlights[role].value
    text.append(num, highlights[role].short)
    stat.append(text)

    const oldFlood = [...stage.querySelectorAll('.orbit__flood')]
    const flood = document.createElement('div')
    flood.className = 'orbit__flood'
    flood.style.background = `var(--${role})`
    oldFlood[oldFlood.length - 1].after(flood)

    const clear = () => [...oldText, ...oldFlood].forEach((x) => x.remove())
    if (first || reduced) return clear()
    text.animate([{ translate: '0 110%' }, { translate: '0 0' }], { duration: 480, easing: EASE })
    oldText.forEach((o) => o.animate([{ translate: '0 0' }, { translate: '0 -140%' }], { duration: 480, easing: EASE, fill: 'forwards' }))
    flood
      .animate([{ clipPath: 'circle(0% at 55% 78%)' }, { clipPath: 'circle(115% at 55% 78%)' }], { duration: 850, easing: EASE })
      .finished.then(clear, clear)
  }

  const draw = () => {
    ring.style.transform = `rotateY(${angle}deg)`
    if (Math.abs(speed) >= 45) return // spinning too fast to read: wait until it settles
    const n = heroOrder.length
    front(heroOrder[((Math.round(-angle / STEP) % n) + n) % n])
  }

  const frame = (t: number) => {
    const dt = Math.min(0.05, (t - last) / 1000)
    last = t
    if (goal !== null && !drag) {
      angle += (goal - angle) * (1 - Math.exp(-dt * 5.5))
      speed = 0
    } else if (!drag) {
      // Linger while a role faces front, hurry between roles.
      const cruise = stopped ? 0 : -15 * (0.3 + 1.4 * Math.sin((Math.PI * -angle) / STEP) ** 2)
      speed += (cruise - speed) * (1 - Math.exp(-dt * 1.9))
      angle += speed * dt
    }
    draw()
    raf = requestAnimationFrame(frame)
  }
  const gate = () => {
    const run = visible && !document.hidden && !reduced
    if (run && !raf) {
      last = performance.now()
      raf = requestAnimationFrame(frame)
    } else if (!run && raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  }

  const face = (role: string) => {
    const base = -heroOrder.indexOf(role as RoleId) * STEP
    goal = base + 360 * Math.round((angle - base) / 360)
    if (reduced) {
      angle = goal
      draw()
    }
  }
  const stop = (v: boolean) => {
    stopped = v
    if (!v) goal = null
    play.setAttribute('aria-pressed', String(v))
    play.setAttribute('aria-label', v ? 'Spin the cards' : 'Pause the spinning cards')
  }

  play.addEventListener('click', () => stop(!stopped), on)
  words.forEach((w) => {
    const role = w.dataset.role!
    w.addEventListener('click', () => (face(role), stop(true)), on)
    w.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && face(role), on)
    w.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && !stopped) goal = null
    }, on)
  })

  stage.addEventListener('pointerdown', (e) => {
    if (e.button || reduced || (e.target as Element).closest('.orbit__play')) return
    drag = { x: e.clientX, t: e.timeStamp, from: e.clientX }
    goal = null
    speed = 0
  }, on)
  window.addEventListener('pointermove', (e) => {
    if (!drag) return
    const dx = e.clientX - drag.x
    const dt = Math.max(1, e.timeStamp - drag.t)
    if (Math.abs(e.clientX - drag.from) > 6) stage.classList.add('is-grabbed')
    angle += dx * 0.32
    speed = speed * 0.6 + ((dx * 0.32) / dt) * 400
    drag.x = e.clientX
    drag.t = e.timeStamp
  }, on)
  const drop = (e: PointerEvent) => {
    if (!drag) return
    if (e.timeStamp - drag.t > 90) speed = 0
    speed = Math.max(-900, Math.min(900, speed))
    const moved = Math.abs(e.clientX - drag.from) > 6
    drag = null
    if (!moved) return
    setTimeout(() => stage.classList.remove('is-grabbed'))
    if (stopped) stop(false)
  }
  window.addEventListener('pointerup', drop, on)
  window.addEventListener('pointercancel', drop, on)
  stat.addEventListener('dragstart', (e) => e.preventDefault(), on)
  stat.addEventListener('click', (e) => stage.classList.contains('is-grabbed') && e.preventDefault(), on)

  // Letters thin out near the pointer and the scene leans towards it.
  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || reduced) return
    const b = stage.getBoundingClientRect()
    stage.style.setProperty('--px', (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3))
    stage.style.setProperty('--py', (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3))
    for (const l of letters) {
      const r = l.getBoundingClientRect()
      const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2)
      l.style.fontWeight = String(Math.round(850 - 430 * Math.max(0, 1 - d / 190)))
    }
  }, on)
  stage.addEventListener('pointerleave', () => {
    letters.forEach((l) => (l.style.fontWeight = ''))
    stage.style.setProperty('--px', '0')
    stage.style.setProperty('--py', '0')
  }, on)

  const size = new ResizeObserver(() => {
    if (probe.offsetWidth) stage.style.setProperty('--s', String(probe.offsetWidth / 1150))
    pill()
  })
  size.observe(probe)
  const seen = new IntersectionObserver((e) => {
    visible = e[0].isIntersecting
    gate()
  })
  seen.observe(stage)
  document.addEventListener('visibilitychange', gate, on)
  document.fonts?.ready.then(pill)

  front('product')
  draw()
  gate()
  const intro = setTimeout(() => hero.classList.remove('is-intro'), 2100)

  return () => {
    off.abort()
    size.disconnect()
    seen.disconnect()
    clearTimeout(intro)
    cancelAnimationFrame(raf)
  }
}
