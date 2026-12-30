import { useEffect, useState } from 'react'
import { legal, play, start, think, winner, type Move, type State } from '../../games/checkers'
import { Board, type Slide } from './Board'
import type { PlayProps } from './Match'

const Piece = ({ p }: { p: number }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className={p > 0 ? 'pc pc--w' : 'pc pc--b'}>
    <circle cx="20" cy="21.5" r="15" />
    <circle cx="20" cy="19" r="15" />
    {Math.abs(p) === 2 ? <path d="M12 25V13l4.5 4.5L20 11l3.5 6.5L28 13v12z" className="pc__crown" /> : <circle cx="20" cy="19" r="9.5" className="pc__ring" />}
  </svg>
)

export default function Checkers({ level, tell, done }: PlayProps) {
  const [s, setS] = useState<State>(start)
  /** A move on its way: `n` is how many squares of its path are done. */
  const [going, setGoing] = useState<{ m: Move; n: number } | null>(null)
  /** The squares you have chosen so far. */
  const [path, setPath] = useState<number[]>([])
  const [last, setLast] = useState<Slide>()
  const [turns, setTurns] = useState(0)
  const win = winner(s)
  const yours = s.turn === 1 && win === null && !going
  const moves = yours ? legal(s) : []
  const open = path.length ? moves.filter((m) => path.every((x, i) => m.path[i] === x)) : []
  const targets = open.map((m) => m.path[path.length])

  // The board as it looks halfway through a jump
  const b = s.b.slice()
  const now = going ? going.m.path.slice(0, going.n + 1) : path
  const hits = going ? going.m.hits.slice(0, going.n) : (open[0]?.hits.slice(0, path.length - 1) ?? [])
  if (now.length > 1) {
    b[now[now.length - 1]] = b[now[0]]
    if (now[0] !== now[now.length - 1]) b[now[0]] = 0
    for (const h of hits) b[h] = 0
  }
  const finish = (m: Move) => {
    setS(play(s, m))
    setTurns(turns + 1)
    setGoing(null)
    setPath([])
  }
  useEffect(() => {
    if (win !== null) {
      done({ won: win === 1, text: win === 1 ? 'You won' : win ? 'The computer won' : 'It is a draw', note: win ? (win === 1 ? 'The computer has no moves left.' : 'You have no moves left.') : 'Forty moves each without a capture.' })
      return
    }
    tell({ text: s.turn === 1 ? 'Your turn' : 'Computer’s turn', note: s.turn === 1 && legal(s)[0].hits.length ? 'You have to jump.' : '' })
    if (s.turn === 1) return
    const t = setTimeout(() => {
      const m = think(s, level)
      if (m) setGoing({ m, n: 0 })
    }, 420)
    return () => clearTimeout(t)
    // Runs once per position
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s])
  useEffect(() => {
    if (!going) return
    const { m, n } = going
    const t = setTimeout(() => {
      if (n === m.path.length - 1) return finish(m)
      setLast({ from: m.path[n], to: m.path[n + 1], key: `${turns}.${n}` })
      setGoing({ m, n: n + 1 })
    }, n ? 300 : 0)
    return () => clearTimeout(t)
    // Runs once per step
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [going])

  const pick = (i: number) => {
    if (!yours) return
    const next = open.find((m) => m.path[path.length] === i)
    if (next) {
      setLast({ from: path[path.length - 1], to: i, key: `${turns}.${path.length}` })
      if (next.path.length === path.length + 1) finish(next)
      else setPath([...path, i])
    } else if (path.length < 2) setPath(moves.some((m) => m.path[0] === i) ? [i] : [])
  }
  return (
    <Board
      name="Checkers board, you are white"
      slide={last}
      mine={(i) => yours && path.length < 2 && moves.some((m) => m.path[0] === i)}
      onPick={pick}
      squares={b.map((p, i) => {
        const to = targets.includes(i)
        const can = yours && path.length < 2 && moves.some((m) => m.path[0] === i)
        return {
          piece: p ? <Piece p={p} /> : undefined,
          label: `Row ${(i >> 3) + 1}, column ${(i & 7) + 1}, ${p ? `${p > 0 ? 'your' : 'computer'} ${Math.abs(p) === 2 ? 'king' : 'piece'}` : 'empty'}${to ? ', can move here' : ''}`,
          mark: [path[path.length - 1] === i && 'is-sel', to && 'is-to', can && 'is-can', (last?.from === i || last?.to === i) && 'is-last'].filter(Boolean).join(' '),
        }
      })}
    />
  )
}
