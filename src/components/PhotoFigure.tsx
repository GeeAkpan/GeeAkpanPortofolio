import type { Photo } from '../data/photos'

export function PhotoFigure({ photo, eager }: { photo: Photo; eager?: boolean }) {
  return (
    <figure className="photo">
      <img src={photo.src} alt={photo.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  )
}
