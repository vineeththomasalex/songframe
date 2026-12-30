import { analyze, type Track } from './music.ts'

// An original instrumental loop, synthesized locally rather than fetched or sampled.
export function demoTrack(): Track {
  const sampleRate = 32000
  const beat = 60 / 100
  const buffer = new AudioBuffer({ length: sampleRate * 48, sampleRate, numberOfChannels: 1 })
  const pcm = buffer.getChannelData(0)
  const wave = Float32Array.from({ length: 4096 }, (_, i) => Math.sin(i * Math.PI / 2048))
  function tone(at: number, note: number, length: number, gain: number, attack: number) {
    const start = Math.round(at * beat * sampleRate)
    const duration = Math.round(length * beat * sampleRate)
    const step = 4096 * 440 * 2 ** ((note - 69) / 12) / sampleRate
    for (let i = 0; i < duration && i + start < pcm.length; i++) {
      const envelope = Math.min(1, i / (attack * sampleRate)) * (1 - i / duration) ** 2
      const phase = i * step
      pcm[i + start] += gain * envelope * (wave[phase & 4095] + 0.24 * wave[(phase * 2.003) & 4095])
    }
  }
  const chords = [[50, 57, 60, 65, 76], [46, 53, 57, 62, 72], [53, 60, 64, 69, 79], [48, 55, 62, 64, 74]]
  let noise = 312
  for (let bar = 0; bar < 20; bar++) {
    const chord = chords[bar % 4]
    const b = bar * 4
    for (const note of chord) tone(b, note, 6, 0.074, 0.18)
    tone(b, chord[0] - 12, 4, 0.22, 0.035)
    for (const [index, key] of [2, 3, 4, 1, 3, 2].entries()) {
      const at = b + index * 0.5
      const note = chord[key] + (index % 3 === 2 ? 0 : 12)
      tone(at, note, 1.5, 0.104, 0.009)
      tone(at + 0.75, note, 1.4, 0.035, 0.016)
    }
    if (bar < 2 || bar >= 18 || bar === 11) continue
    for (let step = 0; step < 8; step++) {
      const kick = step === 0 || step === 4 || (step === 7 && bar % 2)
      const snare = step === 2 || step === 6
      const start = Math.round((b + step / 2) * beat * sampleRate)
      for (let j = 0; j < sampleRate * 0.28; j++) {
        const t = j / sampleRate
        noise = Math.imul(noise, 1664525) + 1013904223 | 0
        pcm[start + j] += noise / 2147483648 * (snare ? 0.116 * Math.exp(-24 * t) : 0.041 * Math.exp(-82 * t))
        if (kick) pcm[start + j] += 0.45 * Math.sin(t * 288 + 11 * (1 - Math.exp(-55 * t))) * Math.exp(-14 * t)
      }
    }
  }
  for (let i = 0; i < pcm.length; i++) pcm[i] *= Math.min(1, (pcm.length - 1 - i) / sampleRate)
  return { name: 'Last Light', buffer, score: analyze([pcm], sampleRate), demo: true }
}
