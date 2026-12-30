import { box, fade, glow, gradient, line, oval, radial, ridge, shape, sky, stars, tau, wrap } from './draw.ts'
import type { Frame, Pen } from './draw.ts'

function sphere(c: Pen, x: number, y: number, radius: number, color: string) {
  oval(c, color, x, y, radius)
  oval(c, radial(c, x - radius * 0.57, y - radius * 0.6, 1.7 * radius,
    '#fff0cdad', '#180b4700', '#090725b3', '#070728'), x, y, radius)
}

export function planetfall(c: Pen, f: Frame) {
  const { t, r } = f
  sky(c, '#0d0b32', '#542773', '#db6992', '#ffaa7a')
  glow(c, 249, 230, 415, '#fe80595e')
  stars(c, f, 460, 378, 1.4)
  sphere(c, 166 + Math.sin(t / 6) * 41, 142, 34, '#ffb093')
  sphere(c, 781, 156 + Math.cos(t / 7) * 26, 15, '#fdaea7')
  c.save()
  c.translate(470 + r(278) * 79, 222 + Math.sin(t / 5) * 16)
  c.rotate(-0.27 - r(39) * 0.18)
  for (let side = 0; side < 2; side++) {
    if (side) {
      c.save()
      c.beginPath()
      c.arc(0, 0, 149, 0, tau)
      c.clip()
      box(c, fade(c, -150, 150, '#ffdc95', '#f89578', '#f7748b', '#612e77', '#1c1649'), -151, -151, 302, 302)
      for (let i = 0; i < 65; i++) {
        const y = r(i + 32) * 310 - 155
        c.beginPath()
        c.moveTo(-165, y)
        c.quadraticCurveTo(0, 59 + y, 165, y)
        c.strokeStyle = i % 2 ? '#49206b20' : '#fff2a62e'
        c.lineWidth = r(89 + i) * 9
        c.stroke()
      }
      box(c, radial(c, -93, -105, 263, '#fff4a49e', '#ffe2b000', '#34176857', '#0a0930e9'), -150, -150, 300, 300)
      c.restore()
    }
    for (let j = 0; j < 56; j++) {
      if (j === 12 || (j > 32 && j < 37)) continue
      const a = 188 + 2 * j
      c.beginPath()
      c.ellipse(0, 0, a, a * 0.235, 0, side ? 0 : Math.PI, side ? Math.PI : tau)
      c.strokeStyle = j < 32 ? '#ffdab0' : '#ff92ac'
      c.lineWidth = 0.74 + r(930 + j) * 1.9
      c.globalAlpha = 0.27 + r(300 + j) * 0.57
      c.stroke()
    }
    c.globalAlpha = 1
  }
  c.restore()
  glow(c, 296, 369, 141 + f.bass * 57, '#ff946cee')
  ridge(c, f, '#75396f', 420, 75, t * 5, 82)
  ridge(c, f, '#392154', 447, 98, t * 13, 43)
  ridge(c, f, '#181231', 498, 85, t * 24, 27)
}

export function warpSpeed(c: Pen, f: Frame) {
  const { t, r } = f
  const x = 480 + Math.sin(t * 0.6) * 122
  const y = 270 + Math.cos(t * 0.91) * 59
  box(c, radial(c, x, y, 610, '#aeffff', '#0067b7', '#111566', '#1f0c47', '#05071a'), 0, 0, 960, 540)
  c.save()
  c.translate(x, y)
  c.rotate(t * 0.2)
  const inks = ['#69efef', '#6ab6ff', '#d2e5ff', '#845aff', '#ff86e2']
  for (let i = 0; i < 870; i++) {
    const a = tau * r(i + 98)
    const z = wrap(r(i) + t * (0.47 + r(i + 10) * 0.46), 1)
    const d = 12 + z ** 4 * 911
    const end = d * (1.05 + r(480 + i) * 0.64 + f.beat * 0.47)
    const dx = Math.cos(a), dy = Math.sin(a)
    line(c, inks[i % inks.length], z * z * (0.6 + 2 * r(20 + i)) + 0.1, d * dx, d * dy, end * dx, end * dy)
  }
  glow(c, 0, 0, 152 + f.level * 32, '#bfffff')
  glow(c, 0, 0, 51, '#ffffff')
  c.restore()
}

