import { memo, useEffect, useRef, type CSSProperties } from 'react'
import { kits } from '../data/home'
import { toolLogos } from '../data/toolLogos'
import { mountFolders } from './folders'

/** One folder of tools per skill. Edit the lists in data/home.ts. */
export const Tools = memo(function Tools() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => mountFolders(root.current!), [])
  return (
    <section className="wrap kits" id="tools" ref={root}>
      <h2 data-rise="">Tools I use</h2>
      <div className="folders">
        {kits.map((k) => (
          <button key={k.role} type="button" className={k.wide ? 'folder folder--wide' : 'folder'} style={{ '--c': `var(--${k.role})` } as CSSProperties} aria-expanded="false">
            <span className="folder__back" />
            {k.logos.map((l, i) => {
              const logo = toolLogos[l]
              return (
                <span key={l} className="tile" aria-hidden="true" style={{ '--i': i, '--k': i - (k.logos.length - 1) / 2, '--b': logo.hex } as CSSProperties}>
                  <b>
                    <svg viewBox="0 0 24 24">
                      <path d={logo.d} />
                    </svg>
                  </b>
                  <em>{logo.name}</em>
                </span>
              )
            })}
            <span className="folder__front">
              <strong>{k.title}</strong>
              <span className="folder__chips">
                {[...k.logos.map((l) => toolLogos[l].name), ...k.more].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
})
