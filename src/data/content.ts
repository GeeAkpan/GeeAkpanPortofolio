// All site copy lives here. Edit this file to change what the site says;
// the components only decide how it looks.

import type { ShotKey } from './shots'

export type Entry = {
  when: string
  name: string
  role?: string
  link?: { label: string; href: string }
  text: string
  bullets?: string[]
  tags?: string[]
  /** Screenshot of the live site, from src/data/shots.ts */
  shot?: ShotKey
}

export type Section = {
  id: string
  title: string
  /** Short label for the top nav; defaults to title */
  nav?: string
  intro?: string
  /** How many entries show before "Show all" */
  show: number
  /** Word used in the counter, e.g. "entries" or "roles" */
  noun: string
  /** Lets visitors filter this section by clicking a tag */
  filterable?: boolean
  items: Entry[]
}

export const profile = {
  first: 'Godswill',
  last: 'Akpan',
  headline:
    'Product manager, growth marketer, community builder and developer advocate who also writes the code. For more than six years I have grown and built digital products: growth strategy, customer acquisition and go-to-market for technology companies and startups, ecosystem growth for platforms such as Alchemy, and marketplaces and hiring platforms I built myself. I build with React, Next.js and TypeScript, and write Solidity smart contracts.',
  current: {
    before: "I'm currently Lead Engineer (Developer / Product Manager) on ",
    link: { label: 'Mypluggg', href: 'https://mypluggg.xyz' },
    after: ', a marketplace for Nigerian digital earners with a web app and an Android/iOS app on one backend.',
  },
  availability: 'Open to growth marketing, product, community and engineering roles · remote or Nigeria',
  email: 'godswillakp18@gmail.com',
  /** Cal.com event page. Set its availability on Cal.com to Mon-Sat, 9am-5pm (Africa/Lagos), 30-minute slots. */
  booking: {
    url: 'https://cal.com/geeakpan/consultation',
    hours: 'Monday to Saturday, 9am to 5pm (WAT)',
    length: '30 minutes',
  },
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/geeakpan/' },
    { label: 'GitHub', href: 'https://github.com/GeeAkpan' },
    { label: 'Medium', href: 'https://medium.com/@geeakpan' },
    { label: 'Substack', href: 'https://geeakpan.substack.com' },
    { label: 'Linktree', href: 'https://linktr.ee/geeakpan' },
  ],
  facts: [
    { value: '6+ yrs', label: 'in growth and product, since 2020' },
    { value: '300K+', label: 'community members grown' },
    { value: '170K+', label: 'developer community members (Alchemy)' },
    { value: '40+', label: 'projects shipped since 2022' },
  ],
}

