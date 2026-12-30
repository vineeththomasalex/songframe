import { useRef, useState } from 'react'
import { Icon } from './Icon.tsx'
import { parseLrc, type Cue } from './lyrics.ts'
import { clock, type Playback } from './playback.ts'

interface LyricsProps {
  initial: string
  player: Playback
  duration: number
  onApply: (text: string, cues: Cue[]) => void
  onClose: () => void
}

export function LyricsEditor({ initial, player, duration, onApply, onClose }: LyricsProps) {
  const input = useRef<HTMLInputElement>(null)
  const [text, setText] = useState(initial)
  const [message, setMessage] = useState('')
  const rows = text.split(/\r?\n/)
  const next = rows.findIndex(row => row.trim() && !/^\s*\[(\d+:[0-5]\d(?:\.\d+)?|[a-z]+:.*?)\]/i.test(row))

  function stamp() {
    const seconds = Math.floor(player.now() * 100) / 100
    rows[next] = `[${clock(seconds).padStart(5, '0')}.${seconds.toFixed(2).slice(-2)}] ${rows[next].trim()}`
    setText(rows.join('\n'))
    setMessage('')
  }

  function apply() {
    const cues = parseLrc(text)
    if (next >= 0) setMessage('Mark each remaining line while the song plays, or enter its timestamp.')
    else if (!cues.some(cue => cue.text && cue.at < duration)) setMessage('Add a timed lyric that starts before the song ends.')
    else onApply(text, cues)
  }

  async function open(file?: File) {
    if (!file) return
    if (!/\.(lrc|txt)$/i.test(file.name)) {
      setMessage('Select an LRC or plain text file.')
      return
    }
    try {
      setText(await file.text())
      setMessage('')
    } catch {
      setMessage('Could not read that file. Paste the lyrics instead.')
    }
  }

  return (
    <section className="library lyric-editor" aria-labelledby="lyric-heading">
      <div className="section-title">
        <h2 id="lyric-heading">Lyrics</h2>
        <button className="text-button" onClick={onClose}><Icon name="back" size={16} /> Themes</button>
      </div>
      <p>Open a timed LRC file or paste one line at a time. For plain text, play the song and mark each line as it starts.</p>
      <input ref={input} type="file" accept=".lrc,.txt" hidden onChange={event => {
        void open(event.currentTarget.files?.[0])
        event.currentTarget.value = ''
      }} />
      <button className="button" onClick={() => input.current?.click()}><Icon name="import" size={16} /> Import lyrics</button>
      <textarea aria-label="Song lyrics" value={text} spellCheck={false} placeholder={'[00:03.00] First line\n[00:07.50] Second line'}
        onChange={event => { setText(event.currentTarget.value); setMessage('') }} />
      {next >= 0 && (
        <div className="next-line">
          <span>Up next: {rows[next]}</span>
          <button className="button" onClick={stamp}><Icon name="clock" /> Mark line at {clock(player.time)}</button>
        </div>
      )}
      {message && <p role="alert">{message}</p>}
      <div className="button-row">
        {initial && <button className="text-button" onClick={() => onApply('', [])}>Remove lyrics</button>}
        <button className="button primary" disabled={!text.trim()} onClick={apply}>Apply lyrics</button>
      </div>
    </section>
  )
}
