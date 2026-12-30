import { useCallback, useEffect, useEffectEvent, useMemo, useRef, useState } from 'react'
import { demoTrack } from './demo.ts'
import { ExportDialog, Help } from './Dialogs.tsx'
import { themes, type Theme } from './film.ts'
import { Icon } from './Icon.tsx'
import { Library } from './Library.tsx'
import { LyricsEditor } from './LyricsEditor.tsx'
import type { Cue } from './lyrics.ts'
import { readTrack, type Track } from './music.ts'
import { usePlayback } from './playback.ts'
import { Viewer } from './Viewer.tsx'

export function App() {
  const [track, setTrack] = useState(demoTrack)
  const [theme, setTheme] = useState(themes[0])
  const [variation, setVariation] = useState(0)
  const [reactivity, setReactivity] = useState(75)
  const [lyrics, setLyrics] = useState<{ text: string; cues: Cue[] }>({ text: '', cues: [] })
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [modal, setModal] = useState<'help' | 'export' | null>(null)
  const [message, setMessage] = useState('')
  const picker = useRef<HTMLInputElement>(null)
  const desk = useRef<HTMLElement>(null)
  const player = usePlayback(track.buffer, setMessage)
  const film = useMemo(() => ({
    theme, reactivity, variation, cues: lyrics.cues, score: track.score,
  }), [theme, reactivity, variation, lyrics, track])

  const choose = useCallback((next: Theme) => {
    setTheme(next)
    setVariation(0)
    if (desk.current && desk.current.getBoundingClientRect().top < -60) {
      desk.current.scrollIntoView({ block: 'start' })
    }
  }, [])

  function replace(next: Track) {
    player.pause(0)
    setTrack(next)
    choose(next.demo ? themes[0] : themes[next.score.seed % themes.length])
    setEditing(false)
    setLyrics({ text: '', cues: [] })
    setMessage('')
  }

  async function load(file?: File) {
    if (!file || loading || modal) return
    player.pause()
    setLoading(true)
    setMessage('')
    try {
      replace(await readTrack(file))
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not open this song. Try another file.')
    } finally {
      setLoading(false)
    }
  }

  const onDrop = useEffectEvent((event: DragEvent) => {
    event.preventDefault()
    setDragging(false)
    if (event.dataTransfer?.files.length) void load(event.dataTransfer.files[0])
  })
  const shortcut = useEffectEvent((event: KeyboardEvent) => {
    if (modal || loading || event.ctrlKey || event.altKey || event.metaKey) return
    if (event.target instanceof HTMLElement && event.target.closest('button, input, textarea, a')) return
    if (event.code === 'Space') {
      event.preventDefault()
      if (!event.repeat) player.toggle()
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      player.seek(Math.max(0, Math.min(track.buffer.duration, player.now() + (event.key === 'ArrowLeft' ? -5 : 5))))
    }
  })
  useEffect(() => {
    function dragOver(event: DragEvent) {
      if (event.dataTransfer?.types.includes('Files')) {
        event.preventDefault()
        setDragging(true)
      }
    }
    function leave(event: DragEvent) { if (!event.relatedTarget) setDragging(false) }
    window.addEventListener('dragover', dragOver)
    window.addEventListener('dragleave', leave)
    window.addEventListener('drop', onDrop)
    window.addEventListener('keydown', shortcut)
    return () => {
      window.removeEventListener('dragover', dragOver)
      window.removeEventListener('dragleave', leave)
      window.removeEventListener('drop', onDrop)
      window.removeEventListener('keydown', shortcut)
    }
  }, [])

  return (
    <>
      <header>
        <div className="shell topbar">
          <h1><img src={`${import.meta.env.BASE_URL}mark.svg`} width="39" height="39" alt="" />Songframe</h1>
          <span className="tagline">Music video studio</span>
          <div className="actions">
            <button className="icon-button help" title="How it works" aria-label="How it works" onClick={() => setModal('help')}>
              <Icon name="help" size={22} />
            </button>
            <input ref={picker} type="file" aria-label="Choose audio" accept=".mp3,.wav,audio/mpeg,audio/wav" hidden
              onChange={event => { void load(event.currentTarget.files?.[0]); event.currentTarget.value = '' }} />
            <button className="button" disabled={loading} onClick={() => picker.current?.click()} aria-label="Import audio">
              <Icon name="import" /><span>Import<span className="wide-only"> audio</span></span>
            </button>
            <button className="button primary" disabled={loading} aria-label="Export video"
              onClick={() => { player.pause(); setModal('export') }}>
              <Icon name="export" /><span>Export<span className="wide-only"> video</span></span>
            </button>
          </div>
        </div>
      </header>
      {message && (
        <div className="shell error" role="alert">
          {message}<button aria-label="Dismiss" className="icon-button" onClick={() => setMessage('')}><Icon name="close" /></button>
        </div>
      )}
      <main className="shell workspace">
        <section className="desk" ref={desk} aria-label="Studio">
          <Viewer track={track} player={player} film={film} loading={loading} />
          <div className="tools">
            <label className="reactivity" title="How strongly the picture responds to the music">
              <Icon name="wave" /> Reactivity
              <input type="range" aria-label="Reactivity" value={reactivity} style={{ backgroundSize: `${reactivity}% 100%` }}
                onChange={event => setReactivity(event.currentTarget.valueAsNumber)} />
              <span>{reactivity}%</span>
            </label>
            <div className="button-row">
              <button className="button" title="Regenerate this scene without changing the song"
                onClick={() => setVariation(value => value + 1)}>
                <Icon name="dice" size={18} /> New variation
              </button>
              <button className="button" aria-expanded={editing} onClick={() => setEditing(!editing)}>
                <Icon name="lyrics" /> Lyrics {lyrics.cues.length > 0 && <Icon name="check" size={15} />}
              </button>
            </div>
          </div>
          <div className="footnote">
            <span className="privacy"><Icon name="lock" size={15} /> Audio stays on this device.</span>
            {track.demo ? <span>Drop an MP3 or WAV anywhere to start.</span> :
              <button className="text-button" disabled={loading} onClick={() => replace(demoTrack())}>
                <Icon name="retry" size={15} /> Load demo
              </button>}
          </div>
          <span className="sr-only" role="status">{theme.name}, variation {variation + 1}</span>
        </section>
        {editing ? (
          <LyricsEditor initial={lyrics.text} player={player} duration={track.buffer.duration}
            onClose={() => setEditing(false)} onApply={(text, cues) => { setLyrics({ text, cues }); setEditing(false) }} />
        ) : (
          <Library key={track.score.seed} theme={theme} score={track.score} variation={variation} onChoose={choose} />
        )}
      </main>
      {dragging && !modal && <div className="drop"><Icon name="import" size={42} /> Drop an MP3 or WAV</div>}
      {modal === 'help' && <Help onClose={() => setModal(null)} />}
      {modal === 'export' && <ExportDialog track={track} film={film} onClose={() => setModal(null)} />}
    </>
  )
}
