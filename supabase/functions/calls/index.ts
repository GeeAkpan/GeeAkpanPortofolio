// Booking for geeakpan.co/book. GET lists open times; POST books or cancels one.
// Emails go out once RESEND_API_KEY is set as a function secret. The video room is call_settings.meet_link.
import { createClient } from 'jsr:@supabase/supabase-js@2'

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
const OWNER = 'godswillakp18@gmail.com'
const SITE = 'https://geeakpan.co'
const MINUTES = 30
const FROM = 'Godswill Akpan <calls@geeakpan.co>'

type Call = { id: string; start_at: string; name: string; email: string; note: string; services: string[]; time_zone: string; status: string }

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Cache-Control': 'no-store',
}
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers })
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, max) : '')
const html = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
const refOf = (id: string) => id.slice(0, 6).toUpperCase()

function zone(tz: string) {
  try {
    new Intl.DateTimeFormat('en', { timeZone: tz })
    return tz
  } catch {
    return 'Africa/Lagos'
  }
}
const when = (iso: string, tz: string) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: tz, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' }).format(new Date(iso))

/** Calendar invite, so the call lands in both calendars (or leaves them when it is cancelled). */
function invite(c: Call, cancelled: boolean, meet: string | null) {
  const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
  const esc = (s: string) => s.replace(/([\\;,])/g, '\\$1').replace(/\r?\n/g, '\\n')
  const start = new Date(c.start_at)
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//geeakpan.co//calls//EN', `METHOD:${cancelled ? 'CANCEL' : 'REQUEST'}`,
    'BEGIN:VEVENT', `UID:${c.id}@geeakpan.co`, `SEQUENCE:${cancelled ? 1 : 0}`, `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`, `DTEND:${stamp(new Date(start.getTime() + MINUTES * 60000))}`,
    `SUMMARY:${esc(`Call: ${c.name} and Godswill Akpan`)}`, `DESCRIPTION:${esc(c.services.join(', ') || 'Open topic')}`,
    ...(meet ? [`LOCATION:${esc(meet)}`] : []),
    `ORGANIZER;CN=Godswill Akpan:mailto:${OWNER}`,
    `ATTENDEE;CN=Godswill Akpan;PARTSTAT=ACCEPTED:mailto:${OWNER}`,
    `ATTENDEE;PARTSTAT=ACCEPTED:mailto:${c.email}`,
    `STATUS:${cancelled ? 'CANCELLED' : 'CONFIRMED'}`, 'END:VEVENT', 'END:VCALENDAR',
  ]
  return lines.join('\r\n')
}

