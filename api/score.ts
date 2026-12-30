// The banner people share after a game: /api/score/?game=darts&score=120 or ?game=chess&score=hard returns a 1200 x 630 picture.
import { readFile } from 'node:fs/promises'
import { ImageResponse } from '@vercel/og'
import { gameArt } from '../src/data/gameArt.js'
import { readResult } from './_score.js'

const LOGO = '<path fill="#fffdf8" fill-rule="evenodd" d="M0.08 159.92C0.04 159.87 -0.00 123.87 -0.00 79.92L0.00 -0.00L36.45 0.03L72.90 0.06L72.94 14.60L72.97 29.14L51.05 29.14L29.14 29.14L29.14 79.94L29.14 130.74L36.42 130.74L43.70 130.74L43.74 87.13L43.77 43.52L58.34 43.52L72.90 43.52L72.90 101.73L72.90 159.94L36.54 159.97C16.53 159.99 0.13 159.96 0.08 159.92ZM87.03 123.64L87.03 87.28L108.89 87.28L130.74 87.28L130.74 80.00L130.74 72.72L108.89 72.72L87.03 72.72L87.03 58.08L87.03 43.45L123.49 43.48L159.94 43.52L159.94 101.73L159.94 159.94L123.49 159.97L87.03 160.00L87.03 123.64ZM130.74 123.58L130.74 116.42L123.45 116.42L116.17 116.42L116.17 123.58L116.17 130.74L123.45 130.74L130.74 130.74L130.74 123.58Z"/><path fill="#fffdf8" fill-rule="evenodd" d="M87.09 28.98C87.06 28.89 87.05 22.35 87.06 14.44L87.10 0.06L123.49 0.03L159.87 -0.00L159.87 14.57L159.87 29.14L123.51 29.14C94.54 29.14 87.14 29.10 87.09 28.98Z"/>'
const colours = { shooting: '#ffc296', arrow: '#c4eda0', basketball: '#ffe070', darts: '#b4d4ff', chess: '#f4b9e2', checkers: '#ffc296', mancala: '#ffe070', nineball: '#c4eda0', word: '#b4d4ff', scramble: '#f4b9e2' }
const svg = (markup: string, box: string) => `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${markup}</svg>`).toString('base64')}`

type Node = { type: string; props: Record<string, unknown> }
const el = (type: string, style: Record<string, unknown>, children?: unknown, props = {}): Node => ({ type, props: { style: type === 'div' ? { display: 'flex', ...style } : style, children, ...props } })

const font = (w: number) => readFile(new URL(`./_assets/schibsted-${w}.ttf`, import.meta.url))

export async function GET(req: Request) {
  const s = readResult(req)
  if (!s) return new Response('Unknown result', { status: 400 })
  const [regular, heavy] = await Promise.all([font(500), font(850)])
  const digits = s.big.length
  const word = digits > 3
  const art = el('div', { position: 'absolute', right: word ? -110 : -70, top: word ? 20 : -30 }, el('img', {}, undefined, { src: svg(gameArt[s.game], '0 0 120 120'), width: word ? 480 : 580, height: word ? 480 : 580 }))
  const page = el('div', { width: 1200, height: 630, position: 'relative', flexDirection: 'column', background: colours[s.game], color: '#141414', fontFamily: 'Schibsted' }, [
    art,
    el('div', { position: 'absolute', left: 64, top: 50, fontSize: 40, fontWeight: 500, letterSpacing: -1 }, s.kicker),
    word
      ? el('div', { position: 'absolute', left: 58, top: 170, fontSize: digits > 7 ? 156 : 176, fontWeight: 800, letterSpacing: -9, lineHeight: 1 }, s.big)
      : el('div', { position: 'absolute', left: digits > 1 ? 46 : 54, top: 88, fontSize: digits > 2 ? 330 : 370, fontWeight: 800, letterSpacing: -20, lineHeight: 1 }, s.big),
    el('div', { position: 'absolute', left: 64, top: 432, fontSize: 52, fontWeight: 800, letterSpacing: -2 }, s.ask),
    el('div', { position: 'absolute', left: 0, bottom: 0, width: 1200, height: 118, boxSizing: 'border-box', padding: '0 64px', alignItems: 'center', justifyContent: 'space-between', background: '#141414', color: '#fffdf8' }, [
      el('div', { alignItems: 'center' }, [
        el('img', {}, undefined, { src: svg(LOGO, '0 0 160 160'), width: 58, height: 58 }),
        el('div', { marginLeft: 20, fontSize: 36, fontWeight: 800, letterSpacing: -1.2 }, 'Godswill Akpan'),
      ]),
      el('div', { padding: '12px 28px 14px', borderRadius: 99, background: colours[s.game], color: '#141414', fontSize: 34, fontWeight: 800, letterSpacing: -1 }, 'geeakpan.co/games'),
    ]),
  ])
  return new ImageResponse(page as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Schibsted', data: regular, weight: 500 },
      { name: 'Schibsted', data: heavy, weight: 800 },
    ],
    // The same result always gives the same picture, so it is kept for a month.
    headers: { 'cache-control': 'public, max-age=86400, s-maxage=2592000' },
  })
}
