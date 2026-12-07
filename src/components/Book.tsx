import { profile } from '../data/content'
import { useTheme } from '../hooks/useTheme'

/** #book: Cal.com calendar embedded in the page. Cal.com sends the email alert and blocks slots that are taken. */
export function BookPage() {
  const { theme } = useTheme()
  const { url, hours, length } = profile.booking
  const src = `${url}?embed=true&layout=month_view&theme=${theme === 'dark' ? 'dark' : 'light'}`
  return (
    <>
      <div className="hero hero--role">
        <p className="eyebrow">Book a call</p>
        <h1 className="role-title">Let's talk</h1>
        <p>Pick a time that works for you. You'll get a confirmation email with the meeting link, and I'll be notified straight away.</p>
      </div>
      <section>
        <ul className="book-facts">
          <li>{hours}</li>
          <li>{length} per call</li>
          <li>Times shown in your time zone</li>
        </ul>
        <iframe className="cal-frame" src={src} title="Book a call with Godswill" loading="lazy" />
        <p className="book-fallback">
          Calendar not loading? <a href={url}>Open the booking page</a> or email <a href={`mailto:${profile.email}`}>{profile.email}</a>.
        </p>
      </section>
    </>
  )
}
