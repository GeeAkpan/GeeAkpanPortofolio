import type { GameId } from '../data/games'
import { arrow } from './arrow'
import { basketball } from './basketball'
import { darts } from './darts'
import type { Make } from './engine'
import { shooting } from './shooting'

export { mountGame } from './engine'
export const play: Record<GameId, Make> = { shooting, arrow, basketball, darts }
