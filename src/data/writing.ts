// Posts from medium.com/@geeakpan, newest first. Add new posts at the top.
export type Source = 'medium' | 'substack'

export type Post = {
  source?: Source // defaults to 'medium'
  date: string // YYYY-MM-DD
  title: string
  summary: string
  href: string
  /** Cover image from the Medium post */
  cover?: string
  topics: string[]
}

export const outlets: Record<Source, { name: string; href: string; about: string }> = {
  medium: { name: 'Medium', href: 'https://medium.com/@geeakpan', about: 'Web3, growth and product' },
  substack: { name: 'Substack', href: 'https://geeakpan.substack.com', about: 'Building, AI, sales and income · 1.5K+ subscribers' },
}

export const mediumPosts: Post[] = [
  {
    date: '2026-10-12',
    title: 'Every Light in Litecoin, One Lighthouse',
    summary: 'Introducing Litehouse, a free Telegram bot that puts Litecoin market data, network stats, MWEB flows, supply analytics and LitVM tools in one place for communities.',
    href: 'https://geeakpan.medium.com/every-light-in-litecoin-one-lighthouse-fb4cc37417b1',
    cover: 'https://cdn-images-1.medium.com/max/1024/1*ChjW4oOXIJOIdV3jV-fOZA.jpeg',
    topics: ['Litecoin', 'LitVM', 'Product launch'],
  },
  {
    date: '2026-10-07',
    title: 'Stop Choosing Between Google Ads and AI Search',
    summary: 'Why clear positioning matters more than the channel, with data on Google Ads click costs and traffic from AI search.',
    href: 'https://geeakpan.medium.com/stop-choosing-between-google-ads-and-ai-search-647cc563e076',
    cover: 'https://cdn-images-1.medium.com/max/1024/1*tkfLdhrgcmGgfmkZUspg1w.png',
    topics: ['Growth marketing', 'AI search', 'Google Ads'],
  },
  {
    date: '2026-04-19',
    title: 'The 5 Games Running 2026',
    summary: 'Five games ranked by player numbers and in-game asset economies, and where GGChest fits as a marketplace for them.',
    href: 'https://geeakpan.medium.com/the-5-games-running-2026-a59636d77e25',
    cover: 'https://cdn-images-1.medium.com/max/1024/1*XqlScohC4VlDxmX4aXPAFg.png',
    topics: ['Gaming', 'Marketplaces'],
  },
  {
    date: '2026-04-11',
    title: 'The Secondhand Economy Is Everywhere. Except Here…',
    summary: "Why buying a game account should be treated like any other resale market, and how GG Chest's escrow makes it safe.",
    href: 'https://geeakpan.medium.com/the-secondhand-economy-is-everywhere-except-here-30569cf25fb9',
    cover: 'https://cdn-images-1.medium.com/max/1024/1*V_A3iWFwoh-iAcyBaJWZAQ.png',
    topics: ['Gaming', 'Marketplaces'],
  },
  {
    date: '2026-03-27',
    title: 'How to Buy Game Accounts Safely in 2026',
    summary: 'The common game-account scams, a buyer safety checklist, and how escrow and verification protect buyers.',
    href: 'https://geeakpan.medium.com/how-to-buy-game-accounts-safely-in-2026-a-survival-guide-to-not-getting-scammed-a823712fb9fc',
    cover: 'https://cdn-images-1.medium.com/max/1024/1*MHRUTGzPbnvh8x74pnkRmg.png',
    topics: ['Gaming', 'Trust & safety'],
  },
  {
    date: '2025-12-12',
    title: 'Someone tried to steal $10,000 using a non-custodial wallet called Atomic Wallet',
    summary: 'A social-engineering scam attempt on me, and the marketing lessons it holds for Web3 founders.',
    href: 'https://geeakpan.medium.com/someone-tried-to-steal-10-000-using-a-non-custodial-wallet-called-atomic-wallet-today-4e49f23e1bb7',
    cover: 'https://cdn-images-1.medium.com/max/1024/1*Es88avV7CFGE0vjkZ82Tig.png',
    topics: ['Wallet security', 'Growth marketing'],
  },
  {
    date: '2025-12-10',
    title: "Why Some Web3 Products Scale Globally, and Others Don't",
    summary: "Porter's Diamond Model applied to blockchain ecosystems, with Ethereum as the case study.",
    href: 'https://geeakpan.medium.com/why-some-web3-products-scale-globally-and-others-dont-a-web3-breakdown-of-porter-s-diamond-model-c556fdace6a5',
    cover: 'https://cdn-images-1.medium.com/max/987/1*u3zI9fnWSum_fr1YdDmwlg.png',
    topics: ['Strategy', 'Ethereum', 'Developer tools'],
  },
  {
    date: '2025-04-15',
    title: "Data Privacy is the New Meta, and it's not even a secret anymore",
    summary: 'Privacy-focused on-chain tools, mainly Nillion and SilentSwap on Secret Network, and what using SilentSwap was like.',
    href: 'https://geeakpan.medium.com/data-privacy-is-the-new-meta-and-its-not-even-a-secret-anymore-ffd30738d603',
    cover: 'https://cdn-images-1.medium.com/max/1024/1*ULewJgthrOQkJFXfTODzRg.png',
    topics: ['Privacy', 'Secret Network'],
  },
  {
    date: '2024-12-23',
    title: 'Is Versatility a Weakness?',
    summary: "Why Sei Network's reach across DeFi, gaming, NFTs, supply chain and interoperability is a strength.",
    href: 'https://geeakpan.medium.com/is-versatility-a-weakness-f84d647cd226',
    cover: 'https://cdn-images-1.medium.com/max/719/0*4fqP6pj2rkEfkXnn',
    topics: ['Sei', 'Interoperability'],
  },
  {
    date: '2024-07-28',
    title: 'Blockchain innovation sparks a chain reaction',
    summary: 'How each blockchain innovation creates new problems, like the fragmentation of Bitcoin variants, and the case for cross-chain interoperability.',
    href: 'https://geeakpan.medium.com/over-the-years-ive-realized-and-agree-that-blockchain-innovation-sparks-a-chain-reaction-of-new-d4aebde85630',
    cover: 'https://cdn-images-1.medium.com/max/1024/1*ekUxLLWANmRgg9GGzu34fA.png',
    topics: ['Interoperability', 'Bitcoin'],
  },
]

