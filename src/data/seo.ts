// Search engine settings: the site address, and the title and description Google shows for each page.
// SITE_URL is the site's live address; the sitemap,
// canonical links and social previews all use it.
import { profile } from './content'

export const SITE_URL = 'https://geeakpan.co'

export type PageMeta = { id: string; path: string; title: string; description: string }

const name = `${profile.first} ${profile.last}`

export const pages: PageMeta[] = [
  {
    id: 'overview',
    path: '/',
    title: `${name} | Product Manager, Growth Marketer & Developer`,
    description:
      'Godswill Akpan: growth marketer with 6+ years in growth strategy, performance marketing and GTM, plus product, community and React/Next.js development.',
  },
  {
    id: 'product',
    path: '/product/',
    title: `Product Manager Portfolio | ${name}`,
    description:
      'Products Godswill Akpan took from spec to launch: the Mypluggg marketplace and mobile app, Skillr hiring platform, Marty trading bot and Northline Agency.',
  },
  {
    id: 'growth',
    path: '/growth/',
    title: `Growth Marketing Specialist Portfolio | ${name}`,
    description:
      '6+ years in growth marketing: GTM strategy, performance marketing, paid ads, CRM and automation, CRO and analytics. Alchemy, Shardeum, OORT Digital, Comdex.',
  },
  {
    id: 'community',
    path: '/community/',
    title: `Community Manager Portfolio | ${name}`,
    description:
      'Community management online and in person across Nigeria and Ghana: 300K+ Discord and Telegram members, 50+ meetups and hackathons, 150 FZA graduates.',
  },
  {
    id: 'devrel',
    path: '/devrel/',
    title: `Developer Advocate (DevRel) Portfolio | ${name}`,
    description:
      'Developer relations for Lisk, Alchemy, Avalanche and Sonic: developer programmes, workshops and technical content. 50+ developers onboarded, 7 projects live.',
  },
  {
    id: 'engineering',
    path: '/engineering/',
    title: `Frontend Developer (React, Next.js) Portfolio | ${name}`,
    description:
      'Frontend developer building fast, responsive websites and web apps with React, Next.js and TypeScript, plus Solidity smart contracts. 40+ projects since 2022.',
  },
  {
    id: 'writing',
    path: '/writing/',
    title: `Articles & Books | ${name}`,
    description:
      'Articles by Godswill Akpan on product, growth and technology on Medium and Substack, plus books on freelancing, cold email, Upwork, X and AI agents.',
  },
  {
    id: 'memories',
    path: '/memories/',
    title: `Speaking Engagements | ${name}`,
    description:
      "Keynotes, workshops, meetups, radio and podcasts by Godswill Akpan, host of Innovate'24 and '25: Growth Masterclass Uyo, Alchemy, Arbitrum and church teachings.",
  },
  {
    id: 'speaking',
    path: '/speaking/',
    title: `Book a Speaker | ${name}`,
    description:
      "Book Godswill Akpan, host of Innovate'24 and '25, for a keynote, workshop, panel or faith event, on product, growth, community and careers in tech.",
  },
  {
    id: 'games',
    path: '/games/',
    title: `Games | ${name}`,
    description:
      'Play ten free browser games on the portfolio of Godswill Akpan: chess, checkers, mancala, 9-ball, darts, basketball, archery, shooting and two word games.',
  },
  {
    id: 'book',
    path: '/book/',
    title: `Book a Call | ${name}`,
    description:
      'Book a 30-minute call with Godswill Akpan, Monday to Saturday, 9am to 5pm WAT, about product, growth, community, DevRel or frontend roles.',
  },
]

export const pageFor = (id: string): PageMeta => pages.find((p) => p.id === id) ?? pages[0]
export const pathFor = (id: string) => pageFor(id).path

// Links are relative (./product/, ../growth/) so the site works at a domain root or inside a sub-folder.
// App sets the current page before rendering, so every link knows how deep it is.
let currentDepth = 0
export function setCurrentPage(id: string) {
  currentDepth = pageFor(id).path === '/' ? 0 : 1
}
export function href(id: string): string {
  return (currentDepth ? '../' : './') + pageFor(id).path.slice(1)
}
/** The site's root path in the browser, e.g. "/" or "/some/folder/". */
export function siteRoot(pathname: string, id: string): string {
  const p = pageFor(id).path
  return p !== '/' && pathname.endsWith(p) ? pathname.slice(0, -p.length + 1) : pathname.replace(/[^/]*$/, '')
}

/** Route id for a URL path such as "/product/" or "/product". Unknown paths fall back to the home page. */
export function idForPath(pathname: string): string {
  const seg = pathname.split('/').filter(Boolean).pop() ?? ''
  return pages.find((p) => p.id === seg)?.id ?? 'overview'
}

export const OG_IMAGE = '/og.jpg'

/** Structured data for Google: who this site is about and where else they are online. */
export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name,
        givenName: profile.first,
        familyName: profile.last,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}${OG_IMAGE}`,
        email: `mailto:${profile.email}`,
        jobTitle: ['Growth Marketing Specialist', 'Product Manager', 'Community Manager', 'Developer Advocate', 'Frontend Developer'],
        worksFor: { '@type': 'Organization', name: 'Mypluggg', url: 'https://mypluggg.xyz' },
        address: { '@type': 'PostalAddress', addressCountry: 'NG' },
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'Rome Business School' },
          { '@type': 'CollegeOrUniversity', name: 'Federal University of Uyo' },
        ],
        knowsAbout: [
          'Product management',
          'Growth marketing',
          'Performance marketing',
          'Go-to-market strategy',
          'Conversion rate optimisation',
          'Marketing analytics',
          'Community management',
          'Developer relations',
          'Frontend development',
          'React',
          'Next.js',
          'TypeScript',
          'Solidity',
          'Smart contracts',
          'Web3',
        ],
        sameAs: profile.links.map((l) => l.href),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: `${name}, Portfolio`,
        publisher: { '@id': `${SITE_URL}/#person` },
        inLanguage: 'en',
      },
    ],
  }
}

/** The <head> tags for one page, as an HTML string (used when prerendering). */
export function headHtml(id: string): string {
  const p = pageFor(id)
  const url = `${SITE_URL}${p.path}`
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const page = {
    '@context': 'https://schema.org',
    '@type': id === 'overview' ? 'ProfilePage' : 'WebPage',
    url,
    name: p.title,
    description: p.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#person` },
    ...(id === 'overview' ? { mainEntity: { '@id': `${SITE_URL}/#person` } } : {}),
  }
  const json = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c')
  return [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta name="author" content="${name}" />`,
    `<meta property="og:type" content="${id === 'overview' ? 'profile' : 'website'}" />`,
    `<meta property="og:site_name" content="${name}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${name} at his desk" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@GeeAkpan" />`,
    `<meta name="twitter:creator" content="@GeeAkpan" />`,
    `<script type="application/ld+json">${json(personJsonLd())}</script>`,
    `<script type="application/ld+json">${json(page)}</script>`,
  ].join('\n    ')
}
