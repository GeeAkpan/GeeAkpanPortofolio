import { useEffect, useRef, useState } from 'react'
import type { GameInfo } from '../data/games'
import { SITE_URL } from '../data/seo'

/** The banner for one score, with ways to post it. The picture is made by api/score.ts. */
export function ShareScore({ game, score, onClose }: { game: GameInfo; score: number; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null)
  const [banner, setBanner] = useState<{ url: string; file: File } | null>(null)
  const [failed, setFailed] = useState(false)
  const link = `${SITE_URL}/s/${game.id}/${score}/`
  const text = `I scored ${score} on ${game.name} on @GeeAkpan's website. Can you beat me?`

  useEffect(() => box.current?.showModal(), [])
  useEffect(() => {
    // Fetched ahead of the tap: phones only allow sharing right after one.
    const stop = new AbortController()
    let url = ''
    fetch(`/api/score/?game=${game.id}&score=${score}`, { signal: stop.signal })
      .then(async (r) => {
        if (!r.ok || !r.headers.get('content-type')?.startsWith('image/')) throw new Error('No banner')
        const file = new File([await r.blob()], `${game.id}-score-${score}.png`, { type: 'image/png' })
        if (stop.signal.aborted) return
        url = URL.createObjectURL(file)
        setBanner({ url, file })
      })
      .catch(() => !stop.signal.aborted && setFailed(true))
    return () => {
      stop.abort()
      if (url) URL.revokeObjectURL(url)
    }
  }, [game.id, score])

  const canShare = banner && navigator.canShare?.({ files: [banner.file] }) && window.matchMedia('(hover: none)').matches
  return (
    <dialog className="sb" ref={box} aria-label="Share your score" onClose={onClose} onClick={(e) => e.target === e.currentTarget && box.current?.close()}>
      <div>
        <div className="sb__top">
          <h2>Share your score</h2>
          <button type="button" className="btn btn--soft" aria-label="Close" onClick={() => box.current?.close()}>
            ×
          </button>
        </div>
        <div className="sb__pic" style={{ background: `var(--${game.colour})` }}>
          {banner ? <img src={banner.url} width="1200" height="630" alt={`Banner: ${score} on ${game.name}, with the address geeakpan.co/games`} /> : <p role="status">{failed ? 'The banner could not load. You can still post your score.' : 'Making your banner'}</p>}
        </div>
        <div className="sb__go">
          <a className="btn btn--ink" target="_blank" rel="noopener" href={`https://x.com/intent/post?${new URLSearchParams({ text, url: link })}`}>
            Post on X
          </a>
          {canShare && (
            <button type="button" className="btn btn--soft" onClick={() => void navigator.share({ files: [banner.file], text: `${text} ${link}` }).catch(() => {})}>
              Share banner
            </button>
          )}
          {banner && (
            <a className="btn btn--soft" href={banner.url} download={banner.file.name}>
              Save banner
            </a>
          )}
        </div>
      </div>
    </dialog>
  )
}
