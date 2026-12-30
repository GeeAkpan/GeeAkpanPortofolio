// Chess rules and a small computer player. White is positive, black negative: 1 pawn, 2 knight, 3 bishop, 4 rook, 5 queen, 6 king.
// Square 0 is a8 (top left), 63 is h1.
export type Side = 1 | -1
export type Move = { from: number; to: number; promo?: number; ep?: boolean }
export type State = { b: number[]; turn: Side; castle: number; ep: number; half: number }
export type Level = 'easy' | 'medium' | 'hard'

const BACK = [4, 2, 3, 5, 6, 3, 2, 4]
export const start = (): State => ({ b: [...BACK.map((p) => -p), ...Array(8).fill(-1), ...Array(32).fill(0), ...Array(8).fill(1), ...BACK], turn: 1, castle: 15, ep: -1, half: 0 })

const KNIGHT = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]
const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]]
const LINE = [[1, 0], [-1, 0], [0, 1], [0, -1]]
const ALL = [...DIAG, ...LINE]
const on = (r: number, f: number) => r >= 0 && r < 8 && f >= 0 && f < 8

export function attacked(b: number[], sq: number, by: Side): boolean {
  const r = sq >> 3
  const f = sq & 7
  // A pawn of `by` attacks towards the other side
  for (const df of [-1, 1]) if (on(r + by, f + df) && b[(r + by) * 8 + f + df] === by) return true
  for (const [dr, df] of KNIGHT) if (on(r + dr, f + df) && b[(r + dr) * 8 + f + df] === 2 * by) return true
  for (let i = 0; i < 8; i++) {
    const [dr, df] = ALL[i]
    for (let n = 1; n < 8 && on(r + dr * n, f + df * n); n++) {
      const p = b[(r + dr * n) * 8 + f + df * n] * by
      if (!p) continue
      if (p === 5 || p === (i < 4 ? 3 : 4) || (p === 6 && n === 1)) return true
      break
    }
  }
  return false
}
export const inCheck = (s: State, side: Side = s.turn) => attacked(s.b, s.b.indexOf(6 * side), -side as Side)

function pseudo(s: State, captures = false): Move[] {
  const { b, turn } = s
  const out: Move[] = []
  const add = (from: number, to: number) => out.push({ from, to })
  for (let from = 0; from < 64; from++) {
    const p = b[from] * turn
    if (p <= 0) continue
    const r = from >> 3
    const f = from & 7
    if (p === 1) {
      const to = from - 8 * turn
      const last = turn > 0 ? r === 1 : r === 6
      const push = (t: number, ep = false) => {
        if (last) for (const promo of captures ? [5] : [5, 4, 3, 2]) out.push({ from, to: t, promo })
        else out.push(ep ? { from, to: t, ep } : { from, to: t })
      }
      if ((!captures || last) && !b[to]) {
        push(to)
        if (!captures && (turn > 0 ? r === 6 : r === 1) && !b[to - 8 * turn]) add(from, to - 8 * turn)
      }
      for (const df of [-1, 1]) {
        if (!on(r - turn, f + df)) continue
        const t = to + df
        if (b[t] * turn < 0) push(t)
        else if (t === s.ep) push(t, true)
      }
      continue
    }
    const slide = p >= 3 && p <= 5
    for (const [dr, df] of p === 2 ? KNIGHT : p === 3 ? DIAG : p === 4 ? LINE : ALL) {
      for (let n = 1; on(r + dr * n, f + df * n); n++) {
        const t = (r + dr * n) * 8 + f + df * n
        const q = b[t] * turn
        if (q > 0) break
        if (q < 0 || !captures) add(from, t)
        if (q < 0 || !slide) break
      }
    }
    if (p === 6 && !captures) {
      const home = turn > 0 ? 60 : 4
      const [k, q] = turn > 0 ? [1, 2] : [4, 8]
      const foe = -turn as Side
      if (from === home && s.castle & (k | q) && !attacked(b, home, foe)) {
        if (s.castle & k && !b[home + 1] && !b[home + 2] && !attacked(b, home + 1, foe)) add(home, home + 2)
        if (s.castle & q && !b[home - 1] && !b[home - 2] && !b[home - 3] && !attacked(b, home - 1, foe)) add(home, home - 2)
      }
    }
  }
  return out
}

const RIGHTS: Record<number, number> = { 60: 3, 63: 1, 56: 2, 4: 12, 7: 4, 0: 8 }
export function play(s: State, m: Move): State {
  const b = s.b.slice()
  const p = b[m.from]
  const kind = Math.abs(p)
  const half = kind === 1 || b[m.to] ? 0 : s.half + 1
  b[m.to] = m.promo ? m.promo * s.turn : p
  b[m.from] = 0
  if (m.ep) b[m.to + 8 * s.turn] = 0
  if (kind === 6 && Math.abs(m.to - m.from) === 2) {
    const right = m.to > m.from
    b[m.from + (right ? 1 : -1)] = b[m.from + (right ? 3 : -4)]
    b[m.from + (right ? 3 : -4)] = 0
  }
  return { b, turn: -s.turn as Side, castle: s.castle & ~((RIGHTS[m.from] ?? 0) | (RIGHTS[m.to] ?? 0)), ep: kind === 1 && Math.abs(m.to - m.from) === 16 ? (m.from + m.to) / 2 : -1, half }
}
const safe = (s: State, m: Move) => {
  const n = play(s, m)
  return inCheck(n, s.turn) ? null : n
}
export const legal = (s: State) => pseudo(s).filter((m) => safe(s, m))

