// GET /api/github: Godswill's public GitHub contribution calendar as JSON.
// No token needed. Vercel's CDN keeps each answer for 5 minutes, then refreshes it in the background.
const USER = 'GeeAkpan'

export function parse(html: string) {
  const tips: Record<string, number> = {}
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contribution/g))
    tips[m[1]] = m[2] === 'No' ? 0 : Number(m[2].replace(/,/g, ''))
  const days: [string, number, number][] = []
  for (const m of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const a = (n: string) => m[0].match(new RegExp('\\b' + n + '="([^"]*)"'))?.[1] ?? ''
    days.push([a('data-date'), tips[a('id')] ?? 0, Number(a('data-level'))])
  }
  days.sort((a, b) => (a[0] < b[0] ? -1 : 1))
  const t = html.match(/([\d,]+)\s+contributions?\s+in the last year/)
  return { total: t ? Number(t[1].replace(/,/g, '')) : days.reduce((s, d) => s + d[1], 0), days }
}

export async function GET() {
  try {
    const r = await fetch(`https://github.com/users/${USER}/contributions`, { headers: { 'X-Requested-With': 'XMLHttpRequest' } })
    if (!r.ok) throw new Error(`GitHub answered ${r.status}`)
    const data = parse(await r.text())
    if (data.days.length < 300) throw new Error('GitHub changed its page')
    return Response.json({ ...data, at: new Date().toISOString() }, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=86400' } })
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 502, headers: { 'Cache-Control': 'no-store' } })
  }
}
