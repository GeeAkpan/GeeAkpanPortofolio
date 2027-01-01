import hall from '../assets/memories/masterclass-1.jpg'
import { href } from '../data/seo'

/** Invites organisers to book him to speak. */
export function Stage() {
  return (
    <section className="wrap stg" id="speaking">
      <div className="stg__in" data-rise="">
        <img src={hall} width="1400" height="933" alt="Godswill on stage in front of a full two-level hall at the Growth Masterclass in Uyo" loading="lazy" decoding="async" />
        <div>
          <h2>Put me on your stage</h2>
          <p>Keynotes, workshops, panels and hosting, on product, growth, community and careers in tech. Faith events too.</p>
          <a className="btn" href={href('speaking')}>
            Book me to speak
          </a>
        </div>
      </div>
    </section>
  )
}
