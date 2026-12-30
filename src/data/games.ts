// The games on the Games page. The playing code is in src/games and src/components/play.
export type GameId = 'shooting' | 'arrow' | 'basketball' | 'darts' | 'chess' | 'checkers' | 'mancala' | 'nineball' | 'word' | 'scramble'
/** "score" games have a leaderboard, "match" games are against the computer, "word" is won or lost on your own. */
export type GameInfo = { id: GameId; name: string; kind: 'score' | 'match' | 'word'; colour: string; text: string; how: string; keys: string; left: string }

export const games: GameInfo[] = [
  { id: 'shooting', kind: 'score', name: 'Shooting', colour: 'product', left: 'Seconds', text: 'Hit as many targets as you can in 30 seconds. Leave the ducks alone.', how: 'Tap or click a target to shoot. You reload every 6 shots.', keys: 'Arrow keys to aim, space to shoot.' },
  { id: 'arrow', kind: 'score', name: 'Bow and arrow', colour: 'growth', left: 'Arrows', text: 'Ten arrows, a target that will not stay still, and a bit of wind.', how: 'Hold to draw the bow, drag to aim, and let go. Shoot a little ahead of the target.', keys: 'Arrow keys to aim, space to draw, space again to shoot.' },
  { id: 'basketball', kind: 'score', name: 'Basketball', colour: 'engineering', left: 'Balls', text: 'Ten shots at the hoop from ten spots. A clean swish is worth 3.', how: 'Swipe up towards the hoop and let go. A longer swipe throws further.', keys: 'Arrow keys to aim and set the power, space to throw.' },
  { id: 'darts', kind: 'score', name: 'Darts', colour: 'devrel', left: 'Darts', text: 'Halve It, the pub game. Hit the target each round, or lose half your score.', how: 'You start with 40 points and only the glowing target counts. Hold to steady your hand, then let go to throw. Hold too long and it shakes.', keys: 'Arrow keys to aim, space to steady, space again to throw.' },
  { id: 'chess', kind: 'match', name: 'Chess', colour: 'community', left: '', text: 'Play white against the computer. Easy, medium or hard.', how: 'Tap a piece to see where it can go, then tap a square. You can drag pieces too.', keys: 'Arrow keys to move around the board, enter to choose.' },
  { id: 'checkers', kind: 'match', name: 'Checkers', colour: 'product', left: '', text: 'Jump the computer’s pieces and get yours crowned.', how: 'Pieces move diagonally. If you can jump, you must. Reach the far side to get a king, which also moves backwards.', keys: 'Arrow keys to move around the board, enter to choose.' },
  { id: 'mancala', kind: 'match', name: 'Mancala', colour: 'engineering', left: '', text: 'Sow seeds around the board and fill your store first.', how: 'Tap one of your pits, the bottom row, to drop its seeds one by one to the right. End in your store and you go again. End in your own empty pit and you take the seeds across from it.', keys: 'Tab to a pit, enter to play it.' },
  { id: 'nineball', kind: 'match', name: '9-ball', colour: 'growth', left: '', text: 'Pool against the computer. Pocket the 9 and you win.', how: 'Drag on the table to aim. Pull the power bar down and let go to shoot. Always hit the lowest ball first, or the computer gets to place the white ball.', keys: 'Left and right to aim, up and down for power, space to shoot.' },
  { id: 'word', kind: 'word', name: 'Guess the word', colour: 'devrel', left: '', text: 'Five letters, six tries, and a new word every time.', how: 'Type a five-letter word. Green letters are in the right place. Yellow letters are in the word, in another place.', keys: 'You can use your own keyboard.' },
  { id: 'scramble', kind: 'score', name: 'Word scramble', colour: 'community', left: 'Seconds', text: 'Unscramble as many words as you can in a minute.', how: 'Tap the letters in the right order. Every letter in a word you solve is worth a point.', keys: 'You can type the letters. Space skips a word.' },
]

/** The words that go with a shared result. `code` is a score, a level, or the number of tries. */
export function shareText(game: GameInfo, code: string): string {
  const site = 'on @GeeAkpan’s website'
  if (game.kind === 'match') return `I beat the computer at ${game.name} (${code}) ${site}. Can you?`
  if (game.kind === 'word') return `I guessed the word in ${code} ${code === '1' ? 'try' : 'tries'} ${site}. Can you beat me?`
  return `I scored ${code} on ${game.name} ${site}. Can you beat me?`
}