/** Same position with the same rights, for the threefold rule. */
export const keyOf = (s: State) => `${s.b.join('')}${s.turn}${s.castle}${s.ep}`
export type Result = { over: false } | { over: true; winner: Side | 0; why: string }
export function result(s: State, seen: string[] = []): Result {
  if (!legal(s).length) return inCheck(s) ? { over: true, winner: -s.turn as Side, why: 'Checkmate' } : { over: true, winner: 0, why: 'Stalemate' }
  if (s.half >= 100) return { over: true, winner: 0, why: '50 moves without a capture or pawn move' }
  const k = keyOf(s)
  if (seen.filter((x) => x === k).length >= 3) return { over: true, winner: 0, why: 'The same position three times' }
  const men = s.b.map(Math.abs).filter((p) => p && p !== 6)
  if (!men.length || (men.length === 1 && (men[0] === 2 || men[0] === 3))) return { over: true, winner: 0, why: 'Not enough pieces to win' }
  return { over: false }
}

const VALUE = [0, 100, 320, 330, 500, 900, 0]
/** Small bonuses for good squares, seen from the piece's own side (r = 0 is the far end). */
function placed(p: number, r: number, f: number, late: boolean): number {
  const mid = 3.5 - Math.max(Math.abs(r - 3.5), Math.abs(f - 3.5))
  if (p === 1) return (6 - r) * (late ? 14 : 6) + (r <= 4 && r >= 3 && f >= 2 && f <= 5 ? 16 : 0) - (r === 6 && (f === 3 || f === 4) ? 18 : 0)
  if (p === 2) return mid * 13 - 18
  if (p === 3) return mid * 6 - (r === 7 ? 12 : 0)
  if (p === 4) return r === 1 ? 20 : f === 3 || f === 4 ? 6 : 0
  if (p === 5) return mid * 3
  return late ? mid * 14 : (r === 7 ? 20 : -30) + (f <= 2 || f >= 6 ? 18 : -8)
}
function score(s: State): number {
  let big = 0
  for (const p of s.b) big += Math.abs(p) > 1 && Math.abs(p) < 6 ? VALUE[Math.abs(p)] : 0
  const late = big < 2600
  let t = 0
  for (let i = 0; i < 64; i++) {
    const p = s.b[i]
    if (p) t += Math.sign(p) * (VALUE[Math.abs(p)] + placed(Math.abs(p), p > 0 ? i >> 3 : 7 - (i >> 3), i & 7, late))
  }
  return t * s.turn
}

const MATE = 100000
/** The computer's move. Easy sees one move ahead and slips up, medium two, hard thinks for about half a second. */
export function think(s: State, level: Level, seen: string[] = [], ms = 550): Move | null {
  const moves = legal(s)
  if (!moves.length) return null
  if (level === 'easy' && Math.random() < 0.3) return moves[Math.floor(Math.random() * moves.length)]
  const end = performance.now() + ms
  let nodes = 0
  let out = false
  const worth = (st: State, m: Move) => (st.b[m.to] ? 10 * VALUE[Math.abs(st.b[m.to])] - VALUE[Math.abs(st.b[m.from])] + 10000 : 0) + (m.promo === 5 ? 9000 : 0)
  const quiet = (st: State, a: number, b: number, d: number): number => {
    const stand = score(st)
    if (stand >= b || d === 0) return stand
    a = Math.max(a, stand)
    for (const m of pseudo(st, true).sort((x, y) => worth(st, y) - worth(st, x))) {
      const n = safe(st, m)
      if (!n) continue
      const v = -quiet(n, -b, -a, d - 1)
      if (v >= b) return v
      a = Math.max(a, v)
    }
    return a
  }
  const search = (st: State, depth: number, a: number, b: number, ply: number): number => {
    if (level === 'hard' && (++nodes & 255) === 0 && performance.now() > end) out = true
    if (out) return 0
    if (st.half >= 100) return 0
    const check = inCheck(st)
    if (depth <= 0 && !check) return quiet(st, a, b, level === 'easy' ? 0 : 5)
    let any = false
    for (const m of pseudo(st).sort((x, y) => worth(st, y) - worth(st, x))) {
      const n = safe(st, m)
      if (!n) continue
      any = true
      const v = -search(n, Math.max(0, depth - 1) - (check && depth <= 0 ? 1 : 0), -b, -a, ply + 1)
      if (v >= b) return v
      a = Math.max(a, v)
      if (ply > 12) break
    }
    return any ? a : check ? -MATE + ply : 0
  }
  let best = moves[0]
  let order = moves.map((m) => ({ m, v: worth(s, m) + Math.random() })).sort((x, y) => y.v - x.v)
  for (let depth = 1; depth <= (level === 'easy' ? 1 : level === 'medium' ? 2 : 12); depth++) {
    let a = -Infinity
    const round: typeof order = []
    for (const { m } of order) {
      const n = play(s, m)
      let v = -search(n, depth - 1, -Infinity, -a + 25, 1)
      if (out) break
      // Do not walk into a draw by repetition when winning
      if (seen.filter((k) => k === keyOf(n)).length >= 2) v = 0
      v += Math.random() * (level === 'easy' ? 60 : level === 'medium' ? 16 : 6)
      round.push({ m, v })
      a = Math.max(a, v)
    }
    if (round.length) {
      const top = round.reduce((x, y) => (y.v > x.v ? y : x))
      // A half-finished depth still counts if it has looked at the previous favourite first
      best = top.m
      order = [...round.sort((x, y) => y.v - x.v), ...order.filter((o) => !round.some((r) => r.m === o.m))]
      if (top.v > MATE - 100) break
    }
    if (out) break
  }
  return best
}
