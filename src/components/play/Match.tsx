import { lazy, Suspense, useState, type ComponentType, type CSSProperties } from 'react'
import type { GameInfo } from '../../data/games'
import type { Level } from '../../games/chess'
import { ShareScore } from '../ShareScore'

export type Told = { text: string; note?: string }
/** What a game tells the page around it. `code` goes in the shared link; it is the level unless the game gives one. */
export type PlayProps = { level: Level; tell: (t: Told) => void; done: (r: Told & { won: boolean; code?: string }) => void }

const bodies: Record<string, ComponentType<PlayProps>> = {
  chess: lazy(() => import('./Chess')),
  checkers: lazy(() => import('./Checkers')),
  mancala: lazy(() => import('./Mancala')),
  nineball: lazy(() => import('./NineBall')),
  word: lazy(() => import('./GuessWord')),
}
const LEVELS: Level[] = ['easy', 'medium', 'hard']
const KEY = 'game-level'
const readLevel = (): Level => {
  try {
    return LEVELS.find((l) => l === localStorage.getItem(KEY)) ?? 'easy'
  } catch {
    return 'easy'
  }
}

/** The page around the games that are won or lost: whose turn it is, the level, and what to do at the end. */
export function Match({ game, wins, onWin, onBack }: { game: GameInfo; wins: number; onWin: () => void; onBack: () => void }) {
  const [level, setLevel] = useState<Level>(readLevel)
  const [round, setRound] = useState(0)
  const [said, setSaid] = useState<Told>({ text: '' })
  const [won, setWon] = useState<string | null>(null)
  const [over, setOver] = useState(false)
  const [sharing, setSharing] = useState(false)
  const Body = bodies[game.id]
  const again = (next = level) => {
    setLevel(next)
    setSaid({ text: '' })
    setWon(null)
    setOver(false)
    setRound(round + 1)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* the level is asked again next time */
    }
  }
  return (
    <section className={`gs mt mt--${game.id}`} style={{ '--c': `var(--${game.colour})` } as CSSProperties}>
      <div className="gs__bar">
        <button type="button" className="btn btn--soft" onClick={onBack}>
          ← All games
        </button>
        <p>
          <span>
            Won <b>{wins}</b>
          </span>
        </p>
      </div>
      <div className="mt__grid">
        <div className={`mt__say${over ? ' is-over' : ''}`} role="status">
          <h2>{said.text || game.name}</h2>
          <p>{said.note}</p>
        </div>
        <div className="mt__box">
          <Suspense fallback={null}>
            <Body
              key={round}
              level={level}
              tell={setSaid}
              done={(r) => {
                setSaid(r)
                setOver(true)
                if (!r.won) return
                setWon(r.code ?? level)
                onWin()
              }}
            />
          </Suspense>
        </div>
        <div className="mt__menu">
          {game.kind === 'match' && (
            <div className="mt__levels" role="group" aria-label="Level">
              {LEVELS.map((l) => (
                <button key={l} type="button" aria-pressed={l === level} onClick={() => l !== level && again(l)}>
                  {l.charAt(0).toUpperCase() + l.slice(1)}
                </button>
              ))}
            </div>
          )}
          <div className="mt__go">
            {won && (
              <button type="button" className="btn btn--ink" onClick={() => setSharing(true)}>
                Share my win
              </button>
            )}
            <button type="button" className={`btn ${over && !won ? 'btn--ink' : 'btn--soft'}`} onClick={() => again()}>
              {over ? 'Play again' : 'Start over'}
            </button>
          </div>
          <p className="gs__how">
            {game.how} <span>{game.keys}</span>
          </p>
        </div>
      </div>
      {sharing && won && <ShareScore game={game} code={won} onClose={() => setSharing(false)} />}
    </section>
  )
}
