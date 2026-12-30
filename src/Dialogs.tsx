import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from './Icon.tsx'
import { drawFrame, type Film } from './film.ts'
import type { Track } from './music.ts'
import { clock } from './playback.ts'
import { availableFormats, record } from './record.ts'

function Dialog({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog ref={ref} aria-labelledby="dialog-title" onCancel={onClose}>
      <div className="section-title">
        <h2 id="dialog-title">{title}</h2>
        <button className="icon-button" aria-label="Close" onClick={onClose}><Icon name="close" size={22} /></button>
      </div>
      {children}
    </dialog>
  )
}

export function Help({ onClose }: { onClose: () => void }) {
  return (
    <Dialog title="How to use Songframe" onClose={onClose}>
      <p><strong>Start with a song.</strong> Press Play to try the original demo, or drop in an MP3 or WAV you have permission to use.</p>
      <p><strong>Direct the scene.</strong> Pick a theme without restarting the music. New variation changes the scenery. Reactivity controls how much the beat and volume influence the animation.</p>
      <p><strong>Add words.</strong> Import synced lyrics or tap to set the timing. Use text you have the right to include.</p>
      <p><strong>Export.</strong> Keep this tab visible for the length of the song. Preview volume and mute won’t change the recording.</p>
      <p className="privacy"><Icon name="lock" size={17} /> No AI, API keys or uploads. Files stay in this browser.</p>
      <button className="button primary" onClick={onClose}>Got it</button>
    </Dialog>
  )
}

export function ExportDialog({ track, film, onClose }: { track: Track; film: Film; onClose: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const task = useRef<AbortController | null>(null)
  const [formats] = useState(availableFormats)
  const [format, setFormat] = useState(formats[0])
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [result, setResult] = useState('')
  const [message, setMessage] = useState('')
  const duration = track.buffer.duration
  const filename = `${track.name.replace(/\.(mp3|wav)$/i, '')} - ${film.theme.name}.${format?.extension}`

  useLayoutEffect(() => {
    const context = canvas.current?.getContext('2d', { alpha: false })
    if (context) drawFrame(context, film, 0)
  }, [film])
  useEffect(() => () => { task.current?.abort() }, [])
  useEffect(() => () => { if (result) URL.revokeObjectURL(result) }, [result])

  async function start() {
    if (!canvas.current || !format || task.current) return
    const controller = new AbortController()
    task.current = controller
    setMessage('')
    setElapsed(0)
    setRunning(true)
    try {
      const blob = await record(canvas.current, film, track.buffer, format, controller.signal, setElapsed)
      if (!controller.signal.aborted) setResult(URL.createObjectURL(blob))
    } catch (error) {
      if (!controller.signal.aborted) {
        setMessage(error instanceof Error ? error.message : 'Could not record. Try another format or browser.')
      }
    } finally {
      task.current = null
      setRunning(false)
    }
  }

  return (
    <Dialog title={result ? 'Video ready' : running ? 'Creating video' : 'Export video'} onClose={onClose}>
      <canvas className="export-preview" width="1280" height="720" ref={canvas} aria-label="Export preview" />
      <div className="export-meta"><strong>{film.theme.name}</strong> <span>1280 × 720 · {clock(duration)}</span></div>
      {!formats.length ? (
        <p role="alert">This browser can preview the song but can’t record video. Try a recent version of Chrome, Edge or Safari.</p>
      ) : result ? (
        <a className="button primary" href={result} download={filename}><Icon name="export" /> Download {format.title}</a>
      ) : running ? (
        <>
          <progress aria-label="Export progress" value={elapsed} max={duration} />
          <p role="status">{clock(elapsed)} of {clock(duration)} · Keep this tab visible.</p>
          <button className="button" onClick={onClose}>Cancel export</button>
        </>
      ) : (
        <>
          <fieldset>
            <legend>Format</legend>
            {formats.map(item => (
              <label key={item.mime}>
                <input type="radio" name="format" checked={item === format} onChange={() => setFormat(item)} />
                {item.title}
              </label>
            ))}
          </fieldset>
          <p>Recording runs silently from the start, in real time. Keep this tab visible. The download includes the full soundtrack.</p>
          {message && <p role="alert">{message}</p>}
          <button className="button primary" onClick={start}>Start export</button>
        </>
      )}
    </Dialog>
  )
}
