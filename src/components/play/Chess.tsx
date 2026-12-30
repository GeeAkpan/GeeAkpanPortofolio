import { useEffect, useState } from 'react'
import { inCheck, keyOf, legal, play, result, start, think, type Move, type State } from '../../games/chess'
import { Board, type Slide } from './Board'
import type { PlayProps } from './Match'

const NAMES = ['', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king']
const BASE = 'M10 31h20v4H10z'
const SHAPES = [
  '',
  'M20 7a6 6 0 0 1 3.7 10.7C24 23 27 25 27 31H13c0-6 3-8 3.3-13.3A6 6 0 0 1 20 7z',
  'M12 31c0-8 9-10 9-15-3 2-6 2-8 4.5-2 2-6-.5-4.5-4.5L15 7.5 16 4l4.5 3.5C28 9 30.5 17 29 31z',
  'M20 3.5a2.5 2.5 0 0 1 1.8 4.3C26 11 28 15.5 28 19c0 3-1.8 5-3.8 6L26 31H14l1.8-6c-2-1-3.8-3-3.8-6 0-3.5 2-8 6.2-11.2A2.5 2.5 0 0 1 20 3.5z',
  'M11 6h4.5v3h2.3V6h4.4v3h2.3V6H29v8l-3 3v9l3 5H11l3-5v-9l-3-3z',
  'M12.5 31 7 13l6.5 6L15 8.5l5 9.5 5-9.5 1.5 10.5L33 13l-5.5 18z',
  'M12.5 31 9 20c-1-5 6-8 9.5-3v-5.5H15v-3h3.5V5h3v3.5H25v3h-3.5V17c3.5-5 10.5-2 9.5 3l-3.5 11z',
]
const Piece = ({ p }: { p: number }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className={p > 0 ? 'pc pc--w' : 'pc pc--b'}>
    <path d={SHAPES[Math.abs(p)]} />
    <path d={BASE} />
    {Math.abs(p) === 2 && <circle cx="17.5" cy="12.5" r="1.3" className="pc__dot" />}
    {Math.abs(p) === 3 && <path d="M22 13l-3 5" className="pc__cut" />}
  </svg>
)
const at = (i: number) => `${'abcdefgh'[i & 7]}${8 - (i >> 3)}`

export default function Chess({ level, tell, done }: PlayProps) {
  const [s, setS] = useState<State>(start)
  const [seen, setSeen] = useState<string[]>(() => [keyOf(start())])
  const [sel, setSel] = useState(-1)
  const [last, setLast] = useState<Slide>()
  const [ask, setAsk] = useState<Move[] | null>(null)
  const end = result(s, seen)
  const over = end.over
  const yours = s.turn === 1 && !over
  const moves = yours ? legal(s) : []
  const from = moves.filter((m) => m.from === sel)

  const commit = (m: Move) => {
    const n = play(s, m)
    setS(n)
    setSeen([...seen, keyOf(n)])
    setLast({ from: m.from, to: m.to, key: seen.length })
    setSel(-1)
    setAsk(null)
  }
  useEffect(() => {
    if (end.over) {
      done({ won: end.winner === 1, text: end.winner === 1 ? 'You won' : end.winner ? 'The computer won' : 'It is a draw', note: `${end.why}.` })
      return
    }
    const check = inCheck(s)
    tell({ text: s.turn === 1 ? 'Your turn' : 'Computer’s turn', note: check ? (s.turn === 1 ? 'Your king is in check.' : 'Check.') : '' })
    if (s.turn === 1) return
    // Time for your own piece to land first
    const t = setTimeout(() => {
      const m = think(s, level, seen)
      if (m) commit(m)
    }, 420)
    return () => clearTimeout(t)
    // Runs once per position
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s])

  const pick = (i: number) => {
    if (!yours || ask) return
    if (s.b[i] > 0) return setSel(i)
    const to = from.filter((m) => m.to === i)
    if (to.length > 1) setAsk(to)
    else if (to.length) commit(to[0])
    else setSel(-1)
  }
  const king = inCheck(s) ? s.b.indexOf(6 * s.turn) : -1
  return (
    <>
      <Board
        name="Chess board, you are white"
        slide={last}
        mine={(i) => yours && !ask && s.b[i] > 0}
        onPick={pick}
        squares={s.b.map((p, i) => {
          const to = from.some((m) => m.to === i)
          return {
            piece: p ? <Piece p={p} /> : undefined,
            label: `${at(i)}, ${p ? `${p > 0 ? 'white' : 'black'} ${NAMES[Math.abs(p)]}` : 'empty'}${to ? ', can move here' : ''}`,
            mark: [i === sel && 'is-sel', to && (p ? 'is-hit' : 'is-to'), (last?.from === i || last?.to === i) && 'is-last', i === king && 'is-check'].filter(Boolean).join(' '),
          }
        })}
      />
      {ask && (
        <div className="bd__ask" role="group" aria-label="Turn your pawn into">
          <p>Turn your pawn into</p>
          <div>
            {ask.map((m) => (
              <button key={m.promo} type="button" aria-label={NAMES[m.promo!]} autoFocus={m.promo === 5} onClick={() => commit(m)}>
                <Piece p={m.promo!} />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
