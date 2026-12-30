// American checkers: captures are forced, a piece keeps jumping while it can, and a man that reaches the far row becomes
// a king and stops there. You are positive and move up the board; the computer is negative. 1 is a man, 2 a king.
import type { Level, Side } from './chess'

export type State = { b: number[]; turn: Side; quiet: number }
/** Every square the piece stops on, starting with its own, and the squares it captures. */
export type Move = { path: number[]; hits: number[] }

export const start = (): State => ({
  b: Array.from({ length: 64 }, (_, i) => (((i >> 3) + i) % 2 ? (i < 24 ? -1 : i > 39 ? 1 : 0) : 0)),
  turn: 1,
  quiet: 0,
})
const at = (r: number, f: number) => (r >= 0 && r < 8 && f >= 0 && f < 8 ? r * 8 + f : -1)

export function legal(s: State): Move[] {
  const { b, turn } = s
  const jumps: Move[] = []
  const steps: Move[] = []
  for (let from = 0; from < 64; from++) {
    const p = b[from]
    if (p * turn <= 0) continue
    const rows = Math.abs(p) === 2 ? [-1, 1] : [-turn]
    const hop = (sq: number, path: number[], hits: number[]) => {
      let more = false
      // A new king stops
      const crowned = Math.abs(p) === 1 && path.length > 1 && sq >> 3 === (turn > 0 ? 0 : 7)
      if (!crowned)
        for (const dr of rows)
          for (const df of [-1, 1]) {
            const over = at((sq >> 3) + dr, (sq & 7) + df)
            const to = at((sq >> 3) + dr * 2, (sq & 7) + df * 2)
            if (to < 0 || b[over] * turn >= 0 || hits.includes(over) || (b[to] && to !== from)) continue
            more = true
            hop(to, [...path, to], [...hits, over])
          }
      if (!more && hits.length) jumps.push({ path, hits })
    }
    hop(from, [from], [])
    if (!jumps.length)
      for (const dr of rows)
        for (const df of [-1, 1]) {
          const to = at((from >> 3) + dr, (from & 7) + df)
          if (to >= 0 && !b[to]) steps.push({ path: [from, to], hits: [] })
        }
  }
  return jumps.length ? jumps : steps
}

export function play(s: State, m: Move): State {
  const b = s.b.slice()
  const from = m.path[0]
  const to = m.path[m.path.length - 1]
  const man = Math.abs(b[from]) === 1
  const p = man && to >> 3 === (s.turn > 0 ? 0 : 7) ? 2 * s.turn : b[from]
  b[from] = 0
  for (const h of m.hits) b[h] = 0
  b[to] = p
  return { b, turn: -s.turn as Side, quiet: man || m.hits.length ? 0 : s.quiet + 1 }
}

/** 1 if you won, -1 if the computer did, 0 for a draw, null while playing. */
export const winner = (s: State): Side | 0 | null => (s.quiet >= 80 ? 0 : legal(s).length ? null : (-s.turn as Side))

function score(s: State): number {
  let t = 0
  let mine = 0
  let theirs = 0
  for (let i = 0; i < 64; i++) {
    const p = s.b[i]
    if (!p) continue
    if (p > 0) mine++
    else theirs++
    const side = Math.sign(p)
    const r = side > 0 ? 7 - (i >> 3) : i >> 3 // rows moved up
    const f = i & 7
    const centre = f > 1 && f < 6 ? 3 : 0
    t += side * (Math.abs(p) === 2 ? 175 + centre * 2 - Math.abs(3.5 - (i >> 3)) : 100 + r * 3 + centre + (r === 0 ? 9 : 0))
  }
  // Trading is good when ahead
  t += ((mine - theirs) * 40) / Math.max(1, mine + theirs)
  return t * s.turn
}

export function think(s: State, level: Level, ms = 450): Move | null {
  const moves = legal(s)
  if (!moves.length) return null
  if (moves.length === 1) return moves[0]
  if (level === 'easy' && Math.random() < 0.35) return moves[Math.floor(Math.random() * moves.length)]
  const end = performance.now() + ms
  let out = false
  let nodes = 0
  const search = (st: State, depth: number, a: number, b: number, ply: number): number => {
    if ((++nodes & 255) === 0 && performance.now() > end) out = true
    if (out) return 0
    const list = legal(st)
    if (!list.length) return -10000 + ply
    if (st.quiet >= 80) return 0
    if (depth <= 0 && !list[0].hits.length) return score(st)
    for (const m of list) {
      const v = -search(play(st, m), depth - 1, -b, -a, ply + 1)
      if (v >= b) return v
      a = Math.max(a, v)
    }
    return a
  }
  let order = moves.map((m) => ({ m, v: Math.random() })).sort((x, y) => y.v - x.v)
  for (let depth = 1; depth <= (level === 'easy' ? 1 : level === 'medium' ? 4 : 20); depth++) {
    let a = -Infinity
    const round: typeof order = []
    for (const { m } of order) {
      const v = -search(play(s, m), depth - 1, -Infinity, -a + 8, 1) + Math.random() * (level === 'hard' ? 1 : 7)
      if (out) break
      round.push({ m, v })
      a = Math.max(a, v)
    }
    if (out) break
    order = round.sort((x, y) => y.v - x.v)
    if (Math.abs(order[0].v) > 9000) break
  }
  return order[0].m
}