export const sections: Section[] = [
  {
    id: 'software',
    title: 'Software',
    intro:
      'Products and web apps, newest first. Most ship on Vercel with Supabase or Firebase behind them. Click a tag to filter.',
    show: 4,
    noun: 'entries',
    filterable: true,
    items: [
      {
        when: 'Jul 2026 – now',
        name: 'Mypluggg',
        shot: 'mypluggg',
        role: 'Lead Engineer (Developer / Product Manager)',
        link: { label: 'mypluggg.xyz', href: 'https://mypluggg.xyz' },
        text: 'A marketplace and community for young Nigerian digital earners: a store for physical, food and digital goods, a services marketplace, jobs, and seller tools.',
        bullets: [
          'Next.js 15 / React 19 web app, admin console and mobile API, plus an Expo (SDK 58) Android/iOS app on the same Supabase project',
          'Payments through Flutterwave subaccounts, escrowed service bookings, disputes and refunds, permanent receipt numbers and guest-payable invoices',
          'Map-based provider discovery, Supabase Realtime chat with voice notes, an in-chat assistant with a searchable knowledge base, Shipbubble courier pricing',
          'Sentry and OpenTelemetry for monitoring, Vitest unit tests, 158 commits',
        ],
        tags: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Expo', 'Flutterwave', 'Tailwind', 'Sentry'],
      },
      {
        when: 'Nov 2026',
        name: 'Skillr',
        shot: 'skillr',
        role: 'Northline Agency',
        link: { label: 'skillr.work', href: 'https://skillr.work' },
        text: 'A hiring platform with anti-cheat skill assessments and a marketplace of candidates with verified scores.',
        bullets: [
          'pnpm + Turborepo monorepo: a Next.js app for employers, a light Vite app for test-takers, and a Hono scoring service on Railway',
          'Answer keys never reach the browser and the server owns the test clock; answers save on the device and sync when the connection returns',
          'Supabase row-level security with an isolation test suite, decisions recorded as ADRs',
        ],
        tags: ['Turborepo', 'Next.js', 'Vite', 'Hono', 'Supabase', 'Railway'],
      },
      {
        when: 'Sep 2026',
        name: 'Marsverse & Matara Mini App',
        role: 'BSC / Telegram',
        text: 'A Web3 quest and campaign marketplace for the Matara ecosystem, and a Telegram Mini App for the same community.',
        bullets: [
          'Funded campaigns with escrow pool math, X/Telegram/YouTube/TikTok tasks, daily claims with streaks, Google sign-in and BSC wallet connect',
          'Mini App with Reown AppKit + wagmi, TON Connect, Redux Toolkit with persistence and TradingView lightweight-charts',
        ],
        tags: ['React', 'Vite', 'Firebase', 'wagmi', 'Reown AppKit', 'TON Connect', 'Redux Toolkit'],
      },
      {
        when: '2026',
        name: 'Marty website',
        shot: 'marty',
        role: 'Trading bot landing page',
        link: { label: '@martytraderbot', href: 'https://t.me/martytraderbot' },
        text: 'Landing page with a "Try Marty" playground that runs a simulated trading bot in the browser: demo wallets on 8 chains, buys, sells, limit orders, take-profit and stop-loss against a ticking price.',
        tags: ['React', 'TypeScript', 'SCSS', 'Vite'],
      },
      {
        when: 'May – Sep 2026',
        name: 'Marstats',
        shot: 'marstats',
        role: 'Token voting & analytics terminal',
        link: { label: 'marstats.xyz', href: 'https://www.marstats.xyz' },
        text: 'BSC analytics terminal where holders vote on crypto projects each round, with a developer pool, governance, ecosystem news and live token stats. Connects to wallets.',
        tags: ['React', 'RainbowKit', 'wagmi', 'viem', 'D3', 'Recharts', 'Firebase'],
      },
      {
        when: 'Sep – Nov 2026',
        name: 'Ofanda Africa',
        shot: 'ofanda',
        role: 'Website + admin',
        link: { label: 'ofandaafrica.com', href: 'https://www.ofandaafrica.com' },
        text: 'Public website and a separate admin app for managing its content, both on Supabase.',
        tags: ['React', 'TypeScript', 'Supabase', 'Vite'],
      },
      {
        when: 'Aug – Oct 2026',
        name: 'Northline Group website',
        role: 'Group site',
        text: 'Marketing site for the Northline group, built on Tailwind CSS v4.',
        tags: ['React', 'TypeScript', 'Tailwind'],
      },
      {
        when: '2026',
        name: 'More sites',
        text: 'Portfolio sites for Ambassador Simeon Uwah and Nguemo Arteliery, and a Paystack sales page for Mamba75.',
        tags: ['React', 'TypeScript', 'Framer Motion', 'Paystack'],
      },
      {
        when: 'Sep – Oct 2026',
        name: 'BlastCat & Argus Eye',
        shot: 'arceye',
        role: 'Memecoin sites',
        link: { label: 'arceye.xyz', href: 'https://www.arceye.xyz' },
        text: "Launch sites for $BCAT on Sui's Blast.fun and $EYE on the Arc chain, with token details and buy flows.",
        tags: ['React', 'Vite'],
      },
      {
        when: '2023',
        name: 'Zypto NFT Marketplace',
        role: 'Web3 frontend',
        text: 'NFT marketplace frontend with wallet connection, alongside voting and lottery dApps wired to Hardhat contracts.',
        tags: ['Next.js', 'wagmi', 'ConnectKit', 'RainbowKit', 'ethers'],
      },
      {
        when: 'Nov 2022',
        name: 'DevAsk (twitterdevanswers)',
        role: 'HNG Internship team',
        text: 'Team-built Q&A app for developers, with a component library in Storybook.',
        tags: ['React', 'Storybook'],
      },
      {
        when: '2024',
        name: 'TheConcave booking system',
        role: 'Co-working space',
        text: 'Desk booking for individuals and teams with membership-tier pricing and a revenue dashboard.',
        tags: ['JavaScript', 'HTML', 'CSS'],
      },
    ],
  },
  {
    id: 'live',
    title: 'Live Websites',
    nav: 'Live',
    intro: 'Sites I built that are live now. Click through to see them.',
    show: 7,
    noun: 'sites',
    filterable: true,
    items: [
      {
        when: 'Nov 2026',
        name: 'Skillr',
        shot: 'skillr',
        role: 'Hiring platform',
        link: { label: 'skillr.work', href: 'https://skillr.work' },
        text: 'Skills-based hiring: employers build role-specific assessments, screen candidates with built-in anti-cheat, and hire from a ranked shortlist.',
        tags: ['Next.js', 'Vite', 'Hono', 'Supabase', 'Turborepo'],
      },
      {
        when: 'Aug – Oct 2026',
        name: 'Northline Agency',
        shot: 'northline',
        role: 'Recruitment agency website',
        link: { label: 'northlineagency.org', href: 'https://www.northlineagency.org' },
        text: 'Website for a recruitment firm that places tested African and global professionals with companies worldwide.',
        tags: ['React', 'TypeScript', 'Vite'],
      },
      {
        when: 'Aug 2026',
        name: 'Matara Kingdom',
        shot: 'matara',
        role: 'Token website',
        link: { label: 'matarakingdom.com', href: 'https://www.matarakingdom.com' },
        text: 'Home of the $MARS token on BNB Chain: tokenomics, buying on PancakeSwap, reward payouts, governance, and links into Marsverse and Marstats. Includes wallet connection.',
        tags: ['React', 'TypeScript', 'RainbowKit', 'wagmi', 'viem', 'Tailwind', 'Framer Motion'],
      },
      {
        when: '2026',
        name: 'The Concave Labs',
        shot: 'concave',
        role: 'Consultancy website',
        link: { label: 'theconcavelabs.org', href: 'https://www.theconcavelabs.org' },
        text: 'Website for a consultancy that helps Web3 startups and modern businesses with design, development and marketing.',
        tags: ['React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Firebase'],
      },
      {
        when: 'Jun – Nov 2026',
        name: 'DEJA',
        shot: 'deja',
        role: 'Brand & store website',
        link: { label: 'dejaglobal.org', href: 'https://www.dejaglobal.org' },
        text: 'Brand website and storefront for DEJA, with content and products managed through Firebase.',
        tags: ['React', 'Vite', 'Firebase'],
      },
      {
        when: 'Aug 2026',
        name: 'Sylvia Duruson',
        shot: 'sylvia',
        role: 'Personal portfolio',
        link: { label: 'sylviaduruson.com', href: 'https://www.sylviaduruson.com' },
        text: 'Personal brand and portfolio website.',
        tags: ['React', 'TypeScript', 'Tailwind', 'Vite'],
      },
      {
        when: 'Sep 2026',
        name: 'Donald Bay Limited',
        shot: 'donaldbay',
        role: 'Company website',
        link: { label: 'donald-bay.vercel.app', href: 'https://donald-bay.vercel.app' },
        text: 'Company website for a project management, road construction and real estate firm.',
        tags: ['React', 'TypeScript', 'React Router', 'Vite'],
      },
    ],
  },
  {
    id: 'contracts',
    title: 'Smart Contracts',
    nav: 'Contracts',
    intro:
      'Solidity work in Hardhat and Foundry, from production token launches to DeFi primitives and security practice.',
    show: 4,
    noun: 'entries',
    filterable: true,
    items: [
      {
        when: '2025 – 2026',
        name: 'MATARA ($MAT)',
        role: 'BSC token',
        text: 'ERC-20 with buy/sell fees that can be lowered but are capped at 10% on-chain, AMM pair detection, pause control, fee exemptions and a one-way enableTrading switch.',
        bullets: [
          'TeamVestingFactory deploys OpenZeppelin VestingWallets for 6-month linear team vesting',
          'Deploy and verify scripts for BSC testnet and mainnet, plus a launch runbook',
        ],
        tags: ['Solidity', 'Hardhat', 'OpenZeppelin', 'BSC'],
      },
      {
        when: 'Sep 2026',
        name: 'KitKat Heist ($HEIST)',
        role: 'Tax token',
        text: '1B-supply token with launch taxes routed to marketing and liquidity, tested against a mock Uniswap router.',
        tags: ['Solidity', 'Hardhat', 'Uniswap'],
      },
      {
        when: 'Apr 2023',
        name: 'ZyptoDAO Governance',
        role: 'Team project',
        text: 'DAO stack with an ERC20Votes token, governor, ICO and airdrop contracts, tested and scripted in Foundry.',
        tags: ['Solidity', 'Foundry', 'Governance'],
      },
      {
        when: 'Mar 2023',
        name: 'Merkle Airdrop',
        text: "Token airdrop where claims are proven against a Merkle root built with OpenZeppelin's merkle-tree library.",
        tags: ['Solidity', 'Hardhat', 'OpenZeppelin'],
      },
      {
        when: 'Feb 2023',
        name: 'NFT + Staking',
        text: 'BAYC-style NFT collection with a staking contract that pays out an ERC-20 reward token.',
        tags: ['Solidity', 'NFT', 'Chainlink'],
      },
      {
        when: 'Mar 2023',
        name: 'Staking, Launchpad & Swapper',
        text: 'An ERC-20 staking contract, a token launchpad and a token swapper.',
        tags: ['Solidity', 'Hardhat', 'OpenZeppelin'],
      },
      {
        when: 'Feb – Mar 2023',
        name: 'Lottery & Randomizer',
        text: 'Lottery contract with its own token and a React dApp, plus Chainlink VRF randomness and Price Feed consumers.',
        tags: ['Solidity', 'Chainlink', 'RainbowKit', 'wagmi'],
      },
      {
        when: 'Feb 2023',
        name: 'GNifty',
        role: 'Upgradeable NFT',
        text: 'NFT contract deployed behind a proxy with OpenZeppelin Upgrades, with typed tests and gas reporting.',
        tags: ['Solidity', 'NFT', 'Hardhat', 'OpenZeppelin'],
      },
      {
        when: '2023',
        name: 'Diamonds & Damn Vulnerable DeFi',
        role: 'Study',
        text: 'EIP-2535 Diamond proxies in Foundry + Hardhat, and Damn Vulnerable DeFi attack challenges (flash loans, governance, oracle manipulation) in Foundry.',
        tags: ['Solidity', 'Foundry', 'Security'],
      },
      {
        when: 'Oct 2025',
        name: 'Polkadot',
        role: 'Smart contracts on Polkadot',
        text: "Hardhat with @parity/hardhat-polkadot and a Foundry project targeting Polkadot's EVM-compatible runtime.",
        tags: ['Solidity', 'Hardhat', 'Foundry'],
      },
    ],
  },
  {
    id: 'bots',
    title: 'Bots & Tools',
    nav: 'Bots',
    intro: 'Telegram bots and tooling that read chains, move funds or pull data on a schedule.',
    show: 3,
    noun: 'entries',
    items: [
      {
        when: 'Sep – Oct 2026',
        name: 'Marty',
        role: 'Multichain trading bot',
        link: { label: '@martytraderbot', href: 'https://t.me/martytraderbot' },
        text: "A Telegram trading terminal for 9 chains: BNB Chain, Ethereum, Robinhood Chain, Base, Arbitrum, Avalanche, MegaETH, Solana and Sui, plus wallet and bridge support on Circle's Arc.",
        bullets: [
          'Swaps, limit orders, DCA, multi-wallet buys and rule-based automations (price, market cap, liquidity triggers)',
          'New-pair sniping with a safety check, copy-trade alerts, cross-chain bridging through LI.FI, P&L cards and referrals',
          'English, Spanish and Chinese; emergency wallet lock; operator dashboard. 171 commits',
        ],
        tags: ['TypeScript', 'grammY', 'viem', '@solana/web3.js', 'Sui SDK', 'Uniswap v3 SDK', 'SQLite'],
      },
      {
        when: 'Oct 2026',
        name: 'Litecoin Community Bot',
        role: 'Python',
        text: 'Ecosystem bot for Litecoin groups: market data, network stats, LitVM project directory, buy alerts, a testnet faucet and full moderation.',
        bullets: [
          "Computes MWEB pool flows from each block's HogEx transaction and counts LiteForge transactions by scanning blocks over RPC, because the public indexer lags",
          'Private admin dashboard opened by a one-time link that expires in 10 minutes',
        ],
        tags: ['Python', 'python-telegram-bot', 'aiohttp', 'eth-account'],
      },
      {
        when: 'Oct 2026',
        name: 'Job Scalper',
        role: 'Daily job aggregator',
        link: { label: '@jobscalperbot', href: 'https://t.me/jobscalperbot' },
        text: 'Checks about 1,600 listings from 10 job boards every morning, removes duplicates and stale posts, sorts them into 19 categories and posts a digest to Telegram groups.',
        tags: ['Node.js', 'Vercel Cron', 'Postgres', 'satori'],
      },
      {
        when: 'Aug – Oct 2026',
        name: 'Matara Telegram Bot',
        role: 'Python',
        text: 'Moderation bot with warns, captcha, filters, federations and scheduling, plus PancakeSwap V2 buy alerts with USD values.',
        tags: ['Python', 'web3.py', 'python-telegram-bot'],
      },
      {
        when: 'Sep 2026',
        name: 'Memecoin Scanner',
        text: 'Finds new memecoins early, scores them and sends Telegram alerts.',
        tags: ['Node.js', 'Telegram'],
      },
      {
        when: '2026',
        name: 'LinkedIn Reply Assistant',
        role: 'Chrome extension',
        text: 'Generates replies to LinkedIn posts in five tones with the Claude API. The API key stays in the browser.',
        tags: ['JavaScript', 'Chrome Extensions', 'Claude API'],
      },
    ],
  },
  {
    id: 'experience',
    title: 'Experience',
    intro: 'Engineering roles and training. My growth and community work is on LinkedIn.',
    show: 5,
    noun: 'roles',
    items: [
      {
        when: 'Jul 2026 – now',
        name: 'Mypluggg',
        role: 'Lead Engineer (Developer / Product Manager)',
        text: 'Own the product and engineering: roadmap and specs, plus the web app, mobile app, payments, admin tools and documentation.',
      },
      {
        when: 'Aug 2026 – now',
        name: 'Northline Agency',
        role: 'Product engineer',
        text: "Built the Northline website and Skillr, the agency's hiring and assessment product, from ADR to deployment.",
      },
      {
        when: '2023 – 2024',
        name: 'Shardeum Africa',
        role: 'Developer Relations & Growth (KOL)',
        text: 'Led meetups and workshops across Africa supporting smart contract developers, and ran the Shardeum Proof of Community campaign.',
      },
      {
        when: 'Feb – Apr 2023',
        name: 'Web3Bridge',
        role: 'Blockchain developer training',
        text: 'Solidity cohort: tokens, NFTs, staking, DAOs, oracles, upgradeable proxies and security challenges in Hardhat and Foundry.',
      },
      {
        when: 'Oct – Nov 2022',
        name: 'HNG Internship',
        role: 'Frontend intern',
        text: 'React tasks with form validation and routing, then a team build of a developer Q&A app.',
      },
    ],
  },
  {
    id: 'community',
    title: 'Community & Speaking',
    nav: 'Community',
    intro: 'Events and programmes that put developers and first-time users on-chain.',
    show: 3,
    noun: 'entries',
    items: [
      {
        when: 'FTLD',
        name: 'Lisk × FTLD Smart Contract Development Cohort',
        role: 'Organiser',
        text: 'Smart contract development cohort run with Lisk for builders in the FTLD community.',
      },
      {
        when: '2024 – 2025',
        name: "FTLD Innovate'24 & Innovate'25",
        role: 'Host',
        text: 'Hosted the Innovate tech conference two years running: 1,700+ attendees in 2024, and 5,000+ across three days in 2025.',
      },
      {
        when: 'Nigeria & Ghana',
        name: 'Wallet onboarding tours',
        role: 'Tangem & OneKey',
        text: 'Multi-city tours teaching first-time users wallet setup, self-custody and security in person.',
      },
      {
        when: 'Campus tour',
        name: 'Crypto on Campus',
        text: 'University tour introducing students to crypto and Web3 careers.',
      },
      {
        when: '2022 – now',
        name: 'FTLD (For the Love of DeFi)',
        role: 'Community builder',
        text: 'Grew a community of 1,300+ Web3 builders through 57 Tea Parties and 37 Trek events, and ran the FZA cohort that graduated 150 people.',
      },
      {
        when: 'Sei',
        name: 'Sei Nigeria community event',
        role: 'Host',
        text: 'In-person community event for the Sei ecosystem in Nigeria.',
      },
    ],
  },
]

