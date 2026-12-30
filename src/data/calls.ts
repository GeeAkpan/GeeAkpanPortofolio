// Talks to the "calls" function in Supabase (supabase/functions/calls), which holds the bookings.
// This key is Supabase's public one: it only lets the page reach the function.
const URL_ = 'https://cupkzkndqxruvtescoem.supabase.co/functions/v1/calls'
const KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1cGt6a25kcXhydXZ0ZXNjb2VtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MzQ4OTUsImV4cCI6MjExMjUxMDg5NX0.johga3KbYzDqHFAmAaqGVUHiHzrre2Jfzs7fhaWPtDM'

export type Booking = { ref: string; start: string; emailed: boolean }
export type Found = { start: string; status: 'booked' | 'cancelled'; past?: boolean }
export class CallError extends Error {}

async function ask<T>(body?: object): Promise<T> {
  const r = await fetch(URL_, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${KEY}`, apikey: KEY, ...(body && { 'Content-Type': 'application/json' }) },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(20000),
  })
  const data = await r.json()
  if (!r.ok) throw new CallError(data.error ?? 'server')
  return data
}

export const getSlots = async () => (await ask<{ slots: string[] }>()).slots.map((s) => new Date(s))

// The first request can take a few seconds, so the page asks for times while people are still picking services.
let early: { at: number; slots: Promise<Date[]> } | null = null
export function warmSlots() {
  early = { at: Date.now(), slots: getSlots() }
  early.slots.catch(() => {})
}
/** The early answer if it is under two minutes old, otherwise a new one. Each early answer is used once. */
export function takeSlots() {
  const e = early
  early = null
  return e && Date.now() - e.at < 120_000 ? e.slots : getSlots()
}

export const bookCall = (o: { start: string; name: string; email: string; note: string; services: string[]; timeZone: string }) => ask<Booking>({ action: 'book', ...o })
export const findCall = (id: string) => ask<Found>({ action: 'look', id })
export const cancelCall = (id: string) => ask<Found>({ action: 'cancel', id })
