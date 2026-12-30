import { useEffect, useState } from 'react'
import { profile } from '../data/content'
import { cancelCall, findCall, type Found } from '../data/calls'

/** Shown for the "Cancel this call" link in the confirmation email: /book/?cancel=... */
export function CancelCall({ id, onDone }: { id: string; onDone: () => void }) {
  const [call, setCall] = useState<Found | null>(null)
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    findCall(id).then(setCall, () => setFailed(true))
  }, [id])

  const when = call && new Date(call.start).toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })
  const cancelled = call?.status === 'cancelled'
  return (
    <div className="hero hero--role">
      <h1 className="role-title" tabIndex={-1} data-page-title="">
        {cancelled ? 'Call cancelled' : 'Cancel your call?'}
      </h1>
      <p role="status">
        {failed ? (
          <>
            That did not work. Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a> and I'll sort it out.
          </>
        ) : !call ? (
          'Finding your call'
        ) : call.past ? (
          `This call was on ${when}, so it can't be cancelled.`
        ) : (
          when
        )}
      </p>
      <div className="picked">
        {call && !cancelled && !call.past && (
          <button
            type="button"
            className="btn btn--ink"
            aria-disabled={busy}
            onClick={() => {
              if (busy) return
              setBusy(true)
              cancelCall(id).then(setCall, () => setFailed(true)).finally(() => setBusy(false))
            }}
          >
            {busy ? 'Cancelling' : 'Cancel this call'}
          </button>
        )}
        <button type="button" className="btn btn--soft" onClick={onDone}>
          {cancelled || call?.past ? 'Book another call' : 'Keep it'}
        </button>
      </div>
    </div>
  )
}
