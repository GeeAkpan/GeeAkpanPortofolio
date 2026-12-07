import { href } from '../data/seo'
import { profile } from '../data/content'
import { roles } from '../data/roles'
import { useTheme } from '../hooks/useTheme'

export function Header({ route }: { route: string }) {
  const { theme, toggle } = useTheme()
  return (
    <header className="top">
      <div className="wrap top__inner">
        <a className="brand" href={href('overview')}>
          {profile.first} {profile.last}
        </a>
        <nav aria-label="Roles">
          {roles.map((r) => (
            <a key={r.id} href={href(r.id)} aria-current={route === r.id ? 'page' : undefined}>
              {r.nav}
            </a>
          ))}
          <a href={href('writing')} aria-current={route === 'writing' ? 'page' : undefined}>
            Writing
          </a>
          <a href={href('memories')} aria-current={route === 'memories' ? 'page' : undefined}>
            Memories
          </a>
        </nav>
        <a className="cta cta--sm" href={href('book')} aria-current={route === 'book' ? 'page' : undefined}>
          Book a call
        </a>
        <button
          type="button"
          className="theme"
          onClick={toggle}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </div>
      <nav className="roles-mobile wrap" aria-label="Roles">
        {roles.map((r) => (
          <a key={r.id} href={href(r.id)} aria-current={route === r.id ? 'page' : undefined}>
            {r.nav}
          </a>
        ))}
        <a href={href('writing')} aria-current={route === 'writing' ? 'page' : undefined}>
          Writing
        </a>
        <a href={href('memories')} aria-current={route === 'memories' ? 'page' : undefined}>
          Memories
        </a>
      </nav>
    </header>
  )
}
