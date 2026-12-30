import { box, fade, glow, gradient, line, oval, radial, ridge, shape, sky, stars, tau, wrap } from './draw.ts'
import type { Frame, Pen } from './draw.ts'

function koi(c: Pen, f: Frame, id: number, size: number) {
  const { t, r } = f
  const angle = t * (0.18 + id * 0.017) + id * 1.38 + r(40) * 2
  const x = 480 + 294 * Math.cos(angle) + 49 * Math.sin(id * 3 + t * 0.6)
  const y = 270 + 146 * Math.sin(angle) + 41 * Math.sin(id + t * 0.31)
  const tail = Math.sin(t * 4.8 + id) * (16 + f.bass * 9)
  c.save()
  c.translate(x, y)
  c.rotate(Math.atan2(146 * Math.cos(angle), -294 * Math.sin(angle)))
  c.scale(size, size)
  oval(c, '#041e2b60', -8, 14, 84, 27)
  const fin = id % 3 === 1 ? '#ffb053d9' : '#fff0d8cb'
  shape(c, fin, -53, tail * 0.3, -98, tail - 28, -89, tail, -101, tail + 26)
  for (const side of [-1, 1]) {
    oval(c, fin, 6, side * 26, 24, 9, -side * (0.52 + tail * 0.007))
    oval(c, fin, -42, side * 15 + tail * 0.22, 15, 6, -side * 0.53)
  }
  c.beginPath()
  c.moveTo(-74, tail * 0.52)
  c.bezierCurveTo(-40, 1, -10, -32, 34, -23)
  c.bezierCurveTo(80, -14, 80, 14, 34, 23)
  c.bezierCurveTo(-10, 32, -40, 0, -74, tail * 0.52)
  c.fillStyle = id % 3 === 1 ? '#ff822c' : '#fff5d9'
  c.fill()
  c.clip()
  for (let i = 0; i < 11; i++) {
    const ink = i % 3 === 0 && id % 2 === 0 ? '#1d283a' : '#ff5220'
    oval(c, ink, 43 - r(i + id * 63) * 98, r(i + id * 72) * 44 - 22, 6 + r(i) * 12, 10, i)
  }
  for (const side of [-1, 1]) oval(c, '#191d2c', 51, 12 * side, 3)
  box(c, fade(c, -25, 24, '#38091b45', '#fffae22b', '#38091b59'), -76, -26, 150, 52)
  c.restore()
}

export function koiPond(c: Pen, f: Frame) {
  const { t, r } = f
  box(c, radial(c, 533, 325, 633, '#2b999a', '#0b5d6e', '#041e36'), 0, 0, 960, 540)
  for (let i = 0; i < 105; i++) {
    const x = r(i) * 990
    const y = r(i + 110) * 563
    oval(c, '#c7fff315', x + Math.sin(i + t * 0.4) * 22, y, 11 + r(i + 7) * 61, 15, i)
  }
  for (let i = 0; i < 5; i++) koi(c, f, i, 0.72 + r(i + 265) * 0.67)
  for (let i = 0; i < 19; i++) {
    const x = (i % 2 ? 871 : 44) + 226 * (r(i + 190) - 0.5) + Math.sin(i + t * 0.35) * 6
    const y = r(i + 202) * 552
    const radius = 23 + r(i + 313) * 59
    oval(c, '#00333566', x + 5, y + 10, radius)
    c.beginPath()
    c.moveTo(x, y)
    c.arc(x, y, radius, i + 0.29, i + tau)
    c.fillStyle = radial(c, x, y, radius, '#9cb940', '#3b973e', '#1c7950')
    c.fill()
    for (let j = 0.41; j < tau; j += tau / 12) {
      line(c, '#e2f4684a', 0.9, x, y, x + Math.cos(j + i) * radius, y + Math.sin(j + i) * radius)
    }
    if (i % 4 === 0) {
      for (let j = 0; j < 15; j++) {
        const a = j * 2.39 + 0.09 * t
        const w = 17 - j * 0.5 + f.level * 4
        oval(c, j < 9 ? '#ff8e9e' : '#ffdedf', x + w * Math.cos(a), y + w * Math.sin(a), w, 8, a)
      }
      oval(c, '#ffcd44', x, y, 7)
    }
  }
  for (let i = 0; i < 7; i++) {
    const a = wrap(t * 0.35 + r(i + 650), 1)
    c.globalAlpha = (1 - a) * 0.46
    c.beginPath()
    c.arc(960 * r(i + 28), 540 * r(i + 49), a * 91, 0, tau)
    c.strokeStyle = '#d4ffff'
    c.lineWidth = 1.4
    c.stroke()
  }
  c.globalAlpha = 1
}

