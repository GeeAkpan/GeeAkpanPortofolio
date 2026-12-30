// Drawings for the four games, as SVG markup on a 120 x 120 canvas. Used by the Games page and the score banner (api/score.ts).
const ring = (r: number, fill: string) => `<circle cx="60" cy="60" r="${r}" fill="${fill}"/>`

export const gameArt = {
  shooting: `${ring(48, '#141414')}${ring(42, '#fffdf8')}${ring(29, '#f0563f')}${ring(15, '#fffdf8')}<g stroke="#141414" stroke-width="5" stroke-linecap="round" fill="none"><circle cx="78" cy="46" r="17"/><path d="M78 20v14M78 58v14M52 46h14M90 46h14"/></g>`,
  arrow: `<path d="M34 84 18 116M86 84l16 32" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/>${ring(50, '#141414')}${ring(46, '#fffdf8')}${ring(37, '#6f9fe0')}${ring(26, '#f0563f')}${ring(14, '#ffe070')}<path d="M62 58 94 26" stroke="#141414" stroke-width="6" stroke-linecap="round"/><path d="M88 32 90 14l10-8-1 15 15-1-8 10z" fill="#141414"/>`,
  basketball: `<g stroke="#141414" stroke-width="5" fill="none"><circle cx="60" cy="60" r="46" fill="#f0803c"/><path d="M14 60h92M60 14v92M27 28c22 18 22 46 0 64M93 28c-22 18-22 46 0 64"/></g>`,
  darts: `${ring(50, '#141414')}${ring(42, '#fffdf8')}${ring(34, '#5fae3b')}${ring(28, '#fffdf8')}${ring(12, '#5fae3b')}${ring(6, '#f0563f')}<path d="M61 59l28-28" stroke="#141414" stroke-width="6" stroke-linecap="round"/><path d="M86 34l4-18 8 6 6 8-18 4z" fill="#f0563f"/>`,
}
