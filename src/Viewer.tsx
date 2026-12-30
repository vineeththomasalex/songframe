import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { drawFrame, type Film } from './film.ts'
import { Icon } from './Icon.tsx'
import { clock, type Playback } from './playback.ts'
import type { Track } from './music.ts'

const Waveform = memo(function Waveform({ peaks }: { peaks: number[] }) {
  const d = peaks.map((value, i) => {
    const h = 1 + Math.round(Math.sqrt(value) * 18)
    return `M${i * 4 + 2} ${20 - h}v${2 * h}`
  }).join('')
  return (
    <svg aria-hidden="true" viewBox="0 0 960 40" preserveAspectRatio="none">
      <path d={d} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
})

interface ViewerProps {
  film: Film
  track: Track
  player: Playback
  loading: boolean
}

export function Viewer({ film, track, player, loading }: ViewerProps) {
  const viewer = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [expanded, setExpanded] = useState(false)
  const position = player.time / track.buffer.duration * 100
  const silent = player.muted || player.volume === 0

  useLayoutEffect(() => {
    const pen = canvas.current?.getContext('2d', { alpha: false })
    if (pen) drawFrame(pen, film, player.time)
  }, [film, player.time])

  useEffect(() => {
    function changed() { setExpanded(document.fullscreenElement === viewer.current) }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && !document.fullscreenElement) setExpanded(false)
    }
    document.addEventListener('fullscreenchange', changed)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('fullscreenchange', changed)
      document.removeEventListener('keydown', escape)
    }
  }, [])

  function expand() {
    if (document.fullscreenElement) void document.exitFullscreen()
    else if (expanded || !document.fullscreenEnabled) setExpanded(!expanded)
    else void viewer.current?.requestFullscreen().catch(() => setExpanded(true))
  }

  return (
    <section ref={viewer} className={expanded ? 'viewer expanded' : 'viewer'} aria-label="Video preview">
      <div className="screen">
        <canvas ref={canvas} width="1280" height="720" role="img" aria-label={`${film.theme.name} animation`} />
        <button className="screen-hit" onClick={player.toggle} disabled={loading} tabIndex={-1}
          aria-label={player.playing ? 'Pause preview' : 'Play preview'} />
        {loading && <div className="loading" role="status">Analyzing your track…</div>}
      </div>
      <div className="transport">
        <button className="play" aria-label={player.playing ? 'Pause' : 'Play'} title={player.playing ? 'Pause (Space)' : 'Play (Space)'}
          onClick={player.toggle} disabled={loading}><Icon name={player.playing ? 'pause' : 'play'} size={26} /></button>
        <div className="track">
          <div className="track-info">
            <h2 title={track.name}>{track.name}</h2>
            {track.demo && <span className="demo">Demo</span>}
            {track.score.bpm && <span className="bpm" title="Estimated tempo">{track.score.bpm} BPM</span>}
            <div className="sound">
              <button className="icon-button" onClick={player.mute} aria-label={silent ? 'Unmute' : 'Mute'}>
                <Icon name={silent ? 'muted' : 'volume'} size={18} />
              </button>
              <input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={silent ? 0 : player.volume}
                style={{ backgroundSize: `${silent ? 0 : player.volume * 100}% 100%` }}
                onChange={event => player.changeVolume(event.currentTarget.valueAsNumber)} />
              <button className="icon-button expand" onClick={expand} title={expanded ? 'Exit full screen' : 'Full screen'}
                aria-label={expanded ? 'Exit full screen' : 'Full screen'}><Icon name={expanded ? 'shrink' : 'expand'} size={20} /></button>
            </div>
          </div>
          <div className="timeline">
            <span>{clock(player.time)}</span>
            <div className="waveform">
              <Waveform peaks={track.score.peaks} />
              <div className="played" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
                <Waveform peaks={track.score.peaks} />
              </div>
              <span className="playhead" style={{ left: `${position}%` }} />
              <input type="range" min="0" max={track.buffer.duration} step="0.01" value={player.time}
                disabled={loading} aria-label="Seek" aria-valuetext={`${clock(player.time)} of ${clock(track.buffer.duration)}`}
                onChange={event => player.seek(event.currentTarget.valueAsNumber)} />
            </div>
            <span>{clock(track.buffer.duration)}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
