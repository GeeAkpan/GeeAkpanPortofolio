import { href } from '../data/seo'
import { useState } from 'react'
import { books, storeNames, type Book } from '../data/books'

function BookCover({ book }: { book: Book }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={book.landscape ? 'book__cover book__cover--contain' : 'book__cover'}>
      {failed ? (
        <span className="book__fallback">{book.title}</span>
      ) : (
        <img src={book.cover} alt={`Cover of ${book.title}`} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      )}
      {book.badge && <span className="book__badge">{book.badge}</span>}
    </div>
  )
}

/** Grid of books. `limit` shows only the first few (used on the home page). */
export function Books({ limit }: { limit?: number }) {
  const list = limit ? books.slice(0, limit) : books
  return (
    <section id="books">
      <div className="sec-head">
        <h2>Books</h2>
        <small>{limit && books.length > limit ? <a href={href('writing')}>All {books.length} books →</a> : `${books.length} books`}</small>
      </div>
      <p className="intro">Practical guides for people building careers in tech and freelancing.</p>
      <div className="books">
        {list.map((b) => (
          <a key={b.href} className="book" href={b.href}>
            <BookCover book={b} />
            <h3>{b.title}</h3>
            {b.subtitle && <p className="book__sub">{b.subtitle}</p>}
            {!limit && <p>{b.summary}</p>}
            <span className="book__go">Get it on {storeNames[b.store]} ↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}
