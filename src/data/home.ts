// What the home page shows for each role: its number, its two cards in the hero ring, and its tool folder.
// Colours are the --growth, --product ... tokens in index.css.
import o0 from '../assets/home/o0.jpg'
import o1 from '../assets/home/o1.jpg'
import o2 from '../assets/home/o2.jpg'
import o3 from '../assets/home/o3.jpg'
import o4 from '../assets/home/o4.jpg'
import o5 from '../assets/home/o5.jpg'
import o6 from '../assets/home/o6.jpg'
import o7 from '../assets/home/o7.jpg'
import o8 from '../assets/home/o8.jpg'
import o9 from '../assets/home/o9.jpg'
import m1 from '../assets/home/m1.jpg'
import m2 from '../assets/home/m2.jpg'
import m3 from '../assets/home/m3.jpg'
import m4 from '../assets/home/m4.jpg'
import m5 from '../assets/home/m5.jpg'
import m6 from '../assets/home/m6.jpg'
import m7 from '../assets/home/m7.jpg'
import m8 from '../assets/home/m8.jpg'
import m9 from '../assets/home/m9.jpg'
import m10 from '../assets/home/m10.jpg'
import m11 from '../assets/home/m11.jpg'
import m12 from '../assets/home/m12.jpg'
import type { ToolKey } from './toolLogos'

export type Highlight = {
  /** The big number, e.g. "300K+" */
  value: string
  /** Under the number on the role card and role page */
  label: string
  /** Shorter version for the hero */
  short: string
  /** Two cards in the hero ring (520x325 images) */
  ring: [string, string]
}

/** Hero order: the ring turns through the roles in this order. */
export const heroOrder = ['product', 'growth', 'community', 'devrel', 'engineering'] as const
export type RoleId = (typeof heroOrder)[number]

/** The sentence under the hero. Each title lights up when its cards face front. */
export const titles: { role: RoleId; text: string }[] = [
  { role: 'product', text: 'Product Manager' },
  { role: 'growth', text: 'Growth Marketer' },
  { role: 'community', text: 'Community Builder' },
  { role: 'devrel', text: 'Developer Advocate' },
]

export const highlights: Record<RoleId, Highlight> = {
  product: { value: '4', label: 'products shipped in 2026, from spec to release', short: 'products shipped in 2026', ring: [o0, o1] },
  growth: { value: '170K+', label: 'people in the Alchemy developer community I helped grow', short: 'in the Alchemy developer community', ring: [o2, o3] },
  community: { value: '300K+', label: 'members across Discord and Telegram', short: 'members on Discord and Telegram', ring: [o4, o5] },
  devrel: { value: '50+', label: 'developers onboarded for Lisk, who built 7 live projects', short: 'developers onboarded for Lisk', ring: [o6, o7] },
  engineering: { value: '40+', label: 'projects since 2022, in React, Next.js, TypeScript and Solidity', short: 'projects since 2022', ring: [o8, o9] },
}

/** Small covers for the photo stack, by memory id. A memory without one uses its first full-size photo. */
export const stackCovers: Record<string, string> = {
  'growth-masterclass': m1,
  'innovate-24': m2,
  'arbitrum-uniuyo': m3,
  alchemy: m4,
  'shardeum-abia': m5,
  weavedb: m6,
  radio: m7,
  podcast: m8,
  'keynote-hall': m9,
  heralds: m10,
  doxazo: m11,
  'no-more-booths': m12,
}

export type Kit = { role: RoleId; title: string; logos: ToolKey[]; more: string[]; wide?: boolean }

/** Tool folders. `logos` fan out of the folder; `more` are listed by name only. */
export const kits: Kit[] = [
  {
    role: 'engineering',
    title: 'Engineering',
    logos: ['react', 'nextjs', 'typescript', 'tailwind', 'supabase', 'vite', 'nodejs'],
    more: ['Firebase', 'Python', 'Expo', 'Solidity', 'Hardhat', 'Vercel', 'Railway', 'Sentry'],
    wide: true,
  },
  {
    role: 'growth',
    title: 'Growth Marketing',
    logos: ['ga4', 'meta', 'googleAds', 'hubspot', 'mailchimp', 'webflow', 'wordpress'],
    more: ['Search Console', 'Google Trends', 'Salesforce', 'PostHog', 'Hootsuite', 'Canva', 'Galxe'],
    wide: true,
  },
  { role: 'product', title: 'Product Management', logos: ['linear', 'notion', 'figma', 'posthog'], more: ['Mobbin', 'Dune Analytics'] },
  { role: 'community', title: 'Community', logos: ['discord', 'telegram', 'reddit'], more: ['Guild.xyz', 'Collab.Land', 'Galxe', 'Zealy', 'Snapshot', 'Tally'] },
  { role: 'devrel', title: 'Developer Advocacy', logos: ['solidity', 'react', 'wagmi', 'telegram'], more: ['Hardhat', 'Foundry', 'viem'] },
]
