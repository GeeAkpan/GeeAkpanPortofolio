// Talks to the functions in Supabase (supabase/functions), which hold the bookings and the leaderboard.
// This key is Supabase's public one: it only lets the page reach the functions.
const BASE = 'https://cupkzkndqxruvtescoem.supabase.co/functions/v1/'
const KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1cGt6a25kcXhydXZ0ZXNjb2VtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MzQ4OTUsImV4cCI6MjExMjUxMDg5NX0.johga3KbYzDqHFAmAaqGVUHiHzrre2Jfzs7fhaWPtDM'

export class ServerError extends Error {}

/** GET without a body, POST with one. Failures throw a ServerError with a short code such as 'taken' or 'name'. */
export async function ask<T>(path: string, body?: object): Promise<T> {
  const r = await fetch(BASE + path, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${KEY}`, apikey: KEY, ...(body && { 'Content-Type': 'application/json' }) },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  })
  const data = await r.json()
  if (!r.ok) throw new ServerError(data.error ?? 'server')
  return data
}
