// Bookings, through the "calls" function in Supabase.
import { ask } from './server'

export type Booking = { ref: string; start: string; emailed: boolean }
export type Found = { start: string; status: 'booked' | 'cancelled'; past?: boolean }

export const getSlots = async () => (await ask<{ slots: string[] }>('calls')).slots.map((s) => new Date(s))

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

export const bookCall = (o: { start: string; name: string; email: string; note: string; services: string[]; timeZone: string }) => ask<Booking>('calls', { action: 'book', ...o })
export const findCall = (id: string) => ask<Found>('calls', { action: 'look', id })
export const cancelCall = (id: string) => ask<Found>('calls', { action: 'cancel', id })
