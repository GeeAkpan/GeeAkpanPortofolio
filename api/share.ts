// The page behind a shared score, geeakpan.co/s/darts/120. X, WhatsApp and others read the banner from its tags;
// people are sent straight to the game with that score to beat.
import { readResult } from './_score.js'

export function GET(req: Request) {
  const s = readResult(req)
  if (!s) return new Response(null, { status: 302, headers: { Location: '/games/' } })
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host') ?? 'geeakpan.co'
  const site = `https://${/^[a-z0-9.-]+$/i.test(host) ? host : 'geeakpan.co'}`
  const title = s.title
  const text = 'Play ten free games on the website of Godswill Akpan, from chess and 9-ball to darts and word games.'
  const image = `${site}/api/score/?game=${s.game}&amp;score=${s.code}`
  const go = `/games/?play=${s.game}${/^\d/.test(s.code) && s.game !== 'word' ? `&amp;beat=${s.code}` : ''}`
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${text}">
<meta name="robots" content="noindex">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Godswill Akpan">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${text}">
<meta property="og:url" content="${site}/s/${s.game}/${s.code}/">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${s.kicker} ${s.big}. Play at geeakpan.co/games">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:creator" content="@GeeAkpan">
<meta http-equiv="refresh" content="0;url=${go}">
</head>
<body><p><a href="${go}">Play ${s.name}</a></p></body>
</html>`
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=86400' } })
}
