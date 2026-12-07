import { href } from '../data/seo'
import { profile } from '../data/content'
import { roles } from '../data/roles'
import { photos } from '../data/photos'
import { Contact } from './Contact'
import { PhotoFigure } from './PhotoFigure'
import { Stats } from './Stats'
import { Books } from './Books'
import { MemoriesTeaser } from './Memories'
import { LatestWriting } from './Writing'

export function Overview() {
  const { current } = profile
  return (
    <>
      <div className="hero">
        <h1>
          {profile.first} <span>{profile.last}</span>
        </h1>
        <div className="hero__grid">
          <div>
            <p>{profile.headline}</p>
            <p>
              {current.before}
              <a href={current.link.href}>{current.link.label}</a>
              {current.after}
            </p>
            <div className="avail">
              <i aria-hidden="true" />
              {profile.availability}
            </div>
            <Contact />
          </div>
          <PhotoFigure photo={photos.deskSmile} eager />
        </div>
        <Stats stats={profile.facts} />
      </div>

      <div className="strip" aria-label="Photos">
        {[photos.innovateSpeaking, photos.stageAudience, photos.radio].map((p) => (
          <PhotoFigure key={p.src} photo={p} />
        ))}
      </div>

      <section id="roles">
        <div className="sec-head">
          <h2>What I do</h2>
          <small>{roles.length} roles · pick one</small>
        </div>
        <div className="role-grid">
          {roles.map((r, i) => (
            <a key={r.id} className="role-card" href={href(r.id)}>
              <span className="role-card__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{r.title}</h3>
              <p>{r.summary}</p>
              <span className="role-card__stat">
                <b>{r.stats[0].value}</b> {r.stats[0].label}
              </span>
              <span className="role-card__go">View portfolio →</span>
            </a>
          ))}
        </div>
      </section>

      <MemoriesTeaser />
      <LatestWriting />
      <Books limit={4} />
    </>
  )
}
