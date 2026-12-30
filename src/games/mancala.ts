// Kalah, the mancala most people know. Pits 0 to 5 are yours and 6 is your store; 7 to 12 are the computer's and 13 its store.
import type { Level } from './chess'

export type State = { p: number[]; turn: 0 | 1 }
export const start = (): State => ({ p: [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0], turn: 0 })
export const legal = (s: State) => [0, 1, 2, 3, 4, 5].map((i) => i + s.turn * 7).filter((i) => s.p[i])

export type Frame = { p: number[]; at: number; note?: string }
/** Plays a pit. `frames` shows the board after each seed, for the animation. */
export function sow(s: State, pit: number, film?: Frame[]): State {
  const p = s.p.slice()
  const store = 6 + s.turn * 7
  const skip = 13 - s.turn * 7
  let n = p[pit]
  let at = pit
  p[pit] = 0
  film?.push({ p: p.slice(), at })
  while (n) {
    at = (at + 1) % 14
    if (at === skip) continue
    p[at]++
    n--
    film?.push({ p: p.slice(), at })
  }
  let turn = (1 - s.turn) as 0 | 1
  if (at === store) {
    turn = s.turn
    if (film) film[film.length - 1].note = 'again'
  } else if (p[at] === 1 && at >= s.turn * 7 && at < store && p[12 - at]) {
    // Last seed in your own empty pit: take it and the seeds opposite
    p[store] += p[12 - at] + 1
    p[at] = 0
    p[12 - at] = 0
    film?.push({ p: p.slice(), at: store, note: 'capture' })
  }
  const empty = (side: number) => [0, 1, 2, 3, 4, 5].every((i) => !p[i + side * 7])
  if (empty(0) || empty(1)) {
    for (const side of [0, 1]) for (let i = 0; i < 6; i++) {
      p[6 + side * 7] += p[i + side * 7]
      p[i + side * 7] = 0
    }
    film?.push({ p: p.slice(), at: -1, note: 'end' })
  }
  return { p, turn }
}
export const over = (s: State) => s.p[6] + s.p[13] === 48

export function think(s: State, level: Level): number {
  const me = s.turn
  const depth = level === 'easy' ? 1 : level === 'medium' ? 4 : 9
  const moves = legal(s)
  if (level === 'easy' && Math.random() < 0.35) return moves[Math.floor(Math.random() * moves.length)]
  const search = (st: State, d: number, a: number, b: number): number => {
    const lead = st.p[6 + me * 7] - st.p[13 - me * 7]
    if (over(st)) return lead * 100
    if (d === 0) return lead * 4 + st.p.slice(me * 7, me * 7 + 6).reduce((x, y) => x + y, 0) * 0.3
    const max = st.turn === me
    let v = max ? -Infinity : Infinity
    for (const m of legal(st)) {
      const w = search(sow(st, m), d - 1, a, b)
      if (max) a = Math.max(a, (v = Math.max(v, w)))
      else b = Math.min(b, (v = Math.min(v, w)))
      if (a >= b) break
    }
    return v
  }
  return moves.map((m) => ({ m, v: search(sow(s, m), depth - 1, -Infinity, Infinity) + Math.random() * 0.2 })).reduce((x, y) => (y.v > x.v ? y : x)).m
}
