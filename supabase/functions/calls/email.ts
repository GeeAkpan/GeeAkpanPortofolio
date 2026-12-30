// How the booking emails look. Tables and inline styles, because mail apps ignore most other CSS.
export type Mail = {
  heading: string
  intro: string
  day: string
  time: string
  rows: [string, string][]
  services: string[]
  note?: string
  button?: { label: string; href: string }
  small?: { text: string; label: string; href: string }
  signoff?: string
  cancelled?: boolean
}

const SITE = 'https://geeakpan.co'
const SANS = "'Schibsted Grotesk','Helvetica Neue',Helvetica,Arial,sans-serif"
const MONO = "'JetBrains Mono',Menlo,Consolas,'Courier New',monospace"
export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

const line = `<tr><td colspan="2" style="padding:14px 0"><div style="border-top:1px dashed #b9b4a6;font-size:0;line-height:0">&nbsp;</div></td></tr>`
const row = (a: string, b: string) =>
  `<tr><td style="padding:3px 0;font:400 14px/22px ${MONO};color:#2a2926;vertical-align:top">${esc(a)}</td><td align="right" style="padding:3px 0 3px 12px;font:400 14px/22px ${MONO};color:#2a2926;vertical-align:top">${esc(b)}</td></tr>`

export function render(m: Mail) {
  const services = m.services.length ? m.services : ['Open topic']
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"><title>${esc(m.heading)}</title></head>
<body style="margin:0;padding:0;background:#efefec">
<div style="display:none;max-height:0;overflow:hidden">${esc(`${m.day}, ${m.time}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#efefec"><tr><td align="center" style="padding:28px 12px 40px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px">
<tr><td style="padding:0 4px 18px"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td><img src="${SITE}/ga-logo-180.png" width="40" height="40" alt="GA" style="display:block;border-radius:10px"></td>
<td style="padding-left:12px;font:700 18px/1.2 ${SANS};letter-spacing:-0.02em;color:#141414">Godswill Akpan</td></tr></table></td></tr>
<tr><td style="background:${m.cancelled ? '#141414' : '#ffe070'};border-radius:26px 26px 0 0;padding:32px 28px 30px">
<h1 style="margin:0;font:800 42px/1 ${SANS};letter-spacing:-0.045em;color:${m.cancelled ? '#f8f8f6' : '#141414'}">${esc(m.heading)}</h1>
<p style="margin:14px 0 0;font:400 17px/1.5 ${SANS};color:${m.cancelled ? '#d6d6d2' : '#141414'}">${esc(m.intro)}</p></td></tr>
<tr><td style="background:#fffdf8;border-radius:0 0 26px 26px;padding:28px">
<p style="margin:0;font:800 26px/1.15 ${SANS};letter-spacing:-0.035em;color:#141414${m.cancelled ? ';text-decoration:line-through' : ''}">${esc(m.day)}</p>
<p style="margin:4px 0 0;font:600 18px/1.4 ${SANS};color:#141414">${esc(m.time)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:6px">${line}${m.rows.map(([a, b]) => row(a, b)).join('')}${line}${services.map((s) => row(`1 ${s}`, '')).join('')}${
    m.note ? `${line}<tr><td colspan="2" style="font:400 14px/22px ${MONO};color:#2a2926">${esc(m.note).replace(/\n/g, '<br>')}</td></tr>` : ''
  }${line}</table>
${m.button ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" bgcolor="#141414" style="border-radius:99px"><a href="${esc(m.button.href)}" style="display:block;padding:17px 20px;font:700 17px/1.2 ${SANS};color:#ffffff;text-decoration:none">${esc(m.button.label)}</a></td></tr></table>` : ''}
${m.small ? `<p style="margin:18px 0 0;font:400 15px/1.5 ${SANS};color:#55565c;text-align:center">${esc(m.small.text)} <a href="${esc(m.small.href)}" style="color:#141414;text-decoration:underline">${esc(m.small.label)}</a></p>` : ''}
</td></tr>
<tr><td align="center" style="padding:22px 12px 0;font:400 14px/1.6 ${SANS};color:#66676d">${m.signoff ? `${esc(m.signoff)}<br>` : ''}<a href="${SITE}" style="color:#66676d">geeakpan.co</a></td></tr>
</table></td></tr></table></body></html>`
}

/** Plain version for mail apps that don't show HTML. */
export const plain = (m: Mail) =>
  [
    m.heading, m.intro, '', `${m.day}, ${m.time}`, ...m.rows.map(([a, b]) => `${a}: ${b}`), `Services: ${m.services.join(', ') || 'Open topic'}`,
    ...(m.note ? [`Note: ${m.note}`] : []), ...(m.button ? ['', `${m.button.label}: ${m.button.href}`] : []), ...(m.small ? [`${m.small.text} ${m.small.label}: ${m.small.href}`] : []), '', 'geeakpan.co',
  ].join('\n')
