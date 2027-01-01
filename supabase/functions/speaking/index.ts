// Speaking requests from geeakpan.co/speaking. POST saves one, emails it to Godswill and sends the organiser a copy.
import { createClient } from 'jsr:@supabase/supabase-js@2'
import { plain, render, type Mail } from '../calls/email.ts'

const SECRET = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const db = createClient(Deno.env.get('SUPABASE_URL')!, SECRET)
const OWNER = 'godswillakp18@gmail.com'
const FROM = 'Godswill Akpan <calls@geeakpan.co>'
const FORMATS: Record<string, string> = { keynote: 'Keynote', host: 'Host', workshop: 'Workshop', panel: 'Panel', podcast: 'Podcast or radio', online: 'Online session' }
const TOPICS = ['Product management', 'Growth marketing', 'Community building', 'Careers in tech', 'Developer relations', 'Web3 and blockchain', 'Faith events', 'Something else']
const SIZES = ['Under 50', '50 to 200', '200 to 1,000', 'Over 1,000']
const A_DAY = 3

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store',
}
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers })
const text = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[^\P{Cc}\n]/gu, ' ').trim().slice(0, max) : '')
const line = (v: unknown, max: number) => text(v, max).replace(/\s+/g, ' ')
const list = (v: unknown) => (Array.isArray(v) ? [...new Set(v.filter((x) => typeof x === 'string'))] as string[] : [])

async function hash(ip: string) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + SECRET))
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32)
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers })
  if (req.method !== 'POST') return reply({ error: 'method' }, 405)
  try {
    const b = await req.json().catch(() => null)
    const date = line(b?.date, 10)
    const r = {
      formats: list(b?.formats).filter((f) => Object.hasOwn(FORMATS, f)),
      topics: list(b?.topics).filter((t) => TOPICS.includes(t)),
      event: line(b?.event, 80), event_date: date || null, place: line(b?.place, 80),
      size: SIZES.includes(b?.size) ? b.size as string : '', budget: line(b?.budget, 60), about: text(b?.about, 1500),
      name: line(b?.name, 80), email: line(b?.email, 254), org: line(b?.org, 80),
      ip_hash: await hash(req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? ''),
    }
    if (!r.formats.length || !r.event || !r.place || !r.name || !/^[^@\s<>"]+@[^@\s<>"]+\.[^@\s<>"]+$/.test(r.email)) return reply({ error: 'details' }, 400)
    if (date) {
      const d = new Date(`${date}T23:59:59Z`)
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== date) return reply({ error: 'details' }, 400)
      if (d.getTime() < Date.now() - 86400_000) return reply({ error: 'date' }, 400)
    }

    const since = new Date(Date.now() - 86400_000).toISOString()
    const recent = () => db.from('speaking_requests').select('id', { count: 'exact', head: true }).gt('created_at', since)
    const [ip, mail] = await Promise.all([recent().eq('ip_hash', r.ip_hash), recent().eq('email', r.email)])
    if (ip.error ?? mail.error) throw ip.error ?? mail.error
    if ((ip.count ?? 0) >= A_DAY || (mail.count ?? 0) >= A_DAY) return reply({ error: 'limit' }, 429)

    const { data, error } = await db.from('speaking_requests').insert(r).select('id').single<{ id: string }>()
    if (error) throw error
    const ref = data.id.slice(0, 6).toUpperCase()

    const key = Deno.env.get('RESEND_API_KEY')
    if (!key) return reply({ ref, emailed: false }, 201)
    const first = r.name.split(' ')[0]
    const rows: [string, string][] = [
      ['Reference', ref],
      ...(r.topics.length ? [['Topics', r.topics.join(', ')] as [string, string]] : []),
      ...(r.size ? [['People', r.size] as [string, string]] : []),
      ...(r.budget ? [['Budget', r.budget] as [string, string]] : []),
    ]
    const base = {
      day: r.event,
      time: `${date ? new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`)) : 'Date not fixed yet'}, ${r.place}`,
      services: r.formats.map((f) => FORMATS[f]),
      note: r.about || undefined,
    }
    const guest: Mail = { ...base, heading: 'Request sent', intro: `Hi ${first}, thanks for asking me to speak. I have your request and I'll reply to this address.`, rows, button: { label: 'See past events', href: 'https://geeakpan.co/memories/' }, signoff: 'Reply to this email if anything changes.' }
    const mine: Mail = { ...base, heading: 'Speaking request', intro: `${r.name}${r.org ? ` from ${r.org}` : ''} wants you at an event.`, rows: [['Name', r.name], ['Email', r.email], ...(r.org ? [['Organisation', r.org] as [string, string]] : []), ...rows], signoff: `Reply to this email to write to ${r.name}.` }
    const send = (to: string, reply_to: string, subject: string, m: Mail) =>
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: FROM, to, reply_to, subject, html: render(m), text: plain(m) }),
      }).then(async (x) => {
        if (!x.ok) console.error('email failed', x.status, await x.text())
        return x.ok
      }).catch((e) => (console.error('email failed', e), false))
    const [emailed] = await Promise.all([
      send(r.email, OWNER, `Your speaking request, ${ref}`, guest),
      send(OWNER, r.email, `Speaking request: ${r.event}`, mine),
    ])
    return reply({ ref, emailed }, 201)
  } catch (e) {
    console.error(e)
    return reply({ error: 'server' }, 500)
  }
})
