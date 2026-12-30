import { useRef, useState } from 'react'
import { profile } from '../data/content'

/** Copies the email address and says so in place. If copying is blocked, selects the address instead. */
export function MailButton() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  const text = useRef<HTMLElement>(null)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      if (text.current) getSelection()?.selectAllChildren(text.current)
      return
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1800)
  }
  return (
    <>
      <button type="button" className={copied ? 'btn btn--soft mail is-copied' : 'btn btn--soft mail'} onClick={copy} title="Copy email address">
        <span>
          <i ref={text}>{profile.email}</i>
          <i aria-hidden="true">Email copied ✓</i>
        </span>
      </button>
      <span className="sr" role="status">
        {copied ? 'Email address copied' : ''}
      </span>
    </>
  )
}
