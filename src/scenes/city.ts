import { box, fade, glow, gradient, line, oval, ridge, shape, sky, stars, tau, wrap } from './draw.ts'
import type { Frame, Pen } from './draw.ts'

export function neonDrive(c: Pen, f: Frame) {
  const { r, t } = f
  sky(c, '#110632', '#751278', '#fe4494', '#30063e')
  stars(c, f, 160, 213)
  glow(c, 480, 211, 303, '#ff4535ec')
  c.save()
  c.beginPath()
  c.arc(480, 204, 127 + f.bass * 6, 0, tau)
  c.clip()
  const sun = fade(c, 74, 296, '#fff580', '#ff8e51', '#ff187f')
  box(c, sun, 340, 70, 280, 106)
  for (let i = 0; i < 9; i++) box(c, sun, 340, 178 + i * 15, 280, 13 - i * 1.4)
  c.restore()
  ridge(c, f, '#621068', 282, 74, 0, 56)
  ridge(c, f, '#240e51', 296, 42, 0, 128)
  for (const side of [-1, 1]) {
    c.save()
    c.translate(480, 303)
    c.scale(side, 1)
    for (let i = 0; i < 24; i++) {
      const depth = wrap(i / 24 + t * 0.13, 1) ** 2
      const x = 48 + depth * 507
      const w = 14 + depth * 101
      const h = (0.17 + depth) * (106 + r(i * side + 55) * 276)
      box(c, '#150f39', x, -h, w, h + 1)
      box(c, side === 1 ? '#f621bb' : '#6140ed', x, -h, 1 + depth * 2, h)
      for (let k = 0; k < 14; k++) {
        if (r(k * 24 + i) < 0.74) box(c, '#b667fe85', x + 0.1 * w, -h * (k + 1) / 15, 0.48 * w, 0.017 * h)
      }
    }
    c.restore()
  }
  box(c, fade(c, 303, 540, '#6a1573', '#190c37', '#100b29'), 0, 303, 960, 237)
  for (let i = -18; i <= 18; i++) line(c, '#cc1eaf', 1.6, 480 + i * 32, 303, 480 + i * 245, 540)
  for (let i = 0; i < 17; i++) {
    const p = wrap(i / 17 + t * 0.52, 1)
    box(c, '#eb27e8', 0, 303 + p ** 3 * 239, 960, 0.45 + 2.6 * p)
  }
  shape(c, fade(c, 304, 540, '#341650', '#120924'), 449, 303, 511, 303, 873, 540, 87, 540)
  for (const side of [-1, 1]) {
    line(c, '#48caff', 4, 480 + side * 31, 303, 480 + side * 393, 540)
    for (let i = 0; i < 10; i++) {
      const p = wrap(i * 0.1 + t * 0.45, 1) ** 2
      const x = 480 + side * (10 + 133 * p)
      const y = 303 + 238 * p
      line(c, '#ffb7fd', 0.5 + p * 5, x, y, x + side * p * 27, y + p * 49)
      const pole = 480 + side * (47 + 483 * p)
      box(c, '#1b1033', pole, y - 257 * p, 2 + 4 * p, 257 * p)
      line(c, '#63ecff', 1 + p * 6, pole, y - 257 * p, pole - side * 71 * p, y - 257 * p)
      glow(c, pole - side * 49 * p, y - 257 * p, 2 + p * 78, '#37a9ff62')
    }
  }
  glow(c, 480, 304, 71 + f.beat * 30, '#ffc3c3bf')
  c.save()
  c.translate(480 + Math.sin(t * 0.72) * 27, 434 + Math.sin(t * 9))
  oval(c, '#0a0619', 0, 26, 137, 13)
  for (const x of [-93, 70]) box(c, '#08051c', x, -18, 23, 44)
  shape(c, '#09091f', -100, 16, -111, -18, -74, -52, 74, -52, 111, -18, 100, 16)
  shape(c, fade(c, -50, -24, '#ac2da8', '#242051'), -89, -22, -68, -49, 68, -49, 89, -22)
  line(c, '#ef55ff', 2.5, -111, -19, -74, -52, 74, -52, 111, -19, -111, -19)
  for (const s of [-1, 1]) {
    for (let k = 0; k < 5; k++) box(c, '#ff456e', (23 + 16 * k) * s, -11, 13 * s, 9)
    glow(c, 61 * s, -6, 49 + f.bass * 25, '#ff0c61ae')
  }
  box(c, '#f5b68b', -13, -5, 26, 9)
  c.restore()
}

export function rainGlass(c: Pen, f: Frame) {
  const { r, t } = f
  sky(c, '#111428', '#1d2d48', '#351a35', '#0d0e23')
  const colors = ['#00caff', '#f64377', '#ff6135', '#ffb03d', '#4063fb', '#21ffdd']
  for (let i = 0; i < 125; i++) {
    const tint = colors[Math.floor(r(450 + i) * colors.length)]
    const size = 10 + r(105 + i) ** 2 * 52
    const x = wrap(r(i) * 1130 - t * (6 + size * 0.32), 1130) - 86
    const y = 38 + r(235 + i) * 404
    c.globalAlpha = (0.36 + r(801 + i) * 0.48) * (0.82 + 0.18 * f.beat)
    glow(c, x, y, size * 1.94, tint + 'a0')
    oval(c, tint + '75', x, y, size)
    if (y > 266) oval(c, tint + '57', x, y + 137, size * 0.42, size * 2.7)
  }
  c.globalAlpha = 1
  for (let i = 0; i < 341; i++) {
    const size = 1.5 + r(67 + i) ** 4 * 10
    const angle = 0.06 + r(i + 15) * 0.059
    const y = wrap(r(i + 377) * 670 + size ** 2 * t * 0.78, 670) - 35
    const x = r(44 + i) * 1050 - 10 - y * angle
    if (size > 6) {
      line(c, gradient(c, x, y, x, y - 83, '#b0e9ff52', '#4ebeff00'), size * 0.6, x, y, x + 75 * angle, y - 87)
    }
    oval(c, '#120f1f9a', x, y, size * 0.75, size * 1.16, angle)
    oval(c, '#ceefffc2', x + size * 0.05, y + size * 0.69, size * 0.55, size * 0.29, -0.39)
    oval(c, '#ffffffbb', x - size * 0.37, y - size * 0.31, size * 0.14, size * 0.23, 0.43)
  }
}