export const substackPosts: Post[] = [
  {
    source: 'substack',
    date: '2026-10-27',
    title: 'When the worst thing ever happens to you while building',
    summary: 'Falling down while building is survivable. Keep getting back up, even after losses.',
    href: 'https://geeakpan.substack.com/p/when-the-worst-thing-ever-happens',
    cover: 'https://substackcdn.com/image/fetch/w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Febe7a08b-c43b-4b7b-8a4b-e830fd778dc1_4032x3024.jpeg',
    topics: ['Building'],
  },
  {
    source: 'substack',
    date: '2026-10-06',
    title: 'If building your business has you frustrated and exhausted, please give up',
    summary: 'A year of setbacks, from trading losses to closed startups, and the web series I wrote about the struggle.',
    href: 'https://geeakpan.substack.com/p/if-building-your-business-has-gotten',
    cover: 'https://substackcdn.com/image/fetch/w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F835125cc-62e2-4247-83db-c06a9d9dc3b0_3024x4032.jpeg',
    topics: ['Building', 'Founders'],
  },
  {
    source: 'substack',
    date: '2026-08-19',
    title: 'You now have four doors. Here\'s how to actually walk through them',
    summary: 'Build one income stream at a time (core skill, then AI, then sales, then trading) and protect your energy.',
    href: 'https://geeakpan.substack.com/p/you-now-have-four-doors-heres-how',
    cover: 'https://substackcdn.com/image/fetch/w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa0e97fef-8f13-4fed-aa81-5723091349ca_4032x3024.jpeg',
    topics: ['Income', 'Career'],
  },
  {
    source: 'substack',
    date: '2026-08-17',
    title: 'Let\'s talk about trading. Honestly. No hype',
    summary: 'Trading as a slow, disciplined skill, with money you can afford to lose, and no get-rich-quick promises.',
    href: 'https://geeakpan.substack.com/p/lets-talk-about-trading-honestly',
    cover: 'https://substackcdn.com/image/fetch/w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F529bc1d3-e060-4d05-b70b-e28038cc6396_3024x4032.jpeg',
    topics: ['Trading'],
  },
  {
    source: 'substack',
    date: '2026-08-12',
    title: 'If you can\'t sell, everything else is just a hobby',
    summary: 'Sales is the skill that turns every other skill into income, with practical selling principles.',
    href: 'https://geeakpan.substack.com/p/if-you-cant-sell-everything-else',
    cover: 'https://substackcdn.com/image/fetch/w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb3797b7b-064b-4f99-99bc-7f8999395ce5_4032x3024.jpeg',
    topics: ['Sales'],
  },
  {
    source: 'substack',
    date: '2026-08-10',
    title: 'The service nobody is selling yet (but everybody needs)',
    summary: 'Package AI setup and training for clients as a named service with a setup fee and a recurring fee.',
    href: 'https://geeakpan.substack.com/p/the-service-nobody-is-selling-yet',
    cover: 'https://substackcdn.com/image/fetch/w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2039a700-3525-4cd9-be9d-0f650146c05f_1600x1067.jpeg',
    topics: ['AI', 'Services'],
  },
  {
    source: 'substack',
    date: '2026-08-05',
    title: 'I stopped competing with AI. I started charging for it',
    summary: 'Use AI to deliver results faster, price by outcome rather than hours, and keep human judgment on the final work.',
    href: 'https://geeakpan.substack.com/p/i-stopped-competing-with-ai-i-started',
    cover: 'https://substackcdn.com/image/fetch/w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6a552a30-73b5-4307-be22-a2a85dc297b2_1920x2560.jpeg',
    topics: ['AI', 'Freelancing'],
  },
  {
    source: 'substack',
    date: '2026-08-03',
    title: 'Before you chase a new income, squeeze the one you already have',
    summary: 'Five ways to earn more from a skill you already have: sell it, teach it, productise it, audit with it, bundle it.',
    href: 'https://geeakpan.substack.com/p/before-you-chase-a-new-income-squeeze',
    cover: 'https://substackcdn.com/image/fetch/w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd9cb18c8-5ec9-4776-8b55-cd9d2360e616_2048x1366.jpeg',
    topics: ['Income'],
  },
  {
    source: 'substack',
    date: '2026-07-27',
    title: 'One income is one heartbeat away from zero',
    summary: 'Why freelancers should spread income across existing skills and AI services instead of one type of client.',
    href: 'https://geeakpan.substack.com/p/one-income-is-one-heartbeat-away',
    cover: 'https://substackcdn.com/image/fetch/w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F00732046-1cd7-453b-b6e8-efd6a4f81939_941x1672.png',
    topics: ['Income', 'Freelancing'],
  },
  {
    source: 'substack',
    date: '2026-01-29',
    title: 'World War IV',
    summary: 'AI is a competitive shift in every career. Use it daily to multiply what you produce.',
    href: 'https://geeakpan.substack.com/p/world-war-iv',
    cover: 'https://substackcdn.com/image/fetch/w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fec2b6db9-278e-4d2e-b2e2-5c7680280b12_4032x3024.jpeg',
    topics: ['AI', 'Career'],
  },
  {
    source: 'substack',
    date: '2026-01-21',
    title: 'I wish they told me this before I started',
    summary: 'What building something lasting really takes: it\'s slow, it tests conviction, it includes failure, and it needs people.',
    href: 'https://geeakpan.substack.com/p/i-wish-they-told-me-this-before-i',
    cover: 'https://substackcdn.com/image/fetch/w_800,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F49f4fbb3-5000-42a1-bbeb-0e81780f0c86_4032x3024.jpeg',
    topics: ['Building'],
  },
]

/** Every post from both outlets, newest first */
export const posts: Post[] = [...mediumPosts, ...substackPosts].sort((a, b) => b.date.localeCompare(a.date))
