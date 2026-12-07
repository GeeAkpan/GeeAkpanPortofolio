// One entry per role. Each role gets its own page (#product, #growth, ...).
// Engineering reuses the sections in content.ts.
import type { Section } from './content'
import { sections as engineeringSections } from './content'
import { photos, type Photo } from './photos'

export type Stat = { value: string; label: string }
export type Capability = { title: string; text: string; bullets: string[] }
export type Quote = { text: string; by: string }
export type Org = { name: string; logo?: 'lisk' | 'avalanche' | 'sonic' | 'alchemy'; href: string }

export type Role = {
  id: string
  nav: string
  title: string
  /** One line used on the overview card */
  summary: string
  intro: string[]
  photo: Photo
  stats: Stat[]
  orgs?: Org[]
  capabilities?: Capability[]
  sections: Section[]
  tools?: Record<string, string[]>
  quotes?: Quote[]
}

export const roles: Role[] = [
  {
    id: 'product',
    photo: photos.laptopStickers,
    nav: 'Product',
    title: 'Product Management',
    summary: 'I take products from problem to shipped: specs, decisions, roadmap, and the build itself.',
    intro: [
      'I run products end to end. I write the spec and the decision records, plan the roadmap in Linear, and then build the thing, so nothing gets lost between what was planned and what shipped.',
      'Four products in 2026: a marketplace with a mobile app, a hiring platform, a multichain trading bot, and an agency website.',
    ],
    stats: [
      { value: '4', label: 'products shipped in 2026' },
      { value: '9', label: 'chains supported in Marty' },
      { value: '2', label: 'apps on one backend (Mypluggg)' },
      { value: '345+', label: 'commits on Mypluggg, Skillr and Marty' },
    ],
    capabilities: [
      {
        title: 'Discovery & specs',
        text: 'Turning a fuzzy idea into a scoped spec with goals, non-goals and acceptance criteria.',
        bullets: ['PRDs and feature specs', 'User flows and edge cases', 'Scope cuts that keep launch dates'],
      },
      {
        title: 'Decisions on record',
        text: 'Every trade-off written down so the team (and future me) knows why.',
        bullets: ['Architecture decision records (ADRs)', 'Engineering standards docs', 'Operations runbooks'],
      },
      {
        title: 'Delivery',
        text: 'Roadmaps, sprints and releases, with the engineering done in-house.',
        bullets: ['Roadmaps and sprint planning in Linear', 'Releases on Vercel and Expo EAS', 'Error monitoring with Sentry'],
      },
      {
        title: 'Measurement',
        text: 'Deciding what "working" means before launch and tracking it after.',
        bullets: ['Funnels and user journeys', 'Product analytics in PostHog', 'Admin dashboards for operators'],
      },
    ],
    sections: [
      {
        id: 'product-work',
        title: 'Products',
        show: 4,
        noun: 'products',
        items: [
          {
            when: 'Jul 2026 – now',
            name: 'Mypluggg',
            shot: 'mypluggg',
            role: 'Lead Engineer (Developer / Product Manager)',
            link: { label: 'mypluggg.xyz', href: 'https://mypluggg.xyz' },
            text: 'A marketplace and community for young Nigerian digital earners: a store, a services marketplace, jobs and seller tools, on web and mobile.',
            bullets: [
              'Defined the product for three audiences (members, sellers, admins) and documented every feature, payment flow and operating procedure',
              'Designed money movement for trust: escrowed service bookings, disputes and refunds, permanent receipt numbers, Flutterwave payouts to sellers',
              'Shipped one Supabase backend serving a Next.js web app and an Expo Android/iOS app, with an admin console for operations',
              'Wrote the engineering standards every change must meet',
            ],
            tags: ['Roadmap', 'Specs', 'Payments', 'Mobile', 'Operations'],
          },
          {
            when: 'Nov 2026',
            name: 'Skillr',
            shot: 'skillr',
            role: 'Northline Agency',
            link: { label: 'skillr.work', href: 'https://skillr.work' },
            text: 'A hiring platform with anti-cheat skill assessments and a marketplace of candidates with verified scores.',
            bullets: [
              'Ran the project in Linear and recorded the stack choice as an ADR before any code',
              'Set product rules that drive the architecture: answer keys never reach the browser, the server owns the test clock, answers survive a dropped connection',
              'Chose human review over automatic disqualification for integrity flags, to keep candidates from being failed by false positives',
              'Split delivery into three apps (employer web app, test-taking app, scoring service) so each could ship on its own',
            ],
            tags: ['PRD', 'ADR', 'Linear', 'Trust & integrity'],
          },
          {
            when: 'Sep – Oct 2026',
            name: 'Marty TraderBot',
            shot: 'marty',
            role: 'Multichain trading bot',
            link: { label: '@martytraderbot', href: 'https://t.me/martytraderbot' },
            text: 'A Telegram trading terminal for 9 chains, grown from a single-chain bot one chain at a time.',
            bullets: [
              'Expanded from BNB Chain to 9 chains by verifying each chain before wiring it in, rather than launching all at once',
              'Built safety in as product features: an emergency wallet lock, a safety check before any automatic buy, and blocklists for tokens and deployers',
              'Added growth loops: referrals with fee-share, cashback tiers and a leaderboard',
              'Launched in English, Spanish and Chinese, with a website that lets visitors try a simulated version before using real funds',
            ],
            tags: ['Roadmap', 'Risk & safety', 'Growth loops', 'Localisation'],
          },
          {
            when: 'Aug – Oct 2026',
            name: 'Northline Agency website',
            shot: 'northline',
            role: 'Agency site',
            link: { label: 'northlineagency.org', href: 'https://www.northlineagency.org' },
            text: 'Website for Northline Agency, a recruitment firm that places tested African and global professionals in engineering, design, operations, marketing and leadership roles. Skillr is its assessment product.',
            tags: ['Positioning', 'Web'],
          },
        ],
      },
    ],
    tools: {
      'Product management': ['PRDs & feature specs', 'ADRs', 'Roadmaps & sprint planning', 'Linear', 'Notion', 'Figma', 'Mobbin', 'PostHog', 'Funnel tracking', 'Dune Analytics'],
    },
  },
  {
    id: 'growth',
    photo: photos.radio,
    nav: 'Growth',
    title: 'Growth Marketing',
    summary: 'Campaigns, content and partnerships that turn curiosity into users and users into advocates.',
    intro: [
      "I'm a growth marketer for digital products, marketplaces and startups. I research channels, plan and run campaigns, write the content, and build the partnerships that bring in users and keep them.",
      'Five years growing audiences in Africa and beyond: consumer products, marketplaces and early-stage startups, and in Web3, DeFi protocols and blockchain networks.',
    ],
    stats: [
      { value: '5 yrs', label: 'in growth marketing' },
      { value: '500', label: 'certified ambassadors trained (Equilibrium)' },
      { value: '300K+', label: 'community members grown' },
      { value: '2,000+', label: "attendees at Innovate'24" },
    ],
    capabilities: [
      {
        title: 'Growth strategy & research',
        text: 'Finding the channels that work for a project and running experiments on them.',
        bullets: ['Channel research', 'Growth plans for incubated projects', 'Market and competitor research'],
      },
      {
        title: 'Campaign management',
        text: 'Planning and running campaigns end to end, from quests to multi-channel launches.',
        bullets: ['Quest campaigns on Galxe, Zealy and Gleam', 'Shardeum Proof of Community campaign', 'Multi-channel digital campaigns'],
      },
      {
        title: 'Content & social',
        text: 'Writing content that explains the product and gets shared.',
        bullets: ['Twitter threads and educational content', 'SEO and LinkedIn optimisation', 'Social media strategy and scheduling'],
      },
      {
        title: 'Ambassador programmes',
        text: 'Turning fans into a trained, measured team that spreads the word.',
        bullets: ['Programme KPIs and review process', 'Mentoring ambassadors', 'Training and certification'],
      },
      {
        title: 'Paid & analytics',
        text: 'Spending where the numbers say to, and reporting on return.',
        bullets: ['Twitter and Facebook Ads', 'On-chain analytics with Dune and Nansen', 'ROI reporting'],
      },
      {
        title: 'Partnerships & BD',
        text: 'Finding partners that extend reach and keeping those relationships healthy.',
        bullets: ['Strategic partnerships', 'Client relationships', 'Co-marketing'],
      },
    ],
    sections: [
      {
        id: 'growth-work',
        title: 'Selected work',
        intro: 'Roles across digital products, startups and Web3 projects, from infrastructure to DeFi.',
        show: 5,
        noun: 'roles',
        items: [
          {
            when: 'Jun – Dec 2023',
            name: 'OORT Digital',
            role: 'Business Developer & Campaign Manager',
            text: 'Built partnerships to extend market reach, and ran and optimised multi-channel digital campaigns.',
            bullets: ['Developed strategic partnerships that grew market reach', 'Managed digital campaigns for brand visibility and engagement', 'Ran market research that fed business strategy'],
          },
          {
            when: 'Feb – Sep 2022',
            name: 'Klien Labs',
            role: 'Growth Researcher',
            text: 'Planned and ran growth for Web3 projects incubated by Klien Labs.',
            bullets: ['Researched channels and ran growth activities on them', 'Created social content that grew the projects', 'Worked with the marketing head on social strategy, SEO and LinkedIn optimisation'],
          },
          {
            when: 'Oct 2020 – Aug 2022',
            name: 'Equilibrium DeFi',
            role: 'Ambassador Lead & Mentor',
            text: "Designed and scaled the ambassador programme's KPIs and trained 500 certified graduates.",
            bullets: ['Set the KPIs and reviewed ambassador submissions against them', 'Planned how product news reached the community', 'Took part in product testing'],
          },
          {
            when: 'Africa',
            name: 'Shardeum Proof of Community',
            role: 'Campaign',
            text: "Ran Shardeum's Proof of Community campaign in Africa alongside developer workshops and meetups.",
          },
          {
            when: 'Feb – Oct 2022',
            name: 'Coinsher',
            role: 'Social Media Marketer',
            text: 'Social media strategy, daily content, SEO and web traffic tracking, and promotions and competitions to build awareness.',
          },
        ],
      },
    ],
    tools: {
      'Growth & design': ['Hootsuite', 'Canva', 'Figma', 'Photoshop', 'WordPress', 'Twitter Ads', 'Facebook Ads'],
      'Web3 campaigns': ['Galxe', 'Zealy', 'Gleam', 'QuestN', 'Guild.xyz', 'Mirror.xyz', 'Paragraph.xyz'],
      'Analytics': ['Dune Analytics', 'Nansen', 'Flipside Crypto', 'Etherscan', 'DeBank', 'PostHog'],
    },
  },
  {
    id: 'community',
    photo: photos.innovatePodium,
    nav: 'Community',
    title: 'Community Management',
    summary: 'Communities that stick around and advocate, online and in person across Africa.',
    intro: [
      "I don't just build communities; I architect ecosystems that scale. For five years I've turned early adopters into advocates for tech products, startups and learning programmes, and for Web3 projects such as DeFi protocols, blockchains and wallets.",
      'I run communities online and in person across Nigeria and Ghana, from tech education and career events to wallet onboarding that guides first-time users through setup, custody and security.',
    ],
    stats: [
      { value: '300K+', label: 'members across Discord and Telegram' },
      { value: '50+', label: 'meetups and hackathons hosted' },
      { value: '1,300+', label: 'FTLD community members' },
      { value: '150', label: 'FZA cohort graduates' },
    ],
    capabilities: [
      {
        title: 'Community management',
        text: 'Running healthy, active spaces where members help each other.',
        bullets: ['Discord, Telegram and Reddit moderation', 'Server setup, roles and gating', 'Feedback loops to core teams'],
      },
      {
        title: 'IRL events',
        text: 'Conferences, meetups, tours and campus events that bring people on-chain.',
        bullets: ["Hosted FTLD Innovate'24 and Innovate'25", '57 Tea Parties and 37 Trek events', 'Crypto on Campus tour'],
      },
      {
        title: 'Education & onboarding',
        text: 'Getting newcomers from curious to confident.',
        bullets: ['Wallet onboarding tours for Tangem and OneKey', 'FZA training cohort', 'Workshops and explainers'],
      },
      {
        title: 'Programmes',
        text: 'Ambassador and contributor programmes with clear goals.',
        bullets: ['Ambassador programme KPIs', 'Quiz and engagement campaigns', 'Contributor guidelines'],
      },
    ],
    sections: [
      {
        id: 'community-track',
        title: 'Track record',
        show: 6,
        noun: 'entries',
        items: [
          { when: '2024 – 2025', name: "FTLD Innovate'24 & Innovate'25", role: 'Host', text: 'Hosted the Innovate conference two years running. The 2024 edition drew more than 2,000 attendees.' },
          { when: 'Nigeria & Ghana', name: 'Tangem & OneKey wallet tours', role: 'Lead', text: 'Multi-city tours teaching first-time users wallet setup, self-custody and security in person.' },
          { when: 'FTLD', name: 'Lisk × FTLD Smart Contract Development Cohort', role: 'Organiser', text: 'Developer training cohort run with Lisk for builders in the FTLD community.' },
          { when: '2022 – now', name: 'FTLD (For the Love of DeFi)', role: 'Community builder', text: 'Grew the community to 1,300+ Web3 builders through 57 Tea Parties and 37 Trek events, and launched the FZA cohort with 150 certified graduates.' },
          { when: 'Campus tour', name: 'Crypto on Campus', text: 'University tour introducing students to crypto and Web3 careers.' },
          { when: 'Sei', name: 'Sei Nigeria community event', role: 'Host', text: 'In-person event for the Sei ecosystem in Nigeria.' },
        ],
      },
      {
        id: 'community-roles',
        title: 'Community roles',
        show: 4,
        noun: 'roles',
        items: [
          { when: 'Feb – Oct 2022', name: 'TARS Protocol', role: 'Community Manager', text: 'Ran Discord, Telegram and Reddit, launched the ambassador programme with KPIs, and ran Telegram quiz competitions.' },
          { when: 'Feb – Oct 2022', name: 'AssetMantle', role: 'Community Moderator', text: 'Community content, newsletters and initiatives, KPI tracking for social campaigns, and feedback to the core team.' },
          { when: 'Oct 2021 – 2022', name: 'Comdex', role: 'Community Moderator', text: 'Supported members across channels and worked with the community lead on growth.' },
          { when: 'Oct 2020 – Aug 2022', name: 'Equilibrium DeFi', role: 'Ambassador Lead & Mentor', text: 'Ran the ambassador programme and mentored its members.' },
        ],
      },
    ],
    tools: {
      'Community tools': ['Discord setup', 'Telegram', 'Guild.xyz', 'Collab.Land', 'Galxe', 'Zealy', 'Snapshot', 'Tally.xyz'],
      'Bots I built for communities': ['Matara moderation bot', 'Litecoin Community Bot', 'Job Scalper'],
    },
    quotes: [
      { text: "One of the most hands-on community leaders I've worked with. Godswill doesn't just build hype, he builds relationships.", by: 'Project Lead, zkBTC' },
      { text: 'From strategy to execution, Godswill brings clarity and fire to Web3 growth.', by: 'Co-founder, Digiko' },
      { text: 'His mentorship at FZA Academy changed the trajectory of my Web3 journey.', by: 'Graduate, FZA Cohort 1' },
    ],
  },
  {
    id: 'devrel',
    photo: photos.innovateSpeaking,
    nav: 'DevRel',
    title: 'Developer Advocate',
    summary: 'Developer programmes that take builders from first workshop to live project, and I write Solidity myself.',
    intro: [
      "I'm a developer advocate who can ship. I design curricula, run cohorts and workshops, and support builders through to launch, and I write the same Solidity and React I teach.",
      'I have run developer programmes and ambassador networks for tech ecosystems across Africa, including Web3 platforms such as Lisk and Alchemy.',
    ],
    stats: [
      { value: '50+', label: 'developers onboarded (Lisk)' },
      { value: '7', label: 'live projects built by them' },
      { value: '4 mo', label: 'Lisk training campaign' },
      { value: '20+', label: 'Solidity contracts I wrote' },
    ],
    orgs: [
      { name: 'Lisk', logo: 'lisk', href: 'https://lisk.com' },
      { name: 'Avalanche', logo: 'avalanche', href: 'https://www.avax.network' },
      { name: 'Sonic', logo: 'sonic', href: 'https://www.soniclabs.com' },
      { name: 'Alchemy', logo: 'alchemy', href: 'https://www.alchemy.com' },
    ],
    capabilities: [
      {
        title: 'Developer programmes',
        text: 'Cohorts with a curriculum and a finish line: shipped projects.',
        bullets: ['Curriculum design', 'Cohort management', 'Tracking on-chain outcomes'],
      },
      {
        title: 'Workshops & events',
        text: 'Hands-on sessions where developers leave with working code.',
        bullets: ['Smart contract workshops', 'Meetups and hackathons', 'IRL activations across African markets'],
      },
      {
        title: 'Technical content',
        text: 'Explaining complex ideas so builders can act on them.',
        bullets: ['Tutorials and explainers', 'Talks at conferences', 'Developer feedback to product teams'],
      },
      {
        title: 'Hands-on engineering',
        text: 'I build with the tools I advocate for.',
        bullets: ['Solidity with Hardhat and Foundry', 'React, wagmi and viem frontends', 'Telegram bots and on-chain tooling'],
      },
    ],
    sections: [
      {
        id: 'devrel-roles',
        title: 'Developer relations',
        show: 6,
        noun: 'roles',
        items: [
          {
            when: 'Remote',
            name: 'Lisk',
            role: 'Developer Advocacy Lead',
            link: { label: 'lisk.com', href: 'https://lisk.com' },
            text: 'Launched a 4-month developer training campaign that onboarded 50+ developers, who built 7 live blockchain projects on Lisk.',
            bullets: ['Designed the curriculum and managed the cohorts', 'Tracked on-chain outcomes', 'Ran the Lisk × FTLD Smart Contract Development Cohort'],
          },
          {
            when: 'Remote · Africa',
            name: 'Alchemy',
            role: 'Regional Ambassador Lead',
            link: { label: 'alchemy.com', href: 'https://www.alchemy.com' },
            text: "Ran multi-region activations and IRL events, onboarded new developers to Alchemy's platform, and built ambassador pipelines across African markets.",
          },
          {
            when: '',
            name: 'Avalanche',
            role: 'Developer Advocate',
            link: { label: 'avax.network', href: 'https://www.avax.network' },
            text: 'Developer advocacy for the Avalanche ecosystem.',
          },
          {
            when: '',
            name: 'Sonic',
            role: 'Developer Advocate',
            link: { label: 'soniclabs.com', href: 'https://www.soniclabs.com' },
            text: 'Developer advocacy for the Sonic ecosystem.',
          },
          {
            when: 'Africa',
            name: 'Shardeum',
            role: 'Developer Relations & KOL, Africa',
            text: "Promoted Shardeum's platform to developer communities across Africa, acted as technical liaison for builders, and ran meetups and workshops.",
          },
          {
            when: 'Feb – Apr 2023',
            name: 'Web3Bridge',
            role: 'Blockchain developer training',
            text: 'Completed Solidity training: tokens, NFTs, staking, DAOs, oracles, upgradeable proxies and security challenges.',
          },
        ],
      },
    ],
  },
  {
    id: 'engineering',
    photo: photos.deskBuidl,
    nav: 'Engineering',
    title: 'Frontend Engineering & Smart Contracts',
    summary: 'Fast, responsive websites and web apps in React, Next.js and TypeScript, plus Solidity smart contracts and bots.',
    intro: [
      'Frontend developer. I build fast, responsive websites and web apps with React, Next.js and TypeScript, from business and agency websites to marketplaces and hiring platforms.',
      'For Web3 products I also write Solidity smart contracts and build on-chain trading tools and Telegram bots.',
    ],
    stats: [
      { value: '40+', label: 'projects since 2022' },
      { value: '20+', label: 'Solidity contracts' },
      { value: '9', label: 'chains in one trading bot' },
      { value: '6', label: 'Telegram bots shipped' },
    ],
    sections: engineeringSections,
  },
]
