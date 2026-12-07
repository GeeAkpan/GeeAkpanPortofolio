import { href } from '../data/seo'
import { profile } from '../data/content'

export function Contact() {
  return (
    <div className="links">
      <a className="cta" href={href('book')}>
        Book a call
      </a>
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      {profile.links.map((l) => (
        <a key={l.href} href={l.href}>
          {l.label}
        </a>
      ))}
    </div>
  )
}
