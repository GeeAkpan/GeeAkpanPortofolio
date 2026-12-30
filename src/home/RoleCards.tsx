import type { CSSProperties } from 'react'
import { href } from '../data/seo'
import { roles } from '../data/roles'
import { highlights, type RoleId } from '../data/home'
import { RoleArt } from '../components/RoleArt'

const shape: Record<string, string> = { product: 'rc--wide', community: 'rc--wide', engineering: 'rc--full' }

/** One card per role. useRoute.ts grows the clicked card into its page. */
export function RoleCards() {
  return (
    <section className="wrap" id="roles">
      <h2 data-rise="">What I do</h2>
      <div className="rcs">
        {roles.map((r) => {
          const id = r.id as RoleId
          return (
            <a key={id} id={`card-${id}`} className={`rc rc--${id} ${shape[id] ?? ''}`} href={href(id)} style={{ '--c': `var(--${id})` } as CSSProperties} data-rise="">
              <div className="rc__say">
                <h3>{r.title}</h3>
                <span className="num">{highlights[id].value}</span>
                <small>{highlights[id].label}</small>
              </div>
              <RoleArt role={id} />
              <span className="rc__arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>
          )
        })}
      </div>
    </section>
  )
}
