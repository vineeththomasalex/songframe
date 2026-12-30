import { box, fade, glow, gradient, line, oval, radial, shape, sky, tau, wrap } from './draw.ts'
import type { Frame, Pen } from './draw.ts'

export function silkWaves(c: Pen, f: Frame) {
  const { t, r } = f
  sky(c, '#080627', '#170c39', '#060924')
  glow(c, 691, 243, 343, '#49219e67')
  const ribbons = [
    ['#24ffe0', '#03a8ff', '#4522ef', '#048dff'],
    ['#3e4aff', '#aa32f8', '#fc41ac', '#ff874e'],
    ['#ffce81', '#ff52a1', '#7759ff', '#30dfe8'],
  ]
  c.globalCompositeOperation = 'lighter'
  for (const [i, colors] of ribbons.entries()) {
    const fill = gradient(c, 0, 180, 960, 351, ...colors)
    const offset = i * 2.3 + r(i + 481) * 2.1
    c.strokeStyle = fill
    c.lineWidth = 1.6 + f.beat * 0.5
    // Stroke neighboring strands together to avoid a full gradient pass per line.
    for (let j = 0; j < 28; j++) {
      const a = j / 27
      if (j % 4 === 0) c.beginPath()
      for (let x = 0; x <= 960; x += 10) {
        const y = 265 + 49 * (i - 1) + 87 * Math.sin(x * 0.006 + t * 0.61 + offset + a * 1.9)
          + (31 + f.bass * 39) * Math.sin(x * 0.012 - t * 1.1 + a * 1.6 + offset)
          + 43 * Math.cos(a * 3 + x * 0.017 + t + i * 2) * (0.47 + f.high)
        if (x === 0) c.moveTo(x, y)
        else c.lineTo(x, y)
      }
      if (j % 4 === 3) {
        c.globalAlpha = 0.34 + a ** 6 * 0.59
        c.stroke()
      }
    }
  }
  c.globalAlpha = 1
  for (let i = 0; i < 70; i++) {
    oval(c, '#917ae660', wrap(r(i) * 985 + 14 * t, 985) - 13, r(i + 895) * 540, 0.54 + r(i + 284) * 1.89)
  }
}

export function vinyl(c: Pen, f: Frame) {
  const { t, r } = f
  sky(c, '#fba162', '#fa7267', '#ba3d68')
  for (let i = 0; i < 14; i++) {
    const x = i * 70 + 37 + 15 * Math.sin(t + i * 1.7)
    const h = (0.44 + 0.27 * Math.sin(i + t * 2) + f.level * 0.28) * 272
    box(c, '#ffdb8091', x, 270 - h, 23, 2 * h)
  }
  c.save()
  c.translate(440, 270)
  oval(c, '#69274f83', 18, 24, 243)
  oval(c, '#15122a', 0, 0, 246)
  for (let i = 0; i < 47; i++) {
    c.beginPath()
    c.arc(0, 0, 93 + i * 3.2, 0, tau)
    c.lineWidth = i % 8 === 0 ? 2.1 : 0.91
    c.strokeStyle = '#54506c'
    c.stroke()
  }
  for (const a of [0.76, 0.87, 1.04, 3.81, 4.1, 4.56]) {
    c.beginPath()
    c.moveTo(0, 0)
    const angle = a + Math.sin(t + r(33)) * 0.123
    c.arc(0, 0, 242, angle, angle + 0.13)
    c.fillStyle = '#bdb4ea24'
    c.fill()
  }
  c.rotate(t * 2.74)
  oval(c, '#f13a58', 0, 0, 83)
  for (let i = 0; i < 15; i++) {
    c.rotate(tau / 15)
    oval(c, i % 2 ? '#fdc25e' : '#ffed98', 0, 49, 7 + r(i) * 4, 22 + f.beat * 5)
  }
  oval(c, '#281731', 0, 0, 22)
  oval(c, '#efcbad', 0, 0, 8)
  c.restore()
  oval(c, '#522d4c99', 783, 116, 51)
  oval(c, '#252239', 778, 108, 47)
  oval(c, '#524861', 778, 108, 37)
  c.save()
  c.translate(778, 108)
  c.rotate(0.07 * Math.sin(t * 0.34))
  line(c, '#321c35ae', 23, 0, 6, -62, 208, -167, 254)
  line(c, '#ebe1d5', 16, 0, 0, -67, 199, -169, 246)
  oval(c, '#28203a', 0, 0, 13)
  c.rotate(-0.43)
  box(c, '#241d37', -289, 136, 79, 32)
  box(c, '#fc5336', -287, 140, 12, 24)
  c.restore()
}

