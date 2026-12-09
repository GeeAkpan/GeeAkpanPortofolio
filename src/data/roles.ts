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
    id: 'growth',
    photo: photos.radio,
    nav: 'Growth',
    title: 'Growth Marketing',
    summary: 'Growth strategy, performance marketing and go-to-market: attracting customers, improving conversion and keeping them.',
    intro: [
      "I'm a growth marketer with 6+ years in growth strategy, customer acquisition, go-to-market and business development. I plan the growth programme and run it hands-on, from the first channel test to the report on what it returned.",
      'I work across performance marketing, paid advertising, CRM and marketing automation, conversion rate optimisation, lifecycle campaigns and analytics, for technology companies and emerging businesses, including Web3 ecosystems.',
    ],
    stats: [
      { value: '6+ yrs', label: 'in growth marketing, since 2020' },
      { value: '170K+', label: 'developer community members (Alchemy)' },
      { value: '5,000+', label: "attendees at Innovate'25, which I hosted" },
      { value: '500', label: 'certified ambassadors trained (Equilibrium)' },
    ],
    capabilities: [
      {
        title: 'Growth & go-to-market strategy',
        text: 'Finding where growth will come from and planning how to get there.',
        bullets: ['Growth marketing and GTM strategy', 'Market, competitor and audience research', 'Product marketing and positioning'],
      },
      {
        title: 'Performance marketing & paid ads',
        text: 'Paid campaigns run against a budget and a target, and optimised on the numbers.',
        bullets: ['Meta Ads Manager and Google Ads', 'Audience targeting and budget management', 'Campaign optimisation and performance reporting'],
      },
      {
        title: 'CRM, automation & lifecycle',
        text: 'Turning leads into customers, and customers into repeat customers.',
        bullets: ['HubSpot, Salesforce and Mailchimp', 'Lead scoring, segmentation and nurturing', 'Email automation and customer journeys'],
      },
      {
        title: 'Conversion rate optimisation',
        text: 'Getting more of the traffic you already have to act.',
        bullets: ['Landing-page optimisation and CRO', 'Meta Pixel and Conversions API (CAPI)', 'WordPress and Webflow'],
      },
      {
        title: 'Analytics & attribution',
        text: 'Knowing which channel brought which customer, and what each one is worth.',
        bullets: ['GA4, Google Search Console and Google Trends', 'Event setup, conversion and UTM tracking', 'Funnel analysis and marketing attribution'],
      },
      {
        title: 'Community-led growth & partnerships',
        text: 'Growth through people: ambassadors, communities, events and partners.',
        bullets: ['Ambassador programmes with KPIs', 'Ecosystem and partner growth', 'Events, workshops and conferences'],
      },
    ],
    sections: [
      {
        id: 'growth-work',
        title: 'Experience',
        intro: 'Growth roles since 2020, across technology companies, startups and Web3 ecosystems.',
        show: 5,
        noun: 'roles',
        items: [
          {
            when: 'Apr 2025 – May 2026',
            name: 'Alchemy',
            role: 'Ecosystem Growth Manager',
            link: { label: 'alchemy.com', href: 'https://www.alchemy.com' },
            text: "Led ecosystem growth to expand Alchemy's visibility, developer engagement and adoption across African technology communities.",
            bullets: [
              'Developed community-led growth strategies to attract, engage and activate developers',
              'Helped scale the developer community from the ground up to more than 170,000 members',
              'Organised and hosted five developer workshops across three cities in two months',
              'Built relationships with developers, ecosystem partners and local stakeholders',
            ],
            tags: ['Ecosystem growth', 'Community-led growth', 'Events'],
          },
          {
            when: '2023 – 2024',
            name: 'Shardeum Africa',
            role: 'Developer Relations & Growth (KOL)',
            text: 'Promoted the platform across African technology and developer communities, building awareness and supporting adoption.',
            bullets: [
              'Liaison between developers, ecosystem stakeholders and the core team',
              'Organised developer meetups, workshops and educational programmes',
              'Ran the Proof of Community campaign in Africa and created educational content',
            ],
            tags: ['Awareness', 'Adoption', 'Content'],
          },
          {
            when: 'Jun – Dec 2023',
            name: 'OORT Digital',
            role: 'Growth Researcher & PR (Contract)',
            text: 'Market and competitor research to find growth opportunities, plus campaigns, partnerships, PR and brand positioning.',
            bullets: [
              'Researched markets and competitors to inform marketing decisions',
              'Supported digital campaigns, strategic partnerships, PR and stakeholder communications',
              'Coordinated campaign activity and cross-functional execution',
            ],
            tags: ['Research', 'PR', 'Partnerships'],
          },
          {
            when: 'Oct 2021 – 2024',
            name: 'Comdex',
            role: 'Community Growth & Customer Engagement Specialist',
            text: 'Customer acquisition and onboarding through community and digital channels, and the feedback loop back to the product team.',
            bullets: [
              'Built initiatives to attract users and strengthen product awareness',
              'Educated users on product features to drive activation',
              'Analysed feedback and engagement to find friction points and recommend fixes',
            ],
            tags: ['Acquisition', 'Activation', 'Customer experience'],
          },
          {
            when: 'Feb – Oct 2022',
            name: 'AssetMantle',
            role: 'Growth Marketer',
            text: 'Educational and promotional content across blogs, social media, newsletters and video, and the campaigns around it.',
            bullets: [
              'Planned campaigns and community initiatives',
              'Tracked campaign performance, engagement and web-traffic KPIs',
              'Found PR, partnership and outreach opportunities',
            ],
            tags: ['Content marketing', 'Campaigns', 'KPIs'],
          },
          {
            when: 'Feb – Oct 2022',
            name: 'TARS Protocol',
            role: 'Community Manager',
            text: 'Engagement and communications across Discord, Telegram and Reddit, and an ambassador programme with defined KPIs.',
          },
          {
            when: 'Feb – Sep 2022',
            name: 'Klien Labs',
            role: 'Growth Researcher',
            text: 'Growth strategies for incubated projects: acquisition channels, audience research, content, SEO and LinkedIn positioning.',
          },
          {
            when: 'Oct 2020 – Aug 2022',
            name: 'Equilibrium DeFi',
            role: 'Growth Manager',
            text: 'Ambassador-led growth strategy to expand awareness, audience acquisition and community participation, with KPIs for every ambassador.',
            bullets: [
              'Set programme KPIs and tracked ambassador performance against growth goals',
              'Researched acquisition channels and coordinated growth activities',
              'Trained 500 certified ambassador graduates',
              'Tested the product and fed findings back to the team',
            ],
            tags: ['Ambassador-led growth', 'KPIs'],
          },
        ],
      },
      {
        id: 'growth-projects',
        title: 'Selected growth projects',
        show: 3,
        noun: 'projects',
        items: [
          {
            when: '2025',
            name: "INNOVATE'25, For the Love of DeFi",
            role: 'Conference host',
            text: 'Hosted the 2025 edition of INNOVATE, which drew more than 5,000 attendees across three days.',
          },
          {
            when: '2024',
            name: "INNOVATE'24, For the Love of DeFi",
            role: 'Conference host',
            text: 'Hosted the 2024 conference, which brought together more than 1,700 attendees for technology, innovation and ecosystem engagement.',
          },
          {
            when: '2025 – 2026',
            name: 'Alchemy developer ecosystem',
            role: 'Community & event growth',
            text: 'Helped grow the developer community to more than 170,000 members, and delivered five workshops across three cities in two months.',
          },
        ],
      },
      {
        id: 'growth-education',
        title: 'Education',
        show: 2,
        noun: 'degrees',
        items: [
          { when: '2025', name: 'Rome Business School', role: 'MBA, Business Administration', text: 'Master of Business Administration.' },
          { when: '2021', name: 'Federal University of Uyo', role: 'B.Eng., Petroleum Engineering', text: 'Bachelor of Engineering.' },
        ],
      },
    ],
    tools: {
      'Analytics & measurement': ['GA4', 'Google Search Console', 'Google Trends', 'Conversion & UTM tracking', 'Funnel analysis', 'Attribution', 'PostHog', 'Dune Analytics'],
      'Paid advertising': ['Meta Ads Manager', 'Google Ads', 'Twitter/X Ads'],
      'CRM & automation': ['HubSpot', 'Salesforce', 'Mailchimp'],
      'Conversion & web': ['Meta Pixel', 'Conversions API (CAPI)', 'WordPress', 'Webflow'],
      'Campaign & collaboration': ['Hootsuite', 'Canva', 'Figma', 'Galxe', 'Zealy', 'Gleam'],
    },
  },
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
    id: 'community',
    photo: photos.innovatePodium,
    nav: 'Community',
    title: 'Community Management',
    summary: 'Communities that stick around and advocate, online and in person across Africa.',
    intro: [
      "I don't just build communities; I architect ecosystems that scale. For six years I've turned early adopters into advocates for tech products, startups and learning programmes, and for Web3 projects such as DeFi protocols, blockchains and wallets.",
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
          { when: '2024 – 2025', name: "FTLD Innovate'24 & Innovate'25", role: 'Host', text: "Hosted the Innovate conference two years running. Innovate'24 drew more than 1,700 attendees, and Innovate'25 more than 5,000 across three days." },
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
          { when: 'Oct 2021 – 2024', name: 'Comdex', role: 'Community Growth & Customer Engagement Specialist', text: 'Onboarded users through community and digital channels, answered their questions, and fed recurring feedback to the product team.' },
          { when: 'Oct 2020 – Aug 2022', name: 'Equilibrium DeFi', role: 'Growth Manager', text: 'Ran the ambassador programme, set its KPIs and mentored its members.' },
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
            when: 'Apr 2025 – May 2026',
            name: 'Alchemy',
            role: 'Ecosystem Growth Manager',
            link: { label: 'alchemy.com', href: 'https://www.alchemy.com' },
            text: 'Grew developer engagement and adoption across African technology communities: a developer community of more than 170,000 members, and five workshops across three cities in two months.',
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