async function send(c: Call, cancelled = false): Promise<boolean> {
  const key = Deno.env.get('RESEND_API_KEY')
  if (!key) return false
  const { data: settings } = await db.from('call_settings').select('meet_link').maybeSingle<{ meet_link: string | null }>()
  const meet = settings?.meet_link ?? null
  const list = c.services.length ? c.services.join(', ') : 'Open topic'
  const ics = btoa(String.fromCharCode(...new TextEncoder().encode(invite(c, cancelled, meet))))
  const attachments = [{ filename: 'call.ics', content: ics, content_type: `text/calendar; method=${cancelled ? 'CANCEL' : 'REQUEST'}` }]
  const page = (lines: string[]) => `<div style="font:16px/1.6 system-ui,sans-serif;color:#141414;max-width:520px">${lines.map((l) => `<p>${l}</p>`).join('')}</div>`
  const link = `${SITE}/book/?cancel=${c.id}`
  const guest = cancelled
    ? [`Hi ${html(c.name)},`, `Your call on ${when(c.start_at, c.time_zone)} is cancelled.`, `You can book another time at <a href="${SITE}/book/">geeakpan.co/book</a>.`]
    : [
        `Hi ${html(c.name)},`,
        `Your call with me is booked for <b>${when(c.start_at, c.time_zone)}</b>. It is ${MINUTES} minutes long.`,
        `We'll talk about: ${html(list)}.`,
        meet ? `Join here: <a href="${html(meet)}">${html(meet)}</a>` : "I'll reply with the meeting link before the call.",
        `Can't make it? <a href="${link}">Cancel this call</a>.`,
        'Godswill Akpan',
      ]
  const mine = [
    `<b>${html(c.name)}</b> (${html(c.email)}) ${cancelled ? 'cancelled their call' : 'booked a call'}.`,
    when(c.start_at, 'Africa/Lagos'),
    `Services: ${html(list)}`,
    ...(c.note ? [`Note: ${html(c.note)}`] : []),
    ...(cancelled ? [] : [...(meet ? [`Join: <a href="${html(meet)}">${html(meet)}</a>`] : []), `<a href="${link}">Cancel this call</a>`]),
  ]
  const mail = (to: string, reply_to: string, subject: string, body: string[]) =>
    fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to, reply_to, subject, html: page(body), attachments }),
    }).then(async (r) => {
      if (!r.ok) console.error('email failed', r.status, await r.text())
      return r.ok
    }).catch((e) => (console.error('email failed', e), false))
  const [guestOk] = await Promise.all([
    mail(c.email, OWNER, cancelled ? 'Your call is cancelled' : `Your call with Godswill Akpan, ${refOf(c.id)}`, guest),
    mail(OWNER, c.email, `${cancelled ? 'Cancelled' : 'New call'}: ${c.name}`, mine),
  ])
  return guestOk
}

async function hash(ip: string) {
  const salted = new TextEncoder().encode(ip + Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'))
  return [...new Uint8Array(await crypto.subtle.digest('SHA-256', salted))].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32)
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers })
  try {
    if (req.method === 'GET') {
      const { data, error } = await db.rpc('call_slots')
      if (error) throw error
      return reply({ slots: data })
    }
    if (req.method !== 'POST') return reply({ error: 'method' }, 405)

    const b = await req.json().catch(() => null)
    if (b?.action === 'cancel' || b?.action === 'look') {
      if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(b.id ?? '')) return reply({ error: 'missing' }, 404)
      const { data: found, error } = await db.from('calls').select('*').eq('id', b.id).maybeSingle<Call>()
      if (error) throw error
      if (!found) return reply({ error: 'missing' }, 404)
      if (b.action === 'look') return reply({ start: found.start_at, status: found.status, past: new Date(found.start_at) < new Date() })
      const { data: done, error: e2 } = await db.from('calls').update({ status: 'cancelled' }).eq('id', b.id).eq('status', 'booked').gt('start_at', new Date().toISOString()).select().maybeSingle<Call>()
      if (e2) throw e2
      if (done) await send(done, true)
      return reply({ start: found.start_at, status: done ? 'cancelled' : found.status })
    }

    const name = text(b?.name, 80).replace(/\n/g, ' ')
    const email = text(b?.email, 254)
    const start = new Date(b?.start ?? '')
    if (!name || !/^[^@\s<>"]+@[^@\s<>"]+\.[^@\s<>"]+$/.test(email) || Number.isNaN(start.getTime())) return reply({ error: 'details' }, 400)
    const services = Array.isArray(b.services) ? b.services.slice(0, 12).map((s: unknown) => text(s, 60)).filter(Boolean) : []
    const { data, error } = await db.rpc('book_call', {
      p_start: start.toISOString(), p_name: name, p_email: email, p_note: text(b.note, 1000), p_services: services,
      p_time_zone: zone(text(b.timeZone, 60)), p_ip_hash: await hash(req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? ''),
    }).single<Call>()
    if (error) {
      if (error.message === 'taken') return reply({ error: 'taken' }, 409)
      if (error.message === 'limit') return reply({ error: 'limit' }, 429)
      throw error
    }
    return reply({ ref: refOf(data.id), start: data.start_at, emailed: await send(data) }, 201)
  } catch (e) {
    console.error(e)
    return reply({ error: 'server' }, 500)
  }
})
