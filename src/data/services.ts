// What people can add to a call on the Book page. Each one matches work shown on that role's page.
export type Service = { id: string; name: string; text: string; role: 'growth' | 'product' | 'community' | 'devrel' | 'engineering'; area: string }

export const services: Service[] = [
  { id: 'growth-strategy', role: 'growth', area: 'Growth', name: 'Growth strategy', text: 'Go-to-market plan, channels and targets' },
  { id: 'paid-ads', role: 'growth', area: 'Growth', name: 'Paid ads', text: 'Meta Ads and Google Ads' },
  { id: 'lifecycle', role: 'growth', area: 'Growth', name: 'CRM and email', text: 'HubSpot, Mailchimp and automation' },
  { id: 'cro', role: 'growth', area: 'Growth', name: 'Conversion', text: 'Landing pages, tests and tracking' },
  { id: 'product', role: 'product', area: 'Product', name: 'Product management', text: 'From discovery and specs to release' },
  { id: 'community', role: 'community', area: 'Community', name: 'Community', text: 'Discord and Telegram, set up and run' },
  { id: 'events', role: 'community', area: 'Community', name: 'Events', text: 'Hosting, speaking and programmes' },
  { id: 'workshops', role: 'devrel', area: 'DevRel', name: 'Developer workshops', text: 'Training and onboarding for developers' },
  { id: 'content', role: 'devrel', area: 'DevRel', name: 'Technical content', text: 'Articles, guides and tutorials' },
  { id: 'website', role: 'engineering', area: 'Engineering', name: 'Website or web app', text: 'React, Next.js and TypeScript' },
  { id: 'contracts', role: 'engineering', area: 'Engineering', name: 'Smart contracts', text: 'Solidity, with Hardhat and Foundry' },
  { id: 'bot', role: 'engineering', area: 'Engineering', name: 'Telegram bot', text: 'Community, trading and alert bots' },
]
