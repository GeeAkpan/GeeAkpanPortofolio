import { href } from '../data/seo'
import { useEffect, useState } from 'react'
import { memories, type Memory } from '../data/memories'
import { Contact } from './Contact'

type Open = { memory: Memory; index: number } | null

/** Full-screen photo viewer. Arrow keys move between photos of the same event, Escape closes. */
function Lightbox({ open, onClose, onMove }: { open: NonNullable<Open>; onClose: () => void; onMove: (d: number) => void }) {
  const { memory, index } = open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onMove])
  const many = memory.photos.length > 1
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={memory.title} onClick={onClose}>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={memory.photos[index]} alt={`${memory.title}, photo ${index + 1} of ${memory.photos.length}`} />
        <figcaption>
          <span className="lightbox__title">
            <b>{memory.title}</b> · {memory.place}
          </span>
          {many && (
            <span>
              {index + 1} / {memory.photos.length}
            </span>
          )}
        </figcaption>
      </figure>
      {many && (
        <>
          <button type="button" className="lightbox__nav lightbox__nav--prev" aria-label="Previous photo" onClick={(e) => (e.stopPropagation(), onMove(-1))}>
            ‹
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--next" aria-label="Next photo" onClick={(e) => (e.stopPropagation(), onMove(1))}>
            ›
          </button>
        </>
      )}
      <button type="button" className="lightbox__close" aria-label="Close" onClick={onClose}>
        ×
      </button>
    </div>
  )
}

function MemoryCard({ memory, onOpen }: { memory: Memory; onOpen: (i: number) => void }) {
  const [cover, ...rest] = memory.photos
  return (
    <article className="memory">
      <button type="button" className="memory__cover" onClick={() => onOpen(0)} aria-label={`View photos from ${memory.title}`}>
        <img src={cover} alt={`Godswill Akpan speaking at ${memory.title}, ${memory.place}`} loading="lazy" decoding="async" />
        <span className="memory__kind">{memory.kind}</span>
        {memory.photos.length > 1 && <span className="memory__count">{memory.photos.length} photos</span>}
      </button>
      {rest.length > 0 && (
        <div className="memory__thumbs">
          {rest.slice(0, 3).map((src, i) => (
            <button key={src} type="button" onClick={() => onOpen(i + 1)} aria-label={`View photo ${i + 2} from ${memory.title}`}>
              <img src={src} alt={`${memory.title}, photo ${i + 2}`} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
      <h3>{memory.title}</h3>
      <p className="memory__place">{memory.place}</p>
      <p>{memory.text}</p>
    </article>
  )
}

function useLightbox() {
  const [open, setOpen] = useState<Open>(null)
  const move = (d: number) =>
    setOpen((o) => (o ? { ...o, index: (o.index + d + o.memory.photos.length) % o.memory.photos.length } : o))
  return { open, setOpen, move }
}

export function MemoryGrid({ limit }: { limit?: number }) {
  const { open, setOpen, move } = useLightbox()
  const list = limit ? memories.slice(0, limit) : memories
  return (
    <>
      <div className="memories">
        {list.map((m) => (
          <MemoryCard key={m.id} memory={m} onOpen={(index) => setOpen({ memory: m, index })} />
        ))}
      </div>
      {open && <Lightbox open={open} onClose={() => setOpen(null)} onMove={move} />}
    </>
  )
}

/** Short block for the home page */
export function MemoriesTeaser() {
  return (
    <section id="memories-teaser">
      <div className="sec-head">
        <h2>Memories</h2>
        <small>
          <a href={href('memories')}>All {memories.length} events →</a>
        </small>
      </div>
      <p className="intro">Stages, studios and classrooms where I've spoken.</p>
      <MemoryGrid limit={3} />
    </section>
  )
}

/** Full page at #memories */
export function MemoriesPage() {
  return (
    <>
      <div className="hero hero--role">
        <p className="eyebrow">Memories</p>
        <h1 className="role-title">Speaking engagements</h1>
        <p>
          Keynotes, workshops, meetups, radio and podcasts: places I've spoken about product, growth, building and careers in tech, including Web3. Click any photo to see
          it full size.
        </p>
        <Contact />
      </div>
      <section>
        <div className="sec-head">
          <h2>Speaking engagements</h2>
          <small>{memories.length} events</small>
        </div>
        <MemoryGrid />
      </section>
    </>
  )
}
