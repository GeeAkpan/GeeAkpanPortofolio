// Used only at build time: renders each page to HTML so search engines get real content at every URL.
import { renderToString } from 'react-dom/server'
import App from './App'
export { headHtml, pages, SITE_URL } from './data/seo'

export function render(id: string): string {
  return renderToString(<App initialRoute={id} />)
}
