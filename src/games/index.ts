import { arrow } from './arrow'
import { basketball } from './basketball'
import { darts } from './darts'
import type { Make } from './engine'
import { shooting } from './shooting'

export { mountGame } from './engine'
/** The games that are played on a canvas for a score. */
export const play = { shooting, arrow, basketball, darts } satisfies Record<string, Make>
