import { useEffect, useEffectEvent, useState } from 'react'
import { EASY, SCRAMBLE } from '../../games/words'

const SECONDS = 60
const mix = <T,>(list: T[]): T[] => list.map((v) => ({ v, r: Math.random() })).sort((a, b) => a.r - b.r).map((x) => x.v)
const jumble = (w: string): string => {
  const s = mix([...w]).join('')
  return s === w ? jumble(w) : s
}

/** Three short words to warm up, then six and seven letters. Runs inside the score games' page. */
export default function Scramble({ over, score, left, end }: { over: boolean; score: (n: number) => void; left: (n: number) => void; end: (n: number) => void }) {
  const [words] = useState(() => [...mix(EASY).slice(0, 3), ...mix(SCRAMBLE)])
  const [at, setAt] = useState(0)
  const word = words[at % words.length]
  const [tiles, setTiles] = useState(() => jumble(words[0]))
  const [used, setUsed] = useState<number[]>([])
  const [total, setTotal] = useState(0)
  const [note, setNote] = useState<{ text: string; bad: boolean; key: number }>({ text: '', bad: false, key: 0 })

  const next = (text: string, bad: boolean) => {
    setNote({ text, bad, key: note.key + 1 })
    setAt(at + 1)
    setTiles(jumble(words[(at + 1) % words.length]))
    setUsed([])
  }
  const take = (i: number) => {
    if (over || used.includes(i)) return
    const now = [...used, i]
    if (now.length < word.length) return setUsed(now)
    if (now.map((x) => tiles[x]).join('') === word) {
      setTotal(total + word.length)
      score(total + word.length)
      return next(`${word}, +${word.length}`, false)
    }
    setUsed([])
    setNote({ text: 'Not that one', bad: true, key: note.key + 1 })
  }
  const typed = useEffectEvent((e: KeyboardEvent) => {
    if (over || e.metaKey || e.ctrlKey || e.altKey) return
    const k = e.key.toLowerCase()
    if (k === 'backspace') setUsed(used.slice(0, -1))
    else if (k === ' ') next(`It was ${word}`, true)
    else if (/^[a-z]$/.test(k)) {
      const i = [...tiles].findIndex((l, n) => l === k && !used.includes(n))
      if (i >= 0) take(i)
    } else return
    e.preventDefault()
  })
  const finish = useEffectEvent(() => end(total))
  const tick = useEffectEvent((n: number) => left(n))
  useEffect(() => {
    const on = (e: KeyboardEvent) => typed(e)
    window.addEventListener('keydown', on)
    const t0 = performance.now()
    tick(SECONDS)
    const t = setInterval(() => {
      const n = Math.max(0, Math.ceil(SECONDS - (performance.now() - t0) / 1000))
      tick(n)
      if (n) return
      clearInterval(t)
      finish()
    }, 200)
    return () => {
      clearInterval(t)
      window.removeEventListener('keydown', on)
    }
  }, [])

  return (
    <div className="sm">
      <p className={`sm__note${note.bad ? ' is-bad' : ''}`} key={`n${note.key}`} role="status">
        {note.text}
      </p>
      <div className="sm__word" aria-label={`Your word: ${used.map((i) => tiles[i]).join(' ') || 'empty'}`} role="img">
        {[...word].map((_, i) => (
          <i key={i} className={used[i] === undefined ? undefined : 'is-in'}>
            {used[i] === undefined ? '' : tiles[used[i]]}
          </i>
        ))}
      </div>
      <div className="sm__tiles" key={at}>
        {[...tiles].map((l, i) => (
          <button key={i} type="button" disabled={over} aria-disabled={used.includes(i)} className={used.includes(i) ? 'is-used' : undefined} onClick={() => take(i)}>
            {l}
          </button>
        ))}
      </div>
      <div className="sm__go">
        <button type="button" className="btn" disabled={over} onClick={() => setUsed(used.slice(0, -1))}>
          Undo
        </button>
        <button type="button" className="btn" disabled={over} onClick={() => next(`It was ${word}`, true)}>
          Skip
        </button>
      </div>
    </div>
  )
}
