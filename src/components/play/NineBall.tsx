import { useEffect, useRef } from 'react'
import { mountGame } from '../../games/engine'
import { nineball } from '../../games/nineball'
import type { PlayProps, Told } from './Match'

export default function NineBall({ level, tell, done }: PlayProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const page = useRef({ tell, done })
  useEffect(() => {
    page.current = { tell, done }
  })
  useEffect(() => {
    let last: Told = { text: '' }
    const el = canvas.current!
    const stop = mountGame(
      el,
      nineball(level, (t) => {
        last = { text: t.text, note: /won$/.test(t.text) ? `${t.note}.` : `${t.note} ${/^Your|^Place/.test(t.text) ? `Hit the ${t.next} first.` : ''}`.trim() }
        page.current.tell(last)
      }),
      { score: () => {}, left: () => {}, end: (n) => page.current.done({ won: n > 0, ...last }) },
    )
    el.focus({ preventScroll: true })
    return stop
  }, [level])
  return <canvas ref={canvas} tabIndex={0} aria-label="9-ball pool table. Left and right to aim, up and down for power, space to shoot." />
}
