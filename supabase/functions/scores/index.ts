// Leaderboard for geeakpan.co/games. GET ?game=darts gives the top 10; POST starts a round or saves a score.
// Scores come from the player's browser, so they can never be fully trusted. A signed start time, a limit per game,
// one save per round and a limit per visitor keep out the easy cheats.
import { createClient } from 'jsr:@supabase/supabase-js@2'
import { cleanName } from './names.ts'

const SECRET = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const db = createClient(Deno.env.get('SUPABASE_URL')!, SECRET)

// The most a round can score, and the least time it can take in seconds.
const RULES: Record<string, { max: number; time: number }> = {
  shooting: { max: 700, time: 28 },
  arrow: { max: 100, time: 9 },
  basketball: { max: 30, time: 12 },
  darts: { max: 999, time: 15 },
  scramble: { max: 300, time: 55 },
}
const HOURS = 3

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Cache-Control': 'no-store',
}
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers })
const enc = new TextEncoder()
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((n) => n.toString(16).padStart(2, '0')).join('')
const key = crypto.subtle.importKey('raw', enc.encode(SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
const sign = async (s: string) => hex(await crypto.subtle.sign('HMAC', await key, enc.encode(s))).slice(0, 40)

const top = async (game: string) => {
  const { data, error } = await db.rpc('game_top', { p_game: game })
  if (error) throw error
  return data as { place: number; name: string; score: number }[]
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers })
  try {
    if (req.method === 'GET') {
      const game = new URL(req.url).searchParams.get('game') ?? ''
      if (!Object.hasOwn(RULES, game)) return reply({ error: 'game' }, 400)
      return reply({ top: (await top(game)).slice(0, 10) })
    }
    if (req.method !== 'POST') return reply({ error: 'method' }, 405)
    const b = await req.json().catch(() => null)
    const game = typeof b?.game === 'string' ? b.game : ''
    if (!Object.hasOwn(RULES, game)) return reply({ error: 'game' }, 400)
    if (b.action === 'start') {
      const round = `${game}.${Date.now()}.${crypto.randomUUID().slice(0, 8)}`
      return reply({ round: `${round}.${await sign(round)}` })
    }

    const parts = typeof b.round === 'string' ? b.round.split('.') : []
    const plain = parts.slice(0, 3).join('.')
    const age = (Date.now() - Number(parts[1])) / 1000
    if (parts.length !== 4 || parts[0] !== game || (await sign(plain)) !== parts[3] || !(age >= RULES[game].time && age < HOURS * 3600)) return reply({ error: 'round' }, 400)
    if (!Number.isInteger(b.score) || b.score < 1 || b.score > RULES[game].max) return reply({ error: 'score' }, 400)
    const name = cleanName(b.name)
    if (!name) return reply({ error: 'name' }, 400)

    const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? ''
    const ip_hash = (await sign(`ip.${ip}`)).slice(0, 32)
    const { count, error: e1 } = await db.from('game_scores').select('id', { count: 'exact', head: true }).eq('ip_hash', ip_hash).gt('created_at', new Date(Date.now() - 3600_000).toISOString())
    if (e1) throw e1
    if ((count ?? 0) >= 30) return reply({ error: 'limit' }, 429)
    const { error } = await db.from('game_scores').insert({ game, name, score: b.score, round: plain, ip_hash })
    if (error) {
      if (error.code === '23505') return reply({ error: 'round' }, 409)
      throw error
    }
    const all = await top(game)
    return reply({ top: all.slice(0, 10), place: all.find((r) => r.name.toLowerCase() === name.toLowerCase())?.place ?? null }, 201)
  } catch (e) {
    console.error(e)
    return reply({ error: 'server' }, 500)
  }
})
