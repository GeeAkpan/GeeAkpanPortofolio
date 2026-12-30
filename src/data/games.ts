// The games on the Games page. The playing code is in src/games.
export type GameId = 'shooting' | 'arrow' | 'basketball' | 'darts'
export type GameInfo = { id: GameId; name: string; colour: string; text: string; how: string; keys: string; left: string }

export const games: GameInfo[] = [
  { id: 'shooting', name: 'Shooting', colour: 'product', left: 'Seconds', text: 'Hit as many targets as you can in 30 seconds. Leave the ducks alone.', how: 'Tap or click a target to shoot. You reload every 6 shots.', keys: 'Arrow keys to aim, space to shoot.' },
  { id: 'arrow', name: 'Bow and arrow', colour: 'growth', left: 'Arrows', text: 'Ten arrows and one target that keeps moving faster.', how: 'Pull back anywhere, aim, and let go.', keys: 'Up and down to aim, left and right for power, space to shoot.' },
  { id: 'basketball', name: 'Basketball', colour: 'engineering', left: 'Balls', text: 'Ten shots from ten different spots. A clean swish is worth 3.', how: 'Pull back anywhere, aim, and let go.', keys: 'Up and down to aim, left and right for power, space to shoot.' },
  { id: 'darts', name: 'Darts', colour: 'devrel', left: 'Darts', text: 'Nine darts, real board scoring, and a hand that is not quite still.', how: 'With a mouse, click to throw. On a phone, hold, drag to aim, and let go.', keys: 'Arrow keys to aim, space to throw.' },
]
