// Official logos, copied from each organisation's website. Wordmarks use currentColor so they follow the theme.
import alchemy from '../assets/logos/alchemy.svg?raw'
import avalanche from '../assets/logos/avalanche.svg?raw'
import lisk from '../assets/logos/lisk.svg?raw'
import sonic from '../assets/logos/sonic.svg?raw'

const svgs = { alchemy, avalanche, lisk, sonic }

export function Logo({ name }: { name: keyof typeof svgs }) {
  return <span className="logo" dangerouslySetInnerHTML={{ __html: svgs[name] }} />
}