export function galaxy(c: Pen, f: Frame) {
  const { t, r } = f
  sky(c, '#070726', '#160932', '#09061d')
  stars(c, f, 290)
  c.save()
  c.translate(480 + 31 * Math.sin(t * 0.34), 269)
  c.rotate(-0.29)
  c.scale(1, 0.52)
  glow(c, 0, 0, 440, '#e15b9f75')
  const colors = ['#ffb7cb', '#ffeaa9', '#96b4ff', '#fb92cc', '#b282ff', '#c0b3ff']
  for (let i = 0; i < 3000; i++) {
    const d = r(i) * 482
    const angle = t * (0.16 + 18 / (190 + d)) + i % 4 * tau / 4 + 0.013 * d + r(i + 3400) ** 3
    const x = Math.cos(angle) * d + (r(5331 + i) - 0.5) * 39
    const y = Math.sin(angle) * d + (r(713 + i) - 0.5) * 49
    const size = 0.99 + r(370 + i) ** 6 * (3.3 + f.high * 2)
    box(c, colors[i % colors.length], x, y, size, size * 1.65)
    if (i % 33 === 0) glow(c, x, y, 61 + f.bass * 23, i % 2 ? '#675cff4c' : '#ff53b057')
  }
  glow(c, 0, 0, 164 + f.level * 51, '#ffb062e2')
  glow(c, 0, 0, 85, '#ffefc1')
  glow(c, 0, 0, 40, '#ffffff')
  c.restore()
}

export function orrery(c: Pen, f: Frame) {
  const { t, r } = f
  sky(c, '#071725', '#132942', '#081726')
  stars(c, f, 283)
  c.save()
  c.translate(480, 270)
  c.rotate(-0.16 + Math.sin(t * 0.12) * 0.09)
  glow(c, 0, 0, 167 + 49 * f.bass, '#ff8c34ab')
  oval(c, radial(c, -9, -13, 52, '#fffee4', '#ffbf3b', '#ff7127'), 0, 0, 43 + f.beat * 2)
  const planets = ['#dde4e2', '#e88363', '#26cbbe', '#f37163', '#e8993a', '#8886f5', '#78d8f4']
  for (let i = 0; i < planets.length; i++) {
    const radius = 81 + 58 * i
    const phase = r(i + 6) * tau + (1.2 / (i + 1)) * t
    const h = radius * 0.56
    c.beginPath()
    c.ellipse(0, 0, radius, h, 0, 0, tau)
    c.strokeStyle = '#b8f1f950'
    c.lineWidth = 1.5
    c.stroke()
    c.beginPath()
    c.ellipse(0, 0, radius, h, 0, phase - 0.46, phase)
    c.strokeStyle = planets[i]
    c.lineWidth = 2.7
    c.stroke()
    const x = Math.cos(phase) * radius, y = Math.sin(phase) * h
    const size = 9 + r(i + 887) * 15
    sphere(c, x, y, size, planets[i])
    if (i === 4 || i === 6) {
      const a = t * 1.9 + i
      sphere(c, x + (size + 13) * Math.cos(a), y + (size + 13) * Math.sin(a), 5.6, '#e8ce99')
    }
  }
  c.restore()
}

export function liftoff(c: Pen, f: Frame) {
  const { t, r } = f
  sky(c, '#120e42', '#473aa1', '#408fcc', '#77e5eb')
  stars(c, f, 215, 428, 11)
  for (let i = 0; i < 42; i++) {
    const x = wrap(r(i) * 1400 - t * 85, 1400) - 159
    const y = wrap(r(i + 98) * 900 + t * 114, 900) - 250
    line(c, '#ccf7ff77', 1.2, x, y, x - 21, y + 27)
  }
  sphere(c, 206, 117, 74, '#ffc778')
  oval(c, radial(c, 574, 1248, 889, '#0c1743', '#305aa9', '#156aaf', '#67e5e9', '#ecfffb'), 260, 1301, 928)
  c.save()
  c.translate(484 + 66 * Math.sin(t * 0.66), 240 + 29 * Math.cos(t))
  c.rotate(0.61 + Math.sin(t * 0.83) * 0.11)
  for (let i = 0; i < 125; i++) {
    const y = wrap(r(i + 311) * 460 + 296 * t, 460)
    const x = (r(i + 99) - 0.5) * y * 0.61
    oval(c, i % 2 ? '#f8c5f0b0' : '#b398f9ba', x, 114 + y, 10 + y * 0.14)
  }
  const flame = 174 + f.bass * 81 + 8 * Math.cos(26 * t)
  shape(c, '#ff7045', -24, 76, 24, 76, 0, flame)
  shape(c, '#fff5ac', -16, 76, 16, 76, 0, flame - 32)
  glow(c, 0, 117, 80, '#ffd245b8')
  shape(c, '#ef4561', -68, 89, -54, 20, 0, -13, 54, 20, 68, 89, 0, 48)
  box(c, '#283256', -21, 63, 42, 20)
  oval(c, gradient(c, -34, 0, 34, 0, '#a1b3dd', '#ffffff', '#f8f7ff'), 0, -15, 37, 92)
  shape(c, '#ff4663', -31, -64, 0, -133, 31, -64)
  oval(c, '#334273', 0, -29, 23)
  oval(c, '#4eddfa', 0, -29, 16)
  oval(c, '#e1f4ff', 6, -34, 6)
  box(c, '#eb3d67', -33, 21, 66, 12)
  c.restore()
}
