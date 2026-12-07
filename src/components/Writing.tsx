import { href } from '../data/seo'
import { useState } from 'react'
import { mediumPosts, outlets, posts, substackPosts, type Post } from '../data/writing'
import { Books } from './Books'
import { Contact } from './Contact'

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const formatDate = (d: string) => fmt.format(new Date(`${d}T00:00:00Z`))

/** Cover image from Medium or Substack. If it can't load (offline, or a host that blocks outside images), shows a placeholder instead. */
function Cover({ post }: { post: Post }) {
  const [failed, setFailed] = useState(!post.cover)
  if (failed) {
    return (
      <div className="cover cover--empty" aria-hidden="true">
        <span>{post.topics[0]}</span>
      </div>
    )
  }
  return (
    <div className="cover">
      <img src={post.cover} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
    </div>
  )
}

function SourceLabel({ post }: { post: Post }) {
  return <span className="post__src">{outlets[post.source ?? 'medium'].name}</span>
}

export function PostList({ items }: { items: Post[] }) {
  return (
    <div className="posts">
      {items.map((p) => (
        <a key={p.href} className="post" href={p.href}>
          <Cover post={p} />
          <div>
            <time dateTime={p.date}>{formatDate(p.date)}</time>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <div className="tags">
              {p.topics.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </a>
      ))}
    </div>
  )
}

/** Three newest posts across Medium and Substack, for the home page */
export function LatestWriting() {
  return (
    <section id="latest-writing">
      <div className="sec-head">
        <h2>Latest writing</h2>
        <small>
          <a href={href('writing')}>All {posts.length} posts →</a>
        </small>
      </div>
      <div className="post-cards">
        {posts.slice(0, 3).map((p) => (
          <a key={p.href} className="post-card" href={p.href}>
            <Cover post={p} />
            <time dateTime={p.date}>
              {formatDate(p.date)} · <SourceLabel post={p} />
            </time>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

function OutletSection({ source, items }: { source: 'medium' | 'substack'; items: Post[] }) {
  const o = outlets[source]
  return (
    <section id={`writing-${source}`}>
      <div className="sec-head">
        <h2>{o.name}</h2>
        <small>
          {items.length} posts · <a href={o.href}>open {o.name} ↗</a>
        </small>
      </div>
      <p className="intro">{o.about}</p>
      <PostList items={items} />
    </section>
  )
}

/** Full page at #writing */
export function WritingPage() {
  return (
    <>
      <div className="hero hero--role">
        <p className="eyebrow">Writing</p>
        <h1 className="role-title">Writing & Books</h1>
        <p>
          On Medium I write about product, growth and technology, including Web3: what works, what doesn't, and lessons from things I've built. On Substack I write for
          builders and freelancers about AI, sales, income and keeping going.
        </p>
        <p>I've also written seven practical books and guides for people building careers in tech and freelancing.</p>
        <div className="links">
          <a href="#books">See my books</a>
          <a href={outlets.medium.href}>Read on Medium</a>
          <a href={outlets.substack.href}>Subscribe on Substack</a>
        </div>
      </div>
      <OutletSection source="medium" items={mediumPosts} />
      <OutletSection source="substack" items={substackPosts} />
      <Books />
      <section>
        <div className="sec-head">
          <h2>Get in touch</h2>
        </div>
        <Contact />
      </section>
    </>
  )
}
