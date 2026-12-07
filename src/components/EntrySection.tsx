import { useMemo, useState } from 'react'
import type { Entry, Section } from '../data/content'
import { shots } from '../data/shots'

/** Screenshot in a browser-style frame. Links to the live site when there is one. */
function Shot({ item }: { item: Entry }) {
  const img = (
    <figure className="shot">
      <div className="shot__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{item.link?.label ?? item.name}</span>
      </div>
      <img src={shots[item.shot!]} alt={`Screenshot of ${item.name}`} loading="lazy" decoding="async" />
    </figure>
  )
  return item.link ? (
    <a className="shot__link" href={item.link.href} tabIndex={-1} aria-hidden="true">
      {img}
    </a>
  ) : (
    img
  )
}

function EntryRow({ item, activeTag, onTag }: { item: Entry; activeTag: string | null; onTag?: (t: string) => void }) {
  return (
    <article className={item.shot ? 'row row--shot' : 'row'}>
      <div className="row__when">{item.when}</div>
      {item.shot && <Shot item={item} />}
      <div>
        <h3>
          {item.name}
          {item.role && <em>{item.role}</em>}
          {item.link && (
            <a className="ext" href={item.link.href}>
              {item.link.label} ↗
            </a>
          )}
        </h3>
        <p>{item.text}</p>
        {item.bullets && (
          <ul>
            {item.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {item.tags && item.tags.length > 0 && (
          <div className="tags">
            {item.tags.map((t) =>
              onTag ? (
                <button
                  key={t}
                  type="button"
                  className={t === activeTag ? 'tag is-active' : 'tag'}
                  aria-pressed={t === activeTag}
                  onClick={() => onTag(t)}
                >
                  {t}
                </button>
              ) : (
                <span key={t} className="tag">
                  {t}
                </span>
              ),
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export function EntrySection({ section }: { section: Section }) {
  const [expanded, setExpanded] = useState(false)
  const [tag, setTag] = useState<string | null>(null)

  const filtered = useMemo(
    () => (tag ? section.items.filter((i) => i.tags?.includes(tag)) : section.items),
    [section.items, tag],
  )
  const total = section.items.length
  const visible = tag || expanded ? filtered : filtered.slice(0, section.show)
  const onTag = section.filterable ? (t: string) => setTag((cur) => (cur === t ? null : t)) : undefined

  return (
    <section id={section.id}>
      <div className="sec-head">
        <h2>{section.title}</h2>
        <small>
          {tag
            ? `${filtered.length} of ${total} use ${tag}`
            : `${total} ${section.noun}${total > section.show && !expanded ? `, ${section.show} shown` : ''}`}
        </small>
      </div>
      {section.intro && <p className="intro">{section.intro}</p>}
      {tag && (
        <button type="button" className="clear" onClick={() => setTag(null)}>
          Clear filter: {tag} ×
        </button>
      )}
      {visible.map((item) => (
        <EntryRow key={item.name} item={item} activeTag={tag} onTag={onTag} />
      ))}
      {!tag && total > section.show && (
        <button type="button" className="more" aria-expanded={expanded} onClick={() => setExpanded((e) => !e)}>
          {expanded ? 'Show fewer' : `Show all ${total}`}
        </button>
      )}
    </section>
  )
}
