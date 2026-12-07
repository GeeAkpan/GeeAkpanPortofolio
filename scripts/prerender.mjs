// Runs after `vite build`: writes one HTML file per page (dist/index.html, dist/product/index.html, ...)
// with that page's content, title, description and structured data already in it,
// then writes sitemap.xml and robots.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = path.resolve('dist-ssr/entry-server.js')
const { render, headHtml, pages, SITE_URL } = await import(pathToFileURL(ssr).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)

// Asset paths are relative to the page's folder: "./assets/x" at the root, "../assets/x" one level down.
const fixPaths = (html, prefix) =>
  html.replaceAll('="/assets/', `="${prefix}assets/`).replace(/="\.\/(assets\/|favicon\.svg|apple-touch-icon\.png)/g, `="${prefix}$1`)

for (const page of pages) {
  const prefix = page.path === '/' ? './' : '../'
  const html = fixPaths(template.replace('<!--app-head-->', headHtml(page.id)).replace('<!--app-html-->', render(page.id)), prefix)
  const dir = path.join(dist, page.path)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html)
}
// Unknown URLs get the home page content with a noindex tag.
fs.writeFileSync(
  path.join(dist, '404.html'),
  template
    .replace('<!--app-head-->', `${headHtml('overview')}\n    <meta name="robots" content="noindex" />`)
    .replace('<!--app-html-->', render('overview'))
    .replaceAll('="/assets/', '="./assets/'),
)

const urls = pages
  .map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.path === '/' ? '1.0' : '0.8'}</priority></url>`)
  .join('\n')
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`prerendered ${pages.length} pages + sitemap.xml + robots.txt`)
