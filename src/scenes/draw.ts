export type Pen = CanvasRenderingContext2D
export type Ink = string | CanvasGradient
export interface Frame {
  t: number
  shot: number
  level: number
  beat: number
  bass: number
  high: number
  r: (key: number) => number
}
export type Painter = (c: Pen, f: Frame) => void

export const tau = Math.PI * 2
export const wrap = (x: number, width: number) => ((x % width) + width) % width

// Address random choices by object ID, not draw order, so a seek recreates the same world.
export function sampler(seed: number) {
  return (key: number) => {
    let n = Math.imul(key ^ seed, 0x45d9f3b)
    n = Math.imul(n ^ (n >>> 16), 0x45d9f3b)
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296
  }
}

function stops(g: CanvasGradient, colors: string[]) {
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
  return g
}

export function gradient(c: Pen, x: number, y: number, x2: number, y2: number, ...colors: string[]) {
  return stops(c.createLinearGradient(x, y, x2, y2), colors)
}

export function fade(c: Pen, y: number, y2: number, ...colors: string[]) {
  return gradient(c, 0, y, 0, y2, ...colors)
}

export function radial(c: Pen, x: number, y: number, radius: number, ...colors: string[]) {
  return stops(c.createRadialGradient(x, y, 0, x, y, radius), colors)
}

export function box(c: Pen, ink: Ink, x: number, y: number, w: number, h: number) {
  c.fillStyle = ink
  c.fillRect(x, y, w, h)
}

export function sky(c: Pen, ...colors: string[]) {
  box(c, fade(c, 0, 540, ...colors), 0, 0, 960, 540)
}

export function oval(c: Pen, ink: Ink, x: number, y: number, rx: number, ry = rx, angle = 0) {
  c.fillStyle = ink
  c.beginPath()
  c.ellipse(x, y, rx, ry, angle, 0, tau)
  c.fill()
}

export function glow(c: Pen, x: number, y: number, radius: number, color: string) {
  const fill = radial(c, x, y, radius, color, color.slice(0, 7) + '00')
  box(c, fill, x - radius, y - radius, 2 * radius, 2 * radius)
}

function path(c: Pen, points: number[]) {
  c.beginPath()
  c.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
}

export function shape(c: Pen, ink: Ink, ...points: number[]) {
  path(c, points)
  c.fillStyle = ink
  c.fill()
}

export function line(c: Pen, ink: Ink, width: number, ...points: number[]) {
  path(c, points)
  c.strokeStyle = ink
  c.lineWidth = width
  c.stroke()
}

export function stars(c: Pen, f: Frame, count: number, height = 540, speed = 0.45) {
  for (let i = 0; i < count; i++) {
    const x = wrap(f.r(3 * i) * 970 - f.t * speed, 970) - 5
    const y = f.r(3 * i + 1) * height
    const size = 0.3 + f.r(3 * i + 2) ** 6 * 1.35
    c.globalAlpha = 0.62 + Math.sin(i * 12 + f.t * 1.7) * 0.26 + f.high * 0.11
    oval(c, '#fffcf4', x, y, size)
    if (size > 1.54) {
      box(c, '#fff9eb', x - 0.4, y - 4.5, 0.8, 9)
      box(c, '#fff9eb', x - 3.5, y - 0.4, 7, 0.8)
    }
  }
  c.globalAlpha = 1
}

export function ridge(c: Pen, f: Frame, color: Ink, y: number, height: number, scroll: number, layer: number) {
  const phase = f.r(layer) * tau
  const offset = Math.floor(scroll / 9)
  c.beginPath()
  c.moveTo(-10, 550)
  for (let i = offset - 1; i < offset + 112; i++) {
    const h = Math.sin(i * 0.091 + phase) * 0.43 + Math.sin(i * 0.24 + phase) * 0.25
      + Math.sin(i * 0.56 + phase) * 0.09 + (f.r(i + layer * 307) - 0.5) * 0.12
    c.lineTo(i * 9 - scroll, y + height * h)
  }
  c.lineTo(980, 550)
  c.fillStyle = color
  c.fill()
}

export function pine(c: Pen, x: number, y: number, height: number, ink: Ink) {
  box(c, ink, x - height * 0.015, y - height * 0.75, height * 0.03, height * 0.75)
  for (let k = 0; k < 5; k++) {
    const top = y - height + k * height * 0.128
    const w = height * (0.056 + 0.025 * k)
    shape(c, ink, x, top, x + w, top + w * 2.8, x, top + w * 2.45, x - w, top + w * 2.8)
  }
}

export function birds(c: Pen, f: Frame, x: number, y: number, ink: string) {
  for (let i = 0; i < 8; i++) {
    const px = wrap(x + f.r(i + 430) * 150 + f.t * 13, 1120) - 80
    const py = y + f.r(i + 130) * 52 + Math.sin(f.t + i * 9) * 4
    const w = 3 + f.r(i + 120) * 5
    const wing = w * (0.24 + Math.sin(f.t * 4 + i * 2.2) * 0.4)
    line(c, ink, 1.4, px - w, py - wing, px - w * 0.4, py - 1.6, px, py, px + w * 0.4, py - 1.6, px + w, py - wing)
  }
}

export function ripples(c: Pen, f: Frame, horizon: number, sun: number, color: string) {
  for (let i = 0; i < 420; i++) {
    const depth = f.r(i + 940)
    const y = horizon + depth * (540 - horizon)
    const x = sun + (f.r(i + 520) - 0.5) * (46 + depth * 210) + Math.sin(f.t * 2 + i) * 13
    c.globalAlpha = (0.14 + f.r(i) * 0.59) * (0.74 + 0.25 * Math.sin(i + f.t * 3))
    box(c, color, x, y, 2 + f.r(2210 + i) * (8 + depth * 36), 0.7 + depth * 1.4)
  }
  c.globalAlpha = 1
}
