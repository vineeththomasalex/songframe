import { drawFrame, type Film } from './film.ts'

export interface Format {
  title: string
  mime: string
  extension: string
}

export function availableFormats(): Format[] {
  if (!window.MediaRecorder?.isTypeSupported || !HTMLCanvasElement.prototype.captureStream) return []
  const formats: Format[] = []
  for (const [title, extension, options] of [
    ['MP4', 'mp4', ['video/mp4;codecs=avc1.42001f,mp4a.40.2', 'video/mp4']],
    ['WebM', 'webm', ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']],
  ] as const) {
    const mime = options.find(value => MediaRecorder.isTypeSupported(value))
    if (mime) formats.push({ title, extension, mime })
  }
  return formats
}

export async function record(
  canvas: HTMLCanvasElement, film: Film, audio: AudioBuffer, format: Format,
  signal: AbortSignal, progress: (elapsed: number) => void,
): Promise<Blob> {
  const pen = canvas.getContext('2d', { alpha: false })
  if (!pen) throw new Error('Canvas recording is not supported by this browser.')
  const context = new AudioContext()
  const source = context.createBufferSource()
  let stream: MediaStream | undefined
  let recorder: MediaRecorder | undefined
  let frame = 0
  let flush = 0
  let started = false
  const listeners = new AbortController()
  try {
    await context.resume()
    signal.throwIfAborted()
    // The recording has its own audio path. Muting the preview never mutes a download.
    source.buffer = audio
    const output = context.createMediaStreamDestination()
    source.connect(output)
    stream = canvas.captureStream()
    for (const track of output.stream.getAudioTracks()) stream.addTrack(track)
    const writer = new MediaRecorder(stream, {
      mimeType: format.mime, videoBitsPerSecond: 5_000_000, audioBitsPerSecond: 192_000,
    })
    recorder = writer
    return await new Promise<Blob>((resolve, reject) => {
      const chunks: Blob[] = []
      const options = { signal: listeners.signal }
      let ended = false
      signal.addEventListener('abort', () => reject(signal.reason), options)
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) reject(new Error('Recording stopped when the tab was hidden. Keep it visible and retry.'))
      }, options)
      context.addEventListener('statechange', () => {
        if (context.state !== 'running' && !ended) reject(new Error('Audio was interrupted. Please retry the export.'))
      }, options)
      writer.ondataavailable = event => { if (event.data.size) chunks.push(event.data) }
      writer.onerror = () => reject(new Error('Video encoding failed. Try another format or a shorter track.'))
      writer.onstop = () => {
        if (!ended || !chunks.length) reject(new Error('Recording ended early. Try exporting again.'))
        else resolve(new Blob(chunks, { type: writer.mimeType }))
      }
      source.onended = () => {
        ended = true
        cancelAnimationFrame(frame)
        drawFrame(pen, film, audio.duration)
        progress(audio.duration)
        // The encoder can still have the last audio packets queued when Web Audio ends.
        flush = window.setTimeout(() => {
          if (writer.state === 'recording') writer.stop()
        }, 100)
      }
      drawFrame(pen, film, 0)
      writer.start(1000)
      // Prime both encoders with the opening still before the first audible sample.
      const start = context.currentTime + 0.1
      source.start(start)
      started = true
      let last = -1
      const draw = () => {
        const seconds = Math.min(audio.duration, Math.max(0, context.currentTime - start))
        const index = Math.floor(seconds * 30)
        if (index !== last) {
          try {
            drawFrame(pen, film, seconds)
          } catch (error) {
            reject(error)
            return
          }
          if (Math.floor(index / 3) !== Math.floor(last / 3)) progress(seconds)
          last = index
        }
        frame = requestAnimationFrame(draw)
      }
      draw()
    })
  } finally {
    listeners.abort()
    clearTimeout(flush)
    cancelAnimationFrame(frame)
    source.onended = null
    if (started) source.stop()
    source.disconnect()
    if (recorder?.state === 'recording') recorder.stop()
    for (const track of stream?.getTracks() ?? []) track.stop()
    await context.close()
  }
}
