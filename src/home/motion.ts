// Shared bits for the hand-written motion. Each mountX() wires one section and returns a clean-up function.
export const EASE = 'cubic-bezier(.22,.8,.2,1)'
export const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Run each clean-up in turn. */
export const all = (...fns: (() => void)[]) => () => fns.forEach((f) => f())

/** Number counts up to what it already says, e.g. "170K+". */
function countUp(el: HTMLElement) {
  const full = el.textContent ?? ''
  const m = full.match(/^([\d,]+)(.*)$/)
  if (!m) return
  const to = Number(m[1].replace(/,/g, ''))
  const t0 = performance.now()
  const tick = (t: number) => {
    const u = Math.min(1, (t - t0) / 1100)
    el.textContent = u < 1 ? Math.round(to * (1 - (1 - u) ** 4)).toLocaleString('en') + m[2] : full
    if (u < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

/** Things marked data-rise arrive as they scroll in. They stay readable throughout: only position moves. */
export function mountRise(root: HTMLElement) {
  if (still()) return () => {}
  const fan = root.querySelector('.rc--product')
  fan?.classList.add('is-shut')
  const io = new IntersectionObserver(
    (entries) =>
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          const el = e.target as HTMLElement
          io.unobserve(el)
          const card = el.matches('.rc')
          const tilt = card ? (i % 2 ? '2.5deg' : '-2.5deg') : '0deg'
          el.animate(
            [
              { translate: el.matches('h2') ? '0 26px' : '0 90px', rotate: tilt },
              { translate: '0 0', rotate: '0deg' },
            ],
            { duration: 800, delay: i * 90, easing: EASE, fill: 'backwards' },
          )
          if (!card) return
          const num = el.querySelector<HTMLElement>('.num')
          if (num) countUp(num)
          setTimeout(() => el.classList.remove('is-shut'), 350)
        }),
    { rootMargin: '0px 0px -6% 0px' },
  )
  root.querySelectorAll('[data-rise]').forEach((el) => io.observe(el))
  return () => io.disconnect()
}
