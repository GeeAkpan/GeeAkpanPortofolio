import { href } from '../data/seo'
import { books } from '../data/books'
import { BookCover } from '../components/Books'

/** The first four books, on the engineering yellow. */
export function Shelf() {
  return (
    <section className="shelf" id="books">
      <div className="wrap">
        <h2 data-rise="">Books</h2>
        <div className="shelf__row">
          {books.slice(0, 4).map((b) => (
            <a key={b.href} href={b.href} data-rise="">
              <BookCover book={b} />
              <b>{b.title}</b>
              <span>{b.subtitle ?? b.summary}</span>
            </a>
          ))}
        </div>
        <a className="home__more" href={href('writing')}>
          All {books.length} books
        </a>
      </div>
    </section>
  )
}