export function bloom(c: Pen, f: Frame) {
  const { t, r } = f
  sky(c, '#180c31', '#441044', '#180929')
  c.translate(480, 270)
  const count = 9 + Math.floor(5 * r(3))
  const colors = ['#ff447c', '#fa814f', '#fcbd44', '#ffd971', '#f3368d', '#b739bf']
  for (let i = 8; i > 0; i--) {
    const ink = colors[(i + f.shot) % colors.length]
    const size = i * 39 + Math.sin(i + t * 1.67) * 11 + 24 * f.bass
    c.save()
    c.rotate(i + (i % 2 ? 1 : -1) * t * 0.13)
    const fill = fade(c, 0, size, '#170c36', ink + '70', ink)
    for (let j = 0; j < count; j++) {
      c.rotate(tau / count)
      const w = size * 0.31
      c.beginPath()
      c.moveTo(0, size * 0.21)
      c.bezierCurveTo(-w, size * 0.56, -w * 0.51, size * 0.81, 0, size)
      c.bezierCurveTo(w * 0.51, size * 0.81, w, size * 0.56, 0, size * 0.21)
      c.fillStyle = fill
      c.fill()
      c.lineWidth = 1.33
      c.strokeStyle = '#ffe2aa97'
      c.stroke()
      oval(c, '#fff3ab', 0, size * 0.84, 1 + f.high, 4.7)
    }
    c.restore()
  }
  glow(c, 0, 0, 50 + 32 * f.beat, '#ffde65ee')
  oval(c, '#fff3b3', 0, 0, 13)
}

export function lightTunnel(c: Pen, f: Frame) {
  const { r, t } = f
  sky(c, '#100429', '#280937', '#0d0622')
  const x = 480 + 98 * Math.sin(t * 0.87)
  const y = 270 + 67 * Math.sin(t * 0.65)
  glow(c, x, y, 176, '#423feddf')
  const sides = 4 + Math.floor(4 * r(1))
  const inks = ['#24fff9', '#ca42ff', '#ff397b', '#ffae44']
  for (let i = 0; i < 34; i++) {
    const z = wrap(t * 0.29 + i / 34, 1)
    const radius = 12 + z ** 2.7 * 891
    const points: number[] = []
    for (let j = 0; j <= sides; j++) {
      const a = tau * j / sides + t * 0.37 + z + Math.sin(t * 0.63 + z * 7) * 0.23
      points.push(x * (1 - z) + z * 480 + Math.cos(a) * radius, y * (1 - z) + z * 270 + Math.sin(a) * radius)
    }
    const ink = inks[i % inks.length]
    line(c, ink + '19', 24 * z + 0.4, ...points)
    line(c, ink + '31', 11 * z + 0.4, ...points)
    line(c, ink, 0.61 + z * (4 + f.beat * 2), ...points)
  }
}

export function pulseBlocks(c: Pen, f: Frame) {
  const { t, r } = f
  box(c, radial(c, 480, 212, 519, '#26246c', '#110b32', '#070a24'), 0, 0, 960, 540)
  for (let row = 0; row < 19; row++) {
    for (let i = 0; i < 14; i++) {
      const x = i * 78 + (row % 2) * 39 - 37
      const y = 136 + 29 * row
      const d = Math.hypot((x - 480) / 64, row - 9)
      const wave = 0.5 + 0.5 * Math.sin(d * 1.27 - t * 3.1 + r(43) * 7)
      const h = 18 + wave * (61 + f.level * 73) + f.beat * r(row * 15 + i) * 59
      const hue = 173 + i * 8 + row * 2 + wave * 48
      const color = (light: number) => `hsl(${hue} 82% ${light}%)`
      shape(c, color(27), x - 37, y - h, x, y - h + 13, x, y + 13, x - 37, y)
      shape(c, color(43), x + 37, y - h, x, y - h + 13, x, y + 13, x + 37, y)
      shape(c, color(53 + 21 * wave), x - 37, y - h, x, y - h + 13, x + 37, y - h, x, y - h - 13)
      line(c, '#f2f4ff90', 1.45, x - 36, y - h, x, y - h + 13, x + 36, y - h)
    }
  }
}
