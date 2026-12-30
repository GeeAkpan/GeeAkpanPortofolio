import { href } from '../data/seo'
import { outlets, posts } from '../data/writing'
import { formatDate } from '../components/Writing'

/** Three newest posts across Medium and Substack. */
export function Latest() {
  return (
    <section className="wrap" id="writing">
      <h2 data-rise="">Latest writing</h2>
      <div className="latest">
        {posts.slice(0, 3).map((p) => (
          <a key={p.href} href={p.href} data-rise="">
            <span>
              {formatDate(p.date)}, {outlets[p.source ?? 'medium'].name}
            </span>
            <b>{p.title}</b>
            <span>{p.summary}</span>
          </a>
        ))}
      </div>
      <a className="home__more" href={href('writing')}>
        All {posts.length} posts
      </a>
    </section>
  )
}
