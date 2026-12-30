import { useEffect, useState } from 'react'
import { legal, over, sow, start, think, type Frame, type State } from '../../games/mancala'
import type { PlayProps } from './Match'

const COLOURS = ['#f0563f', '#ffe070', '#b4d4ff', '#c4eda0', '#f4b9e2', '#fffdf8']
/** Seeds in a loose heap: the same spot in a pit always holds the same seed. */
const Seeds = ({ n, tall }: { n: number; tall?: boolean }) => (
  <svg viewBox={tall ? '0 0 60 150' : '0 0 44 60'} aria-hidden="true">
    {Array.from({ length: Math.min(n, 30) }, (_, i) => {
      const a = i * 2.4
      const r = Math.sqrt(i + 0.4) * (tall ? 4.6 : n > 12 ? 4 : 5)
      return <circle key={i} cx={(tall ? 30 : 22) + Math.cos(a) * r} cy={(tall ? 75 : 30) + Math.sin(a) * r * (tall ? 2.3 : 1.45)} r="5.6" fill={COLOURS[(i * 5 + 1) % 6]} stroke="#141414" strokeWidth="1.4" />
    })}
  </svg>
)

export default function Mancala({ level, tell, done }: PlayProps) {
  const [s, setS] = useState<State>(start)
  const [film, setFilm] = useState<{ frames: Frame[]; n: number; next: State } | null>(null)
  const [note, setNote] = useState('')
  const frame = film?.frames[film.n]
  const p = frame?.p ?? s.p
  const yours = s.turn === 0 && !film && !over(s)

  const go = (pit: number) => {
    const frames: Frame[] = []
    const next = sow(s, pit, frames)
    setFilm({ frames, n: 0, next })
  }
  useEffect(() => {
    if (!film) return
    const t = setTimeout(() => {
      if (film.n < film.frames.length - 1) return setFilm({ ...film, n: film.n + 1 })
      const notes = film.frames.map((f) => f.note)
      setNote(notes.includes('capture') ? (s.turn ? 'The computer took your seeds.' : 'You took the seeds across.') : notes.includes('again') ? 'Last seed in the store, so another turn.' : '')
      setS(film.next)
      setFilm(null)
    }, film.frames[film.n].note === 'end' ? 700 : film.frames[film.n + 1]?.note ? 480 : 190)
    return () => clearTimeout(t)
  }, [film, s.turn])
  useEffect(() => {
    if (over(s)) {
      const [me, it] = [s.p[6], s.p[13]]
      done({ won: me > it, text: me > it ? 'You won' : me < it ? 'The computer won' : 'It is a draw', note: `${me} seeds to ${it}.` })
      return
    }
    tell({ text: s.turn ? 'Computer’s turn' : 'Your turn', note })
    if (!s.turn) return
    const t = setTimeout(() => go(think(s, level)), 750)
    return () => clearTimeout(t)
    // Runs once per position
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s])

  const store = (i: number, who: string) => (
    <div className={`mc__store${frame?.at === i ? ' is-at' : ''}`} style={{ gridArea: i === 6 ? 'me' : 'it' }}>
      <b>{p[i]}</b>
      <Seeds n={p[i]} tall />
      <span>{who}</span>
    </div>
  )
  return (
    <div className="mc">
      {store(13, 'Computer')}
      <div className="mc__pits">
        {[12, 11, 10, 9, 8, 7].map((i) => (
          <div key={i} className={`mc__pit${frame?.at === i ? ' is-at' : ''}`} aria-label={`Computer pit, ${p[i]} seeds`} role="img">
            <b>{p[i]}</b>
            <Seeds n={p[i]} />
          </div>
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <button key={i} type="button" className={`mc__pit mc__pit--me${frame?.at === i ? ' is-at' : ''}${yours && p[i] ? ' is-can' : ''}`} aria-label={`Your pit ${i + 1}, ${p[i]} seeds`} aria-disabled={!yours || !p[i]} onClick={() => yours && legal(s).includes(i) && go(i)}>
            <Seeds n={p[i]} />
            <b>{p[i]}</b>
          </button>
        ))}
      </div>
      {store(6, 'You')}
    </div>
  )
}
