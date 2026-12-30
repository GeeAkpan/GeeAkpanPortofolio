// The leaderboard, through the "scores" function in Supabase.
import type { GameId } from './games'
import { ask } from './server'

export type Row = { place: number; name: string; score: number }

export const topScores = async (game: GameId) => (await ask<{ top: Row[] }>(`scores?game=${game}`)).top
/** A signed note of when the round began. The leaderboard asks for it with the score. */
export const startRound = async (game: GameId) => (await ask<{ round: string }>('scores', { action: 'start', game })).round
export const saveScore = (o: { game: GameId; round: string; name: string; score: number }) => ask<{ top: Row[]; place: number | null }>('scores', { action: 'save', ...o })
