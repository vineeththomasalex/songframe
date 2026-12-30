import { useEffect, useRef, useState } from 'react'

export function clock(seconds: number) {
  const whole = Math.floor(seconds)
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

interface Output {
  context: AudioContext
  gain: GainNode
}

interface Run {
  source: AudioBufferSourceNode
  origin: number
}

function disconnect(run: Run) {
  run.source.onended = null
  run.source.stop()
  run.source.disconnect()
}

export function usePlayback(buffer: AudioBuffer, report: (message: string) => void) {
  const output = useRef<Output | null>(null)
  const run = useRef<Run | null>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [muted, setMuted] = useState(false)

  useEffect(() => () => {
    if (run.current) disconnect(run.current)
    if (output.current) void output.current.context.close()
  }, [])

  useEffect(() => {
    const out = output.current
    if (out) out.gain.gain.setTargetAtTime(muted ? 0 : volume, out.context.currentTime, 0.01)
  }, [muted, volume])

  useEffect(() => {
    if (!playing) return
    let frame: number
    let last = -1
    function update() {
      const active = run.current
      if (!active) return
      const seconds = active.source.context.currentTime - active.origin
      if (Math.floor(seconds * 30) !== last) {
        last = Math.floor(seconds * 30)
        setTime(Math.min(seconds, buffer.duration))
      }
      frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [playing, buffer])

  function now() {
    const active = run.current
    return active ? Math.min(buffer.duration, active.source.context.currentTime - active.origin) : time
  }

  function pause(at = now()) {
    if (run.current) disconnect(run.current)
    run.current = null
    setPlaying(false)
    setTime(at)
  }

  function play(from = time) {
    const at = from >= buffer.duration ? 0 : from
    if (run.current) pause(at)
    try {
      if (!output.current) {
        const context = new AudioContext()
        const gain = context.createGain()
        gain.gain.value = muted ? 0 : volume
        gain.connect(context.destination)
        output.current = { context, gain }
      }
      const { context, gain } = output.current
      const source = context.createBufferSource()
      source.buffer = buffer
      source.connect(gain)
      source.onended = () => {
        source.disconnect()
        run.current = null
        setPlaying(false)
        setTime(buffer.duration)
      }
      const start = context.currentTime
      source.start(start, at)
      run.current = { source, origin: start - at }
      setTime(at)
      setPlaying(true)
      void context.resume().catch(() => {
        if (run.current?.source === source) {
          pause(at)
          report('Playback was blocked. Allow sound for this page and press Play again.')
        }
      })
    } catch (error) {
      pause(at)
      report(error instanceof Error ? error.message : 'Could not start audio playback.')
    }
  }

  function seek(at: number) {
    if (run.current && at < buffer.duration) play(at)
    else pause(at)
  }

  return {
    time, now, play, pause, seek, playing, volume, muted,
    toggle: () => run.current ? pause() : play(),
    mute: () => {
      if (volume === 0) setVolume(0.8)
      setMuted(!(muted || volume === 0))
    },
    changeVolume: (value: number) => { setMuted(false); setVolume(value) },
  }
}

export type Playback = ReturnType<typeof usePlayback>
