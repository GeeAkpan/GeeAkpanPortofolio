// The page behind a shared score, geeakpan.co/s/darts/120. X, WhatsApp and others read the banner from its tags;
// people are sent straight to the game with that score to beat.
import { names, readScore } from './_score.js'

export function GET(req: Request) {
  const s = readScore(req)
  if (!s) return new Response(null, { status: 302, headers: { Location: '/games/' } })
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host') ?? 'geeakpan.co'
  const site = `https://${/^[a-z0-9.-]+$/i.test(host) ? host : 'geeakpan.co'}`
  const title = `${s.score} on ${names[s.game]}. Can you beat it?`
  const text = 'Play four quick games on the website of Godswill Akpan: shooting, bow and arrow, basketball and darts.'
  const image = `${site}/api/score/?game=${s.game}&amp;score=${s.score}`
  const go = `/games/?play=${s.game}&amp;beat=${s.score}`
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
<meta property="og:url" content="${site}/s/${s.game}/${s.score}/">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A score of ${s.score} on ${names[s.game]} at geeakpan.co/games">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:creator" content="@GeeAkpan">
<meta http-equiv="refresh" content="0;url=${go}">
</head>
<body><p><a href="${go}">Play ${names[s.game]}</a></p></body>
</html>`
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=86400' } })
}
