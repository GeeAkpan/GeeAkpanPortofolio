import { useEffect, useEffectEvent, useState } from 'react'
import { ANSWERS, isWord } from '../../games/words'
import type { PlayProps } from './Match'

type Mark = 'yes' | 'near' | 'no'
const SAID: Record<Mark, string> = { yes: 'right place', near: 'wrong place', no: 'not in the word' }
function mark(guess: string, answer: string): Mark[] {
  const spare = [...answer]
  const out: Mark[] = [...guess].map((l, i) => {
    if (answer[i] !== l) return 'no'
    spare[i] = ''
    return 'yes'
  })
  return out.map((m, i) => {
    const at = m === 'yes' ? -1 : spare.indexOf(guess[i])
    if (at < 0) return m
    spare[at] = ''
    return 'near'
  })
}
const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']

export default function GuessWord({ tell, done }: PlayProps) {
  const [answer] = useState(() => ANSWERS[Math.floor(Math.random() * ANSWERS.length)])
  const [tried, setTried] = useState<string[]>([])
  const [word, setWord] = useState('')
  const [shake, setShake] = useState(0)
  const over = tried.length === 6 || tried.includes(answer)
  const known: Record<string, Mark> = {}
  for (const g of tried) mark(g, answer).forEach((m, i) => {
    if (m === 'yes' || !known[g[i]] || (m === 'near' && known[g[i]] === 'no')) known[g[i]] = m
  })

  const press = (k: string) => {
    if (over) return
    if (k === 'back') return setWord(word.slice(0, -1))
    if (k !== 'enter') return setWord((word + k).slice(0, 5))
    const no = word.length < 5 ? 'Type five letters first.' : !isWord(word) ? 'That is not in the word list.' : tried.includes(word) ? 'You already tried that one.' : ''
    if (no) {
      setShake(shake + 1)
      return tell({ text: `Try ${tried.length + 1} of 6`, note: no })
    }
    const now = [...tried, word]
    setTried(now)
    setWord('')
    if (word === answer) done({ won: true, code: String(now.length), text: 'You found it', note: `${answer.toUpperCase()}, in ${now.length} ${now.length === 1 ? 'try' : 'tries'}.` })
    else if (now.length === 6) done({ won: false, text: 'Out of tries', note: `The word was ${answer.toUpperCase()}.` })
    else tell({ text: `Try ${now.length + 1} of 6`, note: '' })
  }
  const typed = useEffectEvent((e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]')) return
    const k = e.key.toLowerCase()
    // Enter on a focused button presses that button
    if (k === 'enter' && e.target instanceof HTMLButtonElement && !e.target.closest('.wd')) return
    if (k === 'enter' || k === 'backspace' || /^[a-z]$/.test(k)) {
      e.preventDefault()
      press(k === 'backspace' ? 'back' : k)
    }
  })
  useEffect(() => {
    const on = (e: KeyboardEvent) => typed(e)
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [])
  useEffect(() => tell({ text: 'Try 1 of 6', note: '' }), [tell])

  return (
    <div className="wd">
      <div className="wd__rows">
        {Array.from({ length: 6 }, (_, r) => {
          const g = tried[r] ?? (r === tried.length ? word : '')
          const marks = tried[r] ? mark(tried[r], answer) : []
          return (
            <div key={r === tried.length ? `${r}.${shake}` : r} className={r === tried.length && shake ? 'is-shake' : undefined} role="img" aria-label={tried[r] ? [...g].map((l, i) => `${l}, ${SAID[marks[i]]}`).join('; ') : g ? `Typing ${g}` : 'Empty row'}>
              {Array.from({ length: 5 }, (_, i) => (
                <i key={i} className={marks[i] ? `is-${marks[i]}` : g[i] ? 'is-in' : undefined} style={{ animationDelay: marks[i] ? `${i * 90}ms` : undefined }}>
                  {g[i]}
                </i>
              ))}
            </div>
          )
        })}
      </div>
      <div className="wd__keys">
        {ROWS.map((row, n) => (
          <div key={row}>
            {n === 2 && (
              <button type="button" className="is-wide" onClick={() => press('enter')}>
                Enter
              </button>
            )}
            {[...row].map((k) => (
              <button key={k} type="button" className={known[k] && `is-${known[k]}`} aria-label={known[k] ? `${k}, ${SAID[known[k]]}` : k} onClick={() => press(k)}>
                {k}
              </button>
            ))}
            {n === 2 && (
              <button type="button" className="is-wide" aria-label="Delete" onClick={() => press('back')}>
                ⌫
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
