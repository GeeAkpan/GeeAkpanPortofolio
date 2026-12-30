import { still } from './motion'

/** Folder outline with a tab, drawn to the real size. The front has its tab on the left, the back on the right. */
function outline(w: number, h: number, left: boolean) {
  const R = 26
  const D = 24
  const T = Math.min(w * 0.4, 190)
  const S = 44
  const top = left
    ? `M0 ${R}Q0 0 ${R} 0H${T}C${T + S * 0.5} 0 ${T + S * 0.5} ${D} ${T + S} ${D}H${w - R}Q${w} ${D} ${w} ${D + R}`
    : `M0 ${D + R}Q0 ${D} ${R} ${D}H${w - T - S}C${w - T - S * 0.5} ${D} ${w - T - S * 0.5} 0 ${w - T} 0H${w - R}Q${w} 0 ${w} ${R}`
  return `path('${top}V${h - R}Q${w} ${h} ${w - R} ${h}H${R}Q0 ${h} 0 ${h - R}Z')`
}

/** Logos pop up when a folder scrolls in, and fan out on hover, tap or Enter. */
export function mountFolders(root: HTMLElement) {
  const off = new AbortController()
  const on = { signal: off.signal }
  const folders = [...root.querySelectorAll<HTMLButtonElement>('.folder')]

  const shape = new ResizeObserver((entries) =>
    entries.forEach(({ target }) => {
      const f = target as HTMLElement
      const front = f.querySelector<HTMLElement>('.folder__front')!
      const back = f.querySelector<HTMLElement>('.folder__back')!
      const tiles = f.querySelectorAll<HTMLElement>('.tile')
      const t = tiles[0].offsetWidth
      front.style.clipPath = outline(front.offsetWidth, front.offsetHeight, true)
      back.style.clipPath = outline(back.offsetWidth, back.offsetHeight, false)
      f.style.setProperty('--g', `${Math.min(t * 1.12, (f.offsetWidth - t - 36) / (tiles.length - 1))}px`)
    }),
  )
  const unpack = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        unpack.unobserve(e.target)
        e.target.classList.add('is-in')
      }),
    { threshold: 0.35 },
  )

  folders.forEach((f) => {
    const tiles = [...f.querySelectorAll<HTMLElement>('.tile')]
    const chips = [...f.querySelectorAll<HTMLElement>('.folder__chips span')]
    const mark = (n: number) => {
      tiles.forEach((t, i) => t.classList.toggle('is-on', i === n))
      chips.forEach((c, i) => c.classList.toggle('is-on', i === n))
    }
    const open = (v: boolean) => {
      f.classList.toggle('is-open', v)
      f.setAttribute('aria-expanded', String(v))
      if (!v) mark(-1)
    }
    const mouse = (fn: () => void) => (e: PointerEvent) => {
      if (e.pointerType === 'mouse') fn()
    }
    f.addEventListener('pointerenter', mouse(() => open(true)), on)
    f.addEventListener('pointerleave', mouse(() => open(false)), on)
    f.addEventListener('click', (e) => {
      if ((e as PointerEvent).pointerType !== 'mouse') open(!f.classList.contains('is-open'))
    }, on)
    f.addEventListener('blur', () => open(false), on)
    tiles.forEach((t, i) => t.addEventListener('pointerenter', mouse(() => mark(i)), on))
    chips.forEach((c, i) => c.addEventListener('pointerenter', mouse(() => mark(i < tiles.length ? i : -1)), on))
    shape.observe(f)
    if (still()) f.classList.add('is-in')
    else unpack.observe(f)
  })

  return () => {
    off.abort()
    shape.disconnect()
    unpack.disconnect()
  }
}
