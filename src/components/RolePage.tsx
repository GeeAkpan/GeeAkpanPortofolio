import type { CSSProperties } from 'react'
import { href } from '../data/seo'
import type { Role } from '../data/roles'
import { stack } from '../data/content'
import { highlights, type RoleId } from '../data/home'
import { Contact } from './Contact'
import { EntrySection } from './EntrySection'
import { Logo } from './Logo'
import { RoleArt } from './RoleArt'
import { Stats } from './Stats'

function ToolGroups({ groups, title }: { groups: Record<string, string[]>; title: string }) {
  return (
    <section>
      <div className="sec-head">
        <h2>{title}</h2>
      </div>
      <div className="stack">
        {Object.entries(groups).map(([group, items]) => (
          <div key={group}>
            <h3>{group}</h3>
            <div className="tags">
              {items.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function RolePage({ role }: { role: Role }) {
  const top = highlights[role.id as RoleId]
  return (
    <>
      <div className="rp" style={{ '--c': `var(--${role.id})` } as CSSProperties}>
        <div>
          <a className="rp__back" href={href('overview')} data-back="">
            ← All roles
          </a>
          <h1 tabIndex={-1} data-page-title="">
            {role.title}
          </h1>
          {role.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <span className="num">{top.value}</span>
          <small>{top.label}</small>
        </div>
        <RoleArt role={role.id as RoleId} />
      </div>
      <Stats stats={role.stats.filter((s) => s.value !== top.value)} />
      <Contact />

      {role.orgs && (
        <section>
          <div className="sec-head">
            <h2>Ecosystems I've worked with</h2>
          </div>
          <div className="logos">
            {role.orgs.map((o) => (
              <a key={o.name} href={o.href} className="logo-tile" aria-label={o.name}>
                {o.logo ? <Logo name={o.logo} /> : <span>{o.name}</span>}
              </a>
            ))}
          </div>
        </section>
      )}

      {role.capabilities && (
        <section>
          <div className="sec-head">
            <h2>What I bring</h2>
          </div>
          <div className="caps">
            {role.capabilities.map((c) => (
              <div key={c.title} className="cap">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <ul>
                  {c.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {role.sections.map((s) => (
        <EntrySection key={s.id} section={s} />
      ))}

      {role.quotes && (
        <section>
          <div className="sec-head">
            <h2>What people say</h2>
          </div>
          <div className="quotes">
            {role.quotes.map((q) => (
              <figure key={q.by}>
                <blockquote>{q.text}</blockquote>
                <figcaption>{q.by}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {role.tools && <ToolGroups groups={role.tools} title="Tools" />}
      {role.id === 'engineering' && <ToolGroups groups={stack} title="Stack" />}

      <section className="next">
        <div className="sec-head">
          <h2>Other roles</h2>
        </div>
        <p className="intro">
          <a href={href('overview')} data-back="">See all roles →</a>
        </p>
      </section>
    </>
  )
}
