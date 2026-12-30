// Shared by the banner (score.ts) and the share page (share.ts). A result is a score, a level won, or a number of tries.
const scored = { shooting: 'Shooting', arrow: 'Bow and arrow', basketball: 'Basketball', darts: 'Darts', scramble: 'Word scramble' }
const matches = { chess: 'Chess', checkers: 'Checkers', mancala: 'Mancala', nineball: '9-ball' }
export type Game = keyof typeof scored | keyof typeof matches | 'word'
/** `kicker`, `big` and `ask` are the three lines on the banner. */
export type Result = { game: Game; name: string; code: string; kicker: string; big: string; ask: string; title: string }

/** Reads ?game= and ?score= and rejects anything that is not a real game with a possible result. */
export function readResult(req: Request): Result | null {
  const q = new URL(req.url, 'https://geeakpan.co').searchParams
  const game = q.get('game') ?? ''
  const code = q.get('score') ?? ''
  if (Object.hasOwn(scored, game) && /^\d{1,3}$/.test(code)) {
    const name = scored[game as keyof typeof scored]
    const n = String(Number(code))
    return { game: game as Game, name, code: n, kicker: `I played ${name} and scored`, big: n, ask: 'Can you beat me?', title: `${n} on ${name}. Can you beat it?` }
  }
  if (Object.hasOwn(matches, game) && /^(easy|medium|hard)$/.test(code)) {
    const name = matches[game as keyof typeof matches]
    return { game: game as Game, name, code, kicker: 'I beat the computer at', big: name, ask: `On ${code}. Can you do it?`, title: `I beat the computer at ${name} (${code}). Can you?` }
  }
  if (game === 'word' && /^[1-6]$/.test(code)) {
    const tries = code === '1' ? 'try' : 'tries'
    return { game, name: 'Guess the word', code, kicker: 'I guessed the word in', big: code, ask: `${tries}. Can you beat me?`, title: `I guessed the word in ${code} ${tries}. Can you beat me?` }
  }
  return null
}
