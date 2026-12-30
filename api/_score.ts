// Shared by the score banner (score.ts) and the share page (share.ts).
export const names = { shooting: 'Shooting', arrow: 'Bow and arrow', basketball: 'Basketball', darts: 'Darts' }
export type Game = keyof typeof names

/** Reads ?game= and ?score= and rejects anything that is not one of the four games with a score from 0 to 999. */
export function readScore(req: Request): { game: Game; score: number } | null {
  const q = new URL(req.url, 'https://geeakpan.co').searchParams
  const game = q.get('game') ?? ''
  const score = q.get('score') ?? ''
  if (!Object.hasOwn(names, game) || !/^\d{1,3}$/.test(score)) return null
  return { game: game as Game, score: Number(score) }
}
