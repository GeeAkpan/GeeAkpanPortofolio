import { useEffect, useState, type CSSProperties, type FormEvent } from 'react'
import { games, type GameId } from '../data/games'
import { saveScore, topScores, type Row } from '../data/scores'
import { ServerError } from '../data/server'

const scored = games.filter((g) => g.kind === 'score')
const NAME = 'player-name'
const problems: Record<string, string> = {
  name: 'Please use another name: 2 to 16 letters or numbers.',
  limit: 'That is a lot of scores. Try again in an hour.',
  round: 'This round can no longer be saved. Play again to save a score.',
  score: 'This score could not be saved.',
}

/** Name box on the end screen. */
export function SaveScore({ game, score, ticket, onSaved }: { game: GameId; score: number; ticket?: Promise<string>; onSaved: (top: Row[], name: string) => void }) {
  const [name, setName] = useState(() => {
    try {
      return localStorage.getItem(NAME) ?? ''
    } catch {
      return ''
    }
  })
  const [state, setState] = useState<'ask' | 'busy' | 'done'>('ask')
  const [note, setNote] = useState('')
  const save = async (e: FormEvent) => {
    e.preventDefault()
    if (state !== 'ask') return
    setState('busy')
    setNote('')
    try {
      const { top, place } = await saveScore({ game, score, name, round: (await ticket) ?? '' })
      try {
        localStorage.setItem(NAME, name)
      } catch {
        /* they can type it again next time */
      }
      setState('done')
      setNote(place ? `You are number ${place} on the leaderboard` : 'Saved to the leaderboard')
      onSaved(top, name.replace(/\s+/g, ' ').trim())
    } catch (err) {
      setState('ask')
      setNote((err instanceof ServerError && problems[err.message]) || 'That did not save. Check your connection and try again.')
    }
  }
  return (
    <>
      {state !== 'done' && (
        <form className="sv" onSubmit={save}>
          <input required minLength={2} maxLength={16} autoComplete="nickname" placeholder="Your name" aria-label="Your name for the public leaderboard" value={name} onChange={(e) => setName(e.target.value)} />
          <button type="submit" className="btn" aria-disabled={state === 'busy'}>
            {state === 'busy' ? 'Saving' : 'Join leaderboard'}
          </button>
        </form>
      )}
      {note && (
        <p className="sv__note" role="status">
          {note}
        </p>
      )}
    </>
  )
}

/** Top 10. Shows one game when `only` is given, otherwise tabs for every game with a score. `fresh` replaces the list after a save. */
export function Leaderboard({ only, fresh, me }: { only?: GameId; fresh?: Row[]; me?: string }) {
  const [tab, setTab] = useState<GameId>('shooting')
  const [lists, setLists] = useState<Partial<Record<GameId, Row[] | 'failed'>>>({})
  const id = only ?? tab
  const game = games.find((g) => g.id === id)!
  useEffect(() => {
    let gone = false
    const put = (v: Row[] | 'failed') => !gone && setLists((l) => ({ ...l, [id]: v }))
    topScores(id).then(put, () => put('failed'))
    return () => {
      gone = true
    }
  }, [id])
  const rows = fresh ?? lists[id]
  return (
    <section className="lb" style={{ '--c': `var(--${game.colour})` } as CSSProperties}>
      <div className="lb__head">
        <h2>{only ? `${game.name} leaderboard` : 'Leaderboard'}</h2>
        {!only && (
          <div className="lb__tabs">
            {scored.map((g) => (
              <button key={g.id} type="button" aria-pressed={g.id === id} onClick={() => setTab(g.id)}>
                {g.name}
              </button>
            ))}
          </div>
        )}
      </div>
      {!rows ? (
        <p role="status">Loading scores</p>
      ) : rows === 'failed' ? (
        <p>The leaderboard could not load. Refresh the page to try again.</p>
      ) : rows.length ? (
        <ol>
          {rows.map((r) => (
            <li key={r.place} className={me && r.name.toLowerCase() === me.toLowerCase() ? 'is-me' : undefined}>
              <i>{r.place}</i>
              <span>{r.name}</span>
              <b>{r.score}</b>
            </li>
          ))}
        </ol>
      ) : (
        <p>No scores yet. Play a round and take first place.</p>
      )}
    </section>
  )
}