export const stack: Record<string, string[]> = {
  'Product management': ['PRDs & feature specs', 'ADRs (architecture decisions)', 'Roadmaps & sprint planning', 'Linear', 'Notion', 'Figma', 'Mobbin', 'PostHog (product analytics, funnels)', 'User flows & funnel tracking', 'Dune Analytics'],
  Frontend: ['TypeScript', 'JavaScript', 'React 18/19', 'Next.js 15 (App Router)', 'Vite', 'Tailwind CSS v4', 'SCSS modules', 'Framer Motion', 'Redux Toolkit', 'TanStack Query', 'Storybook'],
  'Web3 frontend': ['wagmi', 'viem', 'ethers.js', 'RainbowKit', 'Reown AppKit', 'ConnectKit', 'TON Connect', '@solana/web3.js', 'Sui SDK', 'Uniswap v3 SDK', 'LI.FI'],
  'Smart contracts': ['Solidity', 'Hardhat', 'Foundry', 'OpenZeppelin', 'OZ Upgrades', 'Chainlink VRF & Price Feeds', 'Merkle proofs', 'ERC-20 / 721 / Votes', 'EIP-2535 Diamonds'],
  'Backend & data': ['Supabase (Postgres, Auth, RLS, Realtime)', 'Firebase', 'Node.js', 'Express', 'Hono', 'Python', 'PostgreSQL', 'SQLite'],
  'Mobile & payments': ['Expo / React Native', 'Expo Router & EAS', 'Flutterwave', 'Paystack'],
  'Ops & quality': ['Vercel', 'Railway', 'Turborepo + pnpm', 'Sentry', 'OpenTelemetry', 'Vitest', 'Git & GitHub'],
  'On-chain analytics': ['Dune Analytics', 'Nansen', 'Etherscan', 'DeBank'],
}
