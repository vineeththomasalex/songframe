import { sampleScore, type Score } from './music.ts'
import { activeLyric, type Cue } from './lyrics.ts'
import { box, fade, radial, sampler, type Painter, type Pen } from './scenes/draw.ts'
import { nightTrain } from './scenes/train.ts'
import { desertAir, fireflies, northernLights, sakura } from './scenes/land.ts'
import { deepGlow, koiPond, lighthouse } from './scenes/water.ts'
import { neonDrive, rainGlass } from './scenes/city.ts'
import { galaxy, liftoff, orrery, planetfall, warpSpeed } from './scenes/space.ts'
import { bloom, lightTunnel, pulseBlocks, silkWaves, vinyl } from './scenes/abstract.ts'

export const categories = ['All', 'Scenic', 'Space', 'Abstract'] as const
export type Category = typeof categories[number]
export interface Theme {
  name: string
  category: Exclude<Category, 'All'>
  paint: Painter
}
export const themes: Theme[] = [
  { name: 'Night Train', category: 'Scenic', paint: nightTrain },
  { name: 'Northern Lights', category: 'Scenic', paint: northernLights },
  { name: 'Silk Waves', category: 'Abstract', paint: silkWaves },
  { name: 'Planetfall', category: 'Space', paint: planetfall },
  { name: 'Koi Pond', category: 'Scenic', paint: koiPond },
  { name: 'Neon Drive', category: 'Scenic', paint: neonDrive },
  { name: 'Desert Air', category: 'Scenic', paint: desertAir },
  { name: 'Deep Glow', category: 'Scenic', paint: deepGlow },
  { name: 'Paper Bloom', category: 'Abstract', paint: bloom },
  { name: 'Warp Speed', category: 'Space', paint: warpSpeed },
  { name: 'Firefly Forest', category: 'Scenic', paint: fireflies },
  { name: 'Vinyl Spin', category: 'Abstract', paint: vinyl },
  { name: 'Sakura', category: 'Scenic', paint: sakura },
  { name: 'Spiral Galaxy', category: 'Space', paint: galaxy },
  { name: 'Light Tunnel', category: 'Abstract', paint: lightTunnel },
  { name: 'Lighthouse', category: 'Scenic', paint: lighthouse },
  { name: 'Orrery', category: 'Space', paint: orrery },
  { name: 'Pulse Blocks', category: 'Abstract', paint: pulseBlocks },
  { name: 'Rain Glass', category: 'Scenic', paint: rainGlass },
  { name: 'Liftoff', category: 'Space', paint: liftoff },
]

export interface Film {
  score: Score
  theme: Theme
  variation: number
  reactivity: number
  cues: Cue[]
}

function subtitle(c: Pen, text: string) {
  c.textAlign = 'center'
  c.font = '600 32px "Segoe UI", sans-serif'
  const words = text.split(/\s+/)
  const lines = ['']
  for (const word of words) {
    const i = lines.length - 1
    const next = lines[i] ? `${lines[i]} ${word}` : word
    if (i < 2 && lines[i] && c.measureText(next).width > 816) lines.push(word)
    else lines[i] = next
  }
  const start = 487 - (lines.length - 1) * 40
  box(c, fade(c, start - 100, 540, '#0d0e1c00', '#0d0e1c94', '#0d0e1cd1'), 0, start - 100, 960, 540)
  c.fillStyle = '#ffffff'
  c.shadowColor = '#070815'
  c.shadowBlur = 7
  c.shadowOffsetY = 2
  lines.forEach((value, i) => c.fillText(value, 480, start + 40 * i, 835))
}

// Preview, contact sheet and recorder all use this one time-addressable renderer.
export function drawFrame(c: Pen, film: Film, seconds: number) {
  const { theme, score, variation, reactivity, cues } = film
  const signal = sampleScore(score, seconds)
  const amount = reactivity / 100
  const shot = signal.shot
  const r = sampler(score.seed ^ Math.imul(variation, 489113) ^ Math.imul(shot, 99991))
  const zoom = 1 + (shot % 3 ? 0.08 + r(227) * 0.14 : 0) + amount * signal.level * 0.018
  const t = seconds + (signal.distance - seconds) * amount + (variation ? 5 + r(36) * 22 : 0)
  c.save()
  c.setTransform(c.canvas.width / 960, 0, 0, c.canvas.height / 540, 0, 0)
  c.save()
  c.translate((1 - zoom) * (240 + 480 * r(921)), (1 - zoom) * (180 + 180 * r(947)))
  c.scale(zoom, zoom)
  theme.paint(c, {
    t, shot, r, level: signal.level * amount, beat: signal.pulse * amount,
    bass: signal.bass * amount, high: signal.high * amount,
  })
  c.restore()
  box(c, radial(c, 480, 243, 586, '#05071800', '#05071800', '#05071845'), 0, 0, 960, 540)
  const text = activeLyric(cues, seconds)
  if (text) subtitle(c, text)
  c.restore()
}
