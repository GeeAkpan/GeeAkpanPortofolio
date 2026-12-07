// Books and guides. Sold on the Mypluggg store where listed there, otherwise on Selar.
export type Store = 'mypluggg' | 'selar'

export const storeNames: Record<Store, string> = { mypluggg: 'Mypluggg', selar: 'Selar' }

export type Book = {
  store: Store
  title: string
  subtitle?: string
  summary: string
  href: string
  cover: string
  /** Cover is landscape: show it whole instead of cropping to book shape */
  landscape?: boolean
  badge?: string
}

const mp = (file: string) =>
  `https://pknjswjvimoswftnworg.supabase.co/storage/v1/object/public/product-media/47e7c10f-6ab4-490b-b03c-9de1e4fa1a9d/${file}`
const img = (file: string) => `https://files.selar.co/product-images/2026/products/godswill-akpan2317715/${file}`

export const books: Book[] = [
  {
    store: 'mypluggg',
    title: 'UNSORTED',
    subtitle: 'How to Find Your Place in Tech Without Going Crazy',
    summary: 'Find where you fit in tech when work feels confusing or exhausting: the five worlds of tech, burnout, how AI is changing work, and a 30-day plan.',
    href: 'https://www.mypluggg.xyz/store/21',
    cover: img('unsorted-how-to-find-your-selar.com-69705eb118ee6.jpeg'),
    landscape: true,
  },
  {
    store: 'mypluggg',
    title: 'The Cold Email Playbook for Freelancers',
    summary: 'A 10-chapter system: prospect lists, research, email anatomy, five templates, follow-ups, SPF/DKIM/DMARC setup and a 30-day plan.',
    href: 'https://www.mypluggg.xyz/store/23',
    cover: mp('c1120b01-d72f-4530-9c35-846688ebd20a.png'),
  },
  {
    store: 'mypluggg',
    title: 'How to Get Clients on Upwork in 30 Days',
    summary: 'Search ranking, profile setup, proposals, first reviews and a day-by-day plan, from seven years of winning work on Upwork.',
    href: 'https://www.mypluggg.xyz/store/22',
    cover: mp('7ba880f1-7450-4033-afbc-a757a82b768a.png'),
  },
  {
    store: 'mypluggg',
    title: 'How to Use Twitter/X to Get Freelance Clients',
    summary: 'Profile setup, content strategy, a 30-minute daily routine, client search terms and the reply-then-DM approach.',
    href: 'https://www.mypluggg.xyz/store/24',
    cover: mp('5ccfb900-4f1b-4472-826e-4dbcd35329f5.png'),
  },
  {
    store: 'selar',
    title: "A Beginner's Guide to Building AI Agents",
    subtitle: 'From zero to your first working agent, no experience needed',
    summary: 'How agents work, common design patterns, giving agents tools, and testing and improving them. Written for readers with no coding background.',
    href: 'https://selar.com/hz54g77v77',
    cover: img('a-beginner-s-guide-to-bui-selar.com-69cbb0c971cee.png'),
  },
  {
    store: 'selar',
    title: 'The Freelancers Hack Complete Pack',
    summary: 'All four freelancer guides in one bundle: cold email, raising your rates, Upwork in 30 days, and finding clients on Twitter/X.',
    href: 'https://selar.com/771s547758',
    cover: img('the-freelancers-hack-comp-selar.com-6a68f63977218.png'),
    badge: 'Bundle of 4',
  },
  {
    store: 'selar',
    title: 'How to Raise Your Rates Without Losing Clients',
    summary: 'Work out a fair rate, move to project pricing, tell existing clients, handle objections, and follow a 90-day plan.',
    href: 'https://selar.com/7295348t6r',
    cover: img('how-to-raise-your-rates-w-selar.com-6a56d904efc2c.png'),
  },
]
