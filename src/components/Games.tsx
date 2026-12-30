import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { gameArt } from '../data/gameArt'
import { games, type GameId, type GameInfo } from '../data/games'
import { startRound, type Row } from '../data/scores'
import { Leaderboard, SaveScore } from './Leaderboard'
import { ShareScore } from './ShareScore'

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
const Art = ({ id }: { id: GameId }) => <svg viewBox="0 0 120 120" aria-hidden="true" dangerouslySetInnerHTML={{ __html: gameArt[id] }} />

function Stage({ game, best, beat, onScore, onBack }: { game: GameInfo; best: number; beat: number; onScore: (n: number) => void; onBack: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const again = useRef<HTMLButtonElement>(null)
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [left, setLeft] = useState(0)
  const [end, setEnd] = useState<{ score: number; record: boolean } | null>(null)
  const [failed, setFailed] = useState(false)
  const [sharing, setSharing] = useState(false)
  const [saved, setSaved] = useState<{ top: Row[]; name: string } | null>(null)
  const ticket = useRef<Promise<string>>(undefined)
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
        ticket.current = startRound(game.id)
        ticket.current.catch(() => {})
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
    setSharing(false)
    setSaved(null)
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
          <div className="gs__end">
            <small role="status">{beat > 0 ? (end.score > beat ? `You beat ${beat}` : `Score to beat: ${beat}`) : end.record ? 'New best score' : 'Your score'}</small>
            <strong>{end.score}</strong>
            {end.score > 0 && <SaveScore game={game.id} score={end.score} ticket={ticket.current} onSaved={(top, name) => setSaved({ top, name })} />}
            <div className="gs__go">
              <button type="button" ref={again} className="btn" onClick={restart}>
                Play again
              </button>
              <button type="button" className="btn gs__more" onClick={() => setSharing(true)}>
                Share my score
              </button>
            </div>
          </div>
        )}
      </div>
      {sharing && end && <ShareScore game={game} score={end.score} onClose={() => setSharing(false)} />}
      <p className="gs__how">
        {beat > 0 && <strong>Score to beat: {beat}. </strong>}
        {game.how} <span>{game.keys}</span>
      </p>
      <Leaderboard key={round} only={game.id} fresh={saved?.top} me={saved?.name} />
    </section>
  )
}

export function GamesPage() {
  const [id, setId] = useState<GameId | null>(null)
  const [best, setBest] = useState<Best>({})
  const [beat, setBeat] = useState<{ id: GameId; score: number } | null>(null)
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    // Read after the first render: the prerendered HTML has no scores in it.
    // Shared links look like /games/?play=darts&beat=120 and open that game straight away.
    queueMicrotask(() => {
      setBest(readBest())
      const q = new URLSearchParams(window.location.search)
      const shared = games.find((g) => g.id === q.get('play'))
      if (!shared) return
      setId(shared.id)
      setBeat({ id: shared.id, score: Math.min(999, Math.max(0, Math.floor(Number(q.get('beat'))) || 0)) })
      window.history.replaceState(null, '', window.location.pathname)
    })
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
      <Stage key={game.id} game={game} best={best[game.id] ?? 0} beat={beat?.id === game.id ? beat.score : 0} onScore={(n) => save(game.id, n)} onBack={() => open(null)} />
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
      <Leaderboard />
    </>
  )
}
