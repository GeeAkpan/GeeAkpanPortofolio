import { still } from './motion'

/** Curtain reveal and magnetic buttons for the footer. */
export function mountFooter(root: HTMLElement) {
  const off = new AbortController()
  const on = { signal: off.signal }
  const inner = root.querySelector<HTMLElement>('.ft__in')!

  // The fixed panel is always "on screen", so tabbing into it would not scroll there. Bring its window into view.
  root.addEventListener('focusin', (e) => {
    if ((e.target as Element).matches(':focus-visible')) root.scrollIntoView({ block: 'end', behavior: 'instant' })
  }, on)

  if (still()) return () => off.abort()

  // --p runs from 0 to 1 as the curtain lifts; the CSS uses it for the name, heading and buttons.
  let queued = 0
  const progress = () => {
    queued = 0
    const b = root.getBoundingClientRect()
    const p = Math.max(0, Math.min(1, (window.innerHeight - b.top) / Math.max(1, b.height)))
    inner.style.setProperty('--p', p.toFixed(3))
    inner.classList.toggle('is-live', p > 0)
  }
  const queue = () => {
    queued ||= requestAnimationFrame(progress)
  }
  window.addEventListener('scroll', queue, { ...on, passive: true })
  window.addEventListener('resize', queue, on)
  progress()

  root.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    const el = (e.target as Element).closest<HTMLElement>('[data-magnet]')
    root.querySelectorAll<HTMLElement>('.is-pulled').forEach((x) => x !== el && release(x))
    if (!el) return
    const b = el.getBoundingClientRect()
    const x = e.clientX - b.left - b.width / 2
    const y = e.clientY - b.top - b.height / 2
    el.classList.add('is-pulled')
    el.style.transform = `perspective(500px) translate(${x * 0.28}px, ${y * 0.34}px) rotateX(${-y * 0.2}deg) rotateY(${x * 0.08}deg) scale(1.05)`
  }, on)
  const release = (x: HTMLElement) => {
    x.classList.remove('is-pulled')
    x.style.transform = ''
  }
  root.addEventListener('pointerleave', () => root.querySelectorAll<HTMLElement>('.is-pulled').forEach(release), on)

  return () => {
    off.abort()
    cancelAnimationFrame(queued)
  }
}