function jelly(c: Pen, t: number, phase: number, pink: boolean) {
  const pulse = Math.sin(phase + t * 2.1)
  const ink = pink ? '#ff92ea' : '#60ffe9'
  for (let i = 0; i < 22; i++) {
    const strand = []
    const length = 79 + 61 * (1 + Math.sin(i * 19))
    for (let h = 0; h < length; h += 4) {
      const x = Math.sin(i * 81) * (39 - h * 0.09) + (7 + h * 0.05) * Math.sin(h * 0.061 + i + phase - t * 3)
      strand.push(x - h * 0.12, h)
    }
    line(c, ink + (i % 3 ? '8a' : '52'), i % 3 ? 1.5 : 4, ...strand)
  }
  glow(c, 0, 0, 120, ink + '61')
  c.scale(1 - pulse * 0.08, 1 + pulse * 0.09)
  c.beginPath()
  c.arc(0, 0, 65, Math.PI, tau)
  c.bezierCurveTo(65, 20, -65, 20, -65, 0)
  c.fillStyle = radial(c, 0, 0, 66, ink + '37', ink + '94', ink)
  c.fill()
  for (let i = -3; i <= 3; i++) {
    c.beginPath()
    c.moveTo(0, -64)
    c.quadraticCurveTo(i * 22, -61, i * 20, 4)
    c.lineWidth = 2
    c.strokeStyle = '#ffecff88'
    c.stroke()
    oval(c, '#f8fffec7', i * 18, Math.cos(i) * 4, 4, 2.2)
  }
}

export function deepGlow(c: Pen, f: Frame) {
  const { t, r } = f
  sky(c, '#158ea0', '#113b67', '#101940', '#07081f')
  for (let i = 0; i < 17; i++) {
    const x = 90 + 948 * r(i) + Math.sin(t * 0.4 + i) * 14
    shape(c, fade(c, 0, 399, '#83ffef24', '#51d3ff00'), x, 0, x + r(i + 19) * 104, 0, x - 76, 399, x - 256, 399)
  }
  for (let i = 0; i < 220; i++) {
    const y = wrap(590 * r(i) - t * (6 + r(137 + i) * 31), 590) - 21
    oval(c, '#c2fffb65', r(i + 312) * 960 + Math.sin(i + t * 0.77) * 9, y, r(i + 365) * 2 + 0.27)
  }
  for (let i = 0; i < 8; i++) {
    const size = i === 7 ? 1.4 : 0.28 + i * 0.095
    const x = i === 7 ? 480 + 92 * r(206) : 72 + (i % 4) * 259 + r(i + 17) * 92
    const y = i === 7 ? 209 + Math.sin(t / 4) * 47 : wrap(r(i + 38) * 891 - t * (8 + size * 8), 891) - 200
    c.save()
    c.translate(x + Math.sin(i + t * 0.38) * 34, y)
    c.rotate(Math.cos(t * 0.6 + i) * 0.18)
    c.scale(size + f.beat * 0.04, size)
    jelly(c, t, i * 5, i % 3 === 1)
    c.restore()
  }
}

export function lighthouse(c: Pen, f: Frame) {
  const { t, r } = f
  sky(c, '#14234a', '#346691', '#e0ab96', '#285177')
  stars(c, f, 163, 228)
  const moon = 174 + 121 * r(189)
  glow(c, moon, 154, 146, '#ffe9b992')
  oval(c, '#fff3cb', moon, 154, 44)
  ridge(c, f, '#3f5370', 325, 83, t * 2, 9)
  box(c, fade(c, 336, 540, '#5b88a3', '#163353'), 0, 321, 960, 219)
  shape(c, '#162538', 462, 531, 550, 378, 623, 311, 672, 288, 837, 295, 960, 336, 960, 540)
  shape(c, '#253844', 563, 373, 589, 342, 690, 295, 791, 298, 646, 329, 637, 369)
  c.save()
  c.translate(741, 306)
  shape(c, gradient(c, -36, 0, 35, 0, '#ffe9bc', '#e1cdaf', '#716177'), -39, 0, -21, -161, 21, -161, 39, 0)
  for (const y of [-132, -64]) {
    const w = 39 + y * 0.11
    shape(c, '#b2393e', -w, y, w, y, w + 3, y + 30, -w - 3, y + 30)
  }
  box(c, '#142437', -36, -168, 72, 11)
  box(c, '#141a30', -23, -207, 46, 41)
  box(c, '#ffe89f', -19, -204, 38, 33)
  shape(c, '#19213c', -32, -206, 0, -230, 32, -206)
  box(c, '#1a2740', -1.5, -245, 3, 27)
  for (let i = 0; i < 3; i++) box(c, '#31304c', -5, -145 + i * 57, 10, 22)
  c.translate(0, -187)
  c.rotate(Math.sin(t * 0.66) * 0.34 - 0.09)
  shape(c, gradient(c, 0, 0, -827, 0, '#fff6c5d9', '#fff3bd00'), 0, -13, -870, -87, -870, 84, 0, 13)
  glow(c, 0, 0, 52 + f.beat * 29, '#ffd575e6')
  oval(c, '#fff8cd', 0, 0, 14)
  c.restore()
  for (let j = 0; j < 11; j++) {
    const pts: number[] = []
    const h = 335 + 20 * j
    for (let x = -10; x <= 980; x += 10) {
      const crest = Math.sin(x * 0.029 + j * 19 + t * 2.5) + Math.sin(x * 0.081 - j - t * 2)
      pts.push(x, h + crest * (2 + j + 4 * f.bass))
    }
    c.save()
    c.beginPath()
    c.moveTo(0, 310)
    c.lineTo(680, 310)
    c.lineTo(470, 428)
    c.lineTo(960, 477)
    c.lineTo(960, 540)
    c.lineTo(0, 540)
    c.clip()
    shape(c, fade(c, h - 15, h + 31, '#377990', '#0e2947'), ...pts, 960, 550, 0, 550)
    line(c, '#c6e7ed87', 1 + j * 0.19, ...pts)
    c.restore()
  }
}
