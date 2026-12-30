import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { games, type GameId, type GameInfo } from '../data/games'

const KEY = 'best-scores'
type Best = Partial<Record<GameId, number>>
const readBest = (): Best => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}')
  } catch {
    return {}
  }
}

/** One small drawing per game for its card. */
function Art({ id }: { id: GameId }) {
  const ring = (r: number, fill: string) => <circle key={r} cx="60" cy="60" r={r} fill={fill} />
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      {id === 'shooting' && (
        <>
          {[ring(48, '#141414'), ring(42, '#fffdf8'), ring(29, '#f0563f'), ring(15, '#fffdf8')]}
          <g stroke="#141414" strokeWidth="5" strokeLinecap="round" fill="none">
            <circle cx="78" cy="46" r="17" />
            <path d="M78 20v14M78 58v14M52 46h14M90 46h14" />
          </g>
        </>
      )}
      {id === 'arrow' && (
        <>
          <ellipse cx="86" cy="60" rx="20" ry="50" fill="#141414" />
          <ellipse cx="86" cy="60" rx="17" ry="46" fill="#fffdf8" />
          <ellipse cx="86" cy="60" rx="12" ry="33" fill="#b4d4ff" />
          <ellipse cx="86" cy="60" rx="7" ry="19" fill="#f0563f" />
          <path d="M8 60h74" stroke="#141414" strokeWidth="5" strokeLinecap="round" />
          <path d="M4 49l15 11L4 71l6-11z" fill="#f0563f" />
        </>
      )}
      {id === 'basketball' && (
        <g stroke="#141414" strokeWidth="5" fill="none">
          <circle cx="60" cy="60" r="46" fill="#f0803c" />
          <path d="M14 60h92M60 14v92M27 28c22 18 22 46 0 64M93 28c-22 18-22 46 0 64" />
        </g>
      )}
      {id === 'darts' && (
        <>
          {[ring(50, '#141414'), ring(42, '#fffdf8'), ring(34, '#5fae3b'), ring(28, '#fffdf8'), ring(12, '#5fae3b'), ring(6, '#f0563f')]}
          <path d="M61 59l28-28" stroke="#141414" strokeWidth="6" strokeLinecap="round" />
          <path d="M86 34l4-18 8 6 6 8-18 4z" fill="#f0563f" />
        </>
      )}
    </svg>
  )
}

function Stage({ game, best, onScore, onBack }: { game: GameInfo; best: number; onScore: (n: number) => void; onBack: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const again = useRef<HTMLButtonElement>(null)
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [left, setLeft] = useState(0)
  const [end, setEnd] = useState<{ score: number; record: boolean } | null>(null)
  const [failed, setFailed] = useState(false)
  const finish = useRef<(n: number) => void>(() => {})
  useEffect(() => {
    finish.current = (n) => {
      setEnd({ score: n, record: n > best })
      if (n > best) onScore(n)
      // Wait a beat, so a click meant for the game does not press the button
      window.setTimeout(() => again.current?.focus({ preventScroll: true }), 600)
    }
  })

  useEffect(() => {
    let stop = () => {}
    let gone = false
    import('../games').then(
      ({ mountGame, play }) => {
        if (gone) return
        stop = mountGame(canvas.current!, play[game.id], { score: setScore, left: setLeft, end: (n) => finish.current(n) })
        canvas.current!.focus({ preventScroll: true })
      },
      () => setFailed(true),
    )
    return () => {
      gone = true
      stop()
    }
  }, [game.id, round])

  const restart = () => {
    setScore(0)
    setEnd(null)
    setRound(round + 1)
  }
  return (
    <section className="gs" style={{ '--c': `var(--${game.colour})` } as CSSProperties}>
      <div className="gs__bar">
        <button type="button" className="btn btn--soft" onClick={onBack}>
          ← All games
        </button>
        <p>
          <span>
            Score <b>{score}</b>
          </span>
          <span>
            {game.left} <b>{left}</b>
          </span>
          <span className="gs__best">
            Best <b>{Math.max(best, score)}</b>
          </span>
        </p>
      </div>
      <div className="gs__box">
        <canvas key={round} ref={canvas} tabIndex={0} aria-label={`${game.name} game. ${game.how} ${game.keys}`} />
        {failed && <p className="gs__fail">The game could not load. Check your connection and refresh the page.</p>}
        {end && (
          <div className="gs__end" role="status">
            <small>{end.record ? 'New best score' : 'Your score'}</small>
            <strong>{end.score}</strong>
            <div>
              <button type="button" ref={again} className="btn" onClick={restart}>
                Play again
              </button>
              <button type="button" className="btn gs__more" onClick={onBack}>
                All games
              </button>
            </div>
          </div>
        )}
      </div>
      <p className="gs__how">
        {game.how} <span>{game.keys}</span>
      </p>
    </section>
  )
}

export function GamesPage() {
  const [id, setId] = useState<GameId | null>(null)
  const [best, setBest] = useState<Best>({})
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    // Read after the first render: the prerendered HTML has no scores in it.
    queueMicrotask(() => setBest(readBest()))
  }, [])
  const save = useCallback((game: GameId, n: number) => {
    setBest((b) => {
      const next = { ...b, [game]: n }
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        /* scores last until the page is closed */
      }
      return next
    })
  }, [])
  const open = (next: GameId | null) => {
    setId(next)
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (!next) requestAnimationFrame(() => title.current?.focus({ preventScroll: true }))
  }
  const game = games.find((g) => g.id === id)
  if (game) return (
    <>
      <h1 className="sr">{game.name}</h1>
      <Stage key={game.id} game={game} best={best[game.id] ?? 0} onScore={(n) => save(game.id, n)} onBack={() => open(null)} />
    </>
  )
  return (
    <>
      <div className="hero hero--role hero--book">
        <h1 className="role-title" ref={title} tabIndex={-1} data-page-title="">
          Take a break
        </h1>
        <p>Four quick games, about a minute each. Your best scores are saved on this device.</p>
      </div>
      <section className="gl">
        {games.map((g) => (
          <button key={g.id} type="button" className="gc" style={{ background: `var(--${g.colour})` }} onClick={() => open(g.id)}>
            <Art id={g.id} />
            <b>{g.name}</b>
            <span>{g.text}</span>
            <small>{best[g.id] ? `Best score ${best[g.id]}` : 'Play'}</small>
          </button>
        ))}
      </section>
    </>
  )
}
