const rate = 50
const clamp = (n: number) => Math.min(1, Math.max(0, n))

export interface Score {
  seed: number
  bpm: number | null
  peaks: number[]
  level: Float32Array
  bass: Float32Array
  high: Float32Array
  pulse: Float32Array
  distance: Float32Array
  cuts: number[]
}

export interface Track {
  name: string
  buffer: AudioBuffer
  score: Score
  demo: boolean
}

function normalize(values: Float32Array) {
  const sorted = values.slice().sort()
  const scale = Math.max(0.001, sorted[Math.floor(values.length * 0.98)])
  for (let i = 0; i < values.length; i++) values[i] = clamp(values[i] / scale)
}

function tempo(attacks: Float32Array) {
  if (attacks.length < rate * 3) return null
  let best = 0
  let period = 0
  for (let lag = 17; lag <= 43; lag++) {
    let match = 0, power = 0
    for (let i = lag; i < attacks.length; i++) {
      match += attacks[i] * attacks[i - lag]
      power += attacks[i] ** 2 + attacks[i - lag] ** 2
    }
    const confidence = 2 * match / (power + 0.0001)
    if (confidence > best) {
      best = confidence
      period = lag
    }
  }
  return best > 0.25 ? Math.round(60 * rate / period) : null
}

export function analyze(channels: Float32Array[], sampleRate: number): Score {
  const step = Math.max(1, Math.round(sampleRate / rate))
  const count = Math.ceil(channels[0].length / step)
  const level = new Float32Array(count)
  const bass = new Float32Array(count)
  const high = new Float32Array(count)
  const pulse = new Float32Array(count)
  const distance = new Float32Array(count)
  const attacks = new Float32Array(count)
  const peaks = Array<number>(240).fill(0)
  const lowPass = 1 - Math.exp(-2 * Math.PI * 150 / sampleRate)
  let seed = channels[0].length

  // Measure each channel independently so opposite stereo phases cannot cancel.
  for (const samples of channels) {
    let low = 0, last = 0
    for (let i = 0; i < count; i++) {
      let power = 0, bottom = 0, top = 0, peak = 0
      const end = Math.min(samples.length, (i + 1) * step)
      for (let j = i * step; j < end; j++) {
        const x = samples[j]
        low += lowPass * (x - low)
        power += x * x
        bottom += low * low
        top += (x - last) ** 2
        peak = Math.max(peak, Math.abs(x))
        last = x
      }
      const bin = Math.floor(i * peaks.length / count)
      peaks[bin] = Math.max(peaks[bin], peak)
      level[i] += Math.sqrt(power / step)
      bass[i] += Math.sqrt(bottom / step)
      high[i] += Math.sqrt(top / step)
      seed = Math.imul(seed ^ Math.round(peak * 65535) ^ Math.round(last * 32767), 16777619)
    }
  }
  normalize(level)
  normalize(bass)
  normalize(high)
  const peakScale = Math.max(...peaks, 0.001)
  let slow = 0, low = 0, treble = 0
  for (let i = 0; i < count; i++) {
    const attack = Math.max(0, level[i] - slow) + Math.max(0, bass[i] - low) * 0.7
      + Math.max(0, high[i] - treble) * 0.35
    attacks[i] = clamp((attack - 0.12) * 1.4)
    slow += (level[i] - slow) * 0.1
    low += (bass[i] - low) * 0.26
    treble += (high[i] - treble) * 0.4
    level[i] = slow
    bass[i] = low
    high[i] = treble
    pulse[i] = Math.max(attacks[i], (pulse[i - 1] ?? 0) * 0.84)
    // Integrating speed once keeps parallax continuous and random access exact.
    if (i) distance[i] = distance[i - 1] + (0.62 + slow * 0.8) / rate
  }

  const cuts = [0]
  for (let start = 7 * rate; start < count - 2 * rate;) {
    let strongest = start
    for (let i = start; i < Math.min(count - 2 * rate, start + 5 * rate); i++) {
      if (attacks[i] + level[i] * 0.25 > attacks[strongest] + level[strongest] * 0.25) strongest = i
    }
    cuts.push(strongest / rate)
    start = strongest + 7 * rate
  }
  return {
    seed: seed >>> 0, bpm: tempo(attacks), peaks: peaks.map(v => v / peakScale),
    level, bass, high, pulse, distance, cuts,
  }
}

export function sampleScore(score: Score, seconds: number) {
  const frame = Math.max(0, Math.min(score.level.length - 1, seconds * rate))
  const i = Math.floor(frame)
  const mix = (values: Float32Array) => values[i] + ((values[i + 1] ?? values[i]) - values[i]) * (frame - i)
  return {
    level: mix(score.level), bass: mix(score.bass), high: mix(score.high),
    pulse: mix(score.pulse), distance: mix(score.distance),
    shot: score.cuts.findLastIndex(cut => cut <= seconds),
  }
}

export async function readTrack(file: File): Promise<Track> {
  if (!/\.(mp3|wav)$/i.test(file.name) || !file.size) {
    throw new Error('Choose a non-empty MP3 or WAV audio file.')
  }
  const decoder = new OfflineAudioContext(2, 1, 44100)
  const data = await file.arrayBuffer()
  let buffer: AudioBuffer
  try {
    buffer = await decoder.decodeAudioData(data)
  } catch (cause) {
    throw new Error('Could not decode this song. Try another MP3 or PCM WAV file.', { cause })
  }
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i))
  return { name: file.name, buffer, score: analyze(channels, buffer.sampleRate), demo: false }
}
