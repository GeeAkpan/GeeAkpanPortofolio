import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './home.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Pin the icon's address, so it survives moving between pages.
const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
if (icon) icon.setAttribute('href', icon.href)

// Built pages already hold their HTML (scripts/prerender.mjs), so React takes it over. `npm run dev` starts empty.
// Old links like /#product open a different page from the HTML that was served, so those render from scratch.
if (root.firstElementChild && window.location.hash.length < 2) hydrateRoot(root, app)
else createRoot(root).render(app)
