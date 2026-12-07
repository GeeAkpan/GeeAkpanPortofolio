import { href } from '../data/seo'
import type { Role } from '../data/roles'
import { stack } from '../data/content'
import { Contact } from './Contact'
import { EntrySection } from './EntrySection'
import { Logo } from './Logo'
import { PhotoFigure } from './PhotoFigure'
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
  return (
    <>
      <div className="hero hero--role">
        <div className="hero__grid">
          <div>
            <p className="eyebrow">Portfolio · {role.nav}</p>
            <h1 className="role-title">{role.title}</h1>
            {role.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Contact />
          </div>
          <PhotoFigure photo={role.photo} eager />
        </div>
        <Stats stats={role.stats} />
      </div>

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
          <a href={href('overview')}>See all roles →</a>
        </p>
      </section>
    </>
  )
}
