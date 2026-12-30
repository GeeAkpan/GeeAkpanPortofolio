// The games on the Games page. The playing code is in src/games.
export type GameId = 'shooting' | 'arrow' | 'basketball' | 'darts'
export type GameInfo = { id: GameId; name: string; colour: string; text: string; how: string; keys: string; left: string }

export const games: GameInfo[] = [
  { id: 'shooting', name: 'Shooting', colour: 'product', left: 'Seconds', text: 'Hit as many targets as you can in 30 seconds. Leave the ducks alone.', how: 'Tap or click a target to shoot. You reload every 6 shots.', keys: 'Arrow keys to aim, space to shoot.' },
  { id: 'arrow', name: 'Bow and arrow', colour: 'growth', left: 'Arrows', text: 'Ten arrows, a target that will not stay still, and a bit of wind.', how: 'Hold to draw the bow, drag to aim, and let go. Shoot a little ahead of the target.', keys: 'Arrow keys to aim, space to draw, space again to shoot.' },
  { id: 'basketball', name: 'Basketball', colour: 'engineering', left: 'Balls', text: 'Ten shots at the hoop from ten spots. A clean swish is worth 3.', how: 'Swipe up towards the hoop and let go. A longer swipe throws further.', keys: 'Arrow keys to aim and set the power, space to throw.' },
  { id: 'darts', name: 'Darts', colour: 'devrel', left: 'Darts', text: 'Halve It, the pub game. Hit the target each round, or lose half your score.', how: 'You start with 40 points and only the glowing target counts. Hold to steady your hand, then let go to throw. Hold too long and it shakes.', keys: 'Arrow keys to aim, space to steady, space again to throw.' },
]
