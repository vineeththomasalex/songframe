import { birds, box, fade, glow, gradient, line, oval, pine, ridge, ripples, shape, sky, stars, tau, wrap } from './draw.ts'
import type { Frame, Pen } from './draw.ts'

export function northernLights(c: Pen, f: Frame) {
  const { t, r } = f
  sky(c, '#070f30', '#103b69', '#47b6be', '#9cb6dc')
  stars(c, f, 370, 310)
  for (let band = 0; band < 3; band++) {
    const phase = r(19 + band) * 3 + 0.21 * t
    const tint = band === 0 ? '#8271ff' : band === 1 ? '#20f4cc' : '#71ffb7'
    const curtain = fade(c, 0, 1, tint + '00', tint + '1a', tint + '40', tint + 'a9', tint + '00')
    for (let x = 0; x < 960; x += 5) {
      const wave = Math.sin(x * 0.009 + phase) + 0.38 * Math.sin(x * 0.022 + phase * 2)
      const y = 122 + 48 * band + 45 * wave
      const h = 105 + Math.sin(x * 0.016 + t * 0.4) * 44 + 64 * f.bass + r(x) * 12
      c.save()
      c.translate(x, y - h)
      c.scale(5, h + 14)
      c.globalAlpha = (0.75 + Math.sin(x * 0.18 + t) * 0.12 + 0.13 * r(x + 965)) * (0.82 + f.high * 0.18)
      box(c, curtain, 0, 0, 1, 1)
      c.restore()
    }
  }
  ridge(c, f, '#467198', 301, 69, t * 3, 7)
  for (let i = 0; i < 9; i++) {
    const x = i * 139 - 60 + r(i) * 57
    const h = 65 + r(i + 9) * 98
    const y = 366 - h
    shape(c, '#335575', x - 160, 375, x, y, x + 160, 375)
    shape(c, '#8dc1d3', x, y, x + 48, y + h * 0.33, x + 27, y + h * 0.26,
      x + 35, y + h * 0.41, x + 2, y + h * 0.18, x - 15, y + h * 0.26, x - 9, y + h * 0.13, x - 71, y + h * 0.47)
    shape(c, '#183455', x + 2, y + h * 0.18, x + 44, 371, x + 126, 371, x + 45, y + h * 0.49)
  }
  ridge(c, f, '#102947', 349, 41, t * 7, 4)
  box(c, fade(c, 364, 540, '#5481a3', '#194766', '#08223c'), 0, 364, 960, 179)
  for (let i = 0; i < 100; i++) {
    const x = r(i) * 960
    const y = 364 + r(i + 60) * 176
    box(c, '#86f9db29', x + Math.sin(t + i) * 17, y, r(i + 200) * 60, 1)
  }
  ripples(c, f, 365, 511 + 88 * Math.sin(t * 0.14), '#4ae1bd')
  for (let i = 0; i < 2; i++) {
    c.save()
    if (i) { c.translate(960, 0); c.scale(-1, 1) }
    const width = i ? 395 : 291
    shape(c, '#07172c', 0, 374, width, 374, width * 0.34, 420, 0, 440)
    for (let j = 0; j < 29; j++) {
      const x = r(j + i * 39) * width
      pine(c, x, 388, 23 + (width - x) * r(j + 348 + i) * 0.51, '#081a31')
    }
    c.restore()
  }
  for (let i = 0; i < 7; i++) {
    pine(c, i < 4 ? i * 49 : 958 - (i - 4) * 46, 580, 150 + r(890 + i) * 235, '#050f22')
  }
}

function balloon(c: Pen, x: number, y: number, scale: number, blue: boolean, heat: number) {
  c.save()
  c.translate(x, y)
  c.scale(scale, scale)
  for (let i = -2; i <= 2; i++) line(c, '#53313b', 1, i * 10, 61, i * 4, 95)
  box(c, '#583236', -10, 93, 20, 13)
  box(c, '#ac5033', -10, 93, 20, 3)
  c.beginPath()
  c.moveTo(-13, 74)
  c.bezierCurveTo(-24, 43, -69, 25, -69, -17)
  c.bezierCurveTo(-69, -105, 69, -105, 69, -17)
  c.bezierCurveTo(69, 25, 24, 43, 13, 74)
  c.closePath()
  c.fillStyle = blue ? '#233a53' : '#ab3843'
  c.fill()
  c.save()
  c.clip()
  for (const side of [-1, 1]) {
    c.save()
    c.scale(side, 1)
    for (const w of [55, 21]) {
      c.beginPath()
      c.moveTo(0, -83)
      c.bezierCurveTo(w, -76, w * 1.38, -18, w * 0.63, 19)
      c.quadraticCurveTo(w * 0.19, 60, w * 0.17, 74)
      c.lineTo(w * 0.08, 74)
      c.bezierCurveTo(w * 0.12, 15, w, -36, 0, -83)
      c.fillStyle = blue ? '#ef974e' : '#ffd785'
      c.fill()
    }
    c.restore()
  }
  box(c, gradient(c, -69, 0, 68, 0, '#46133688', '#712b3700', '#ffd08e77'), -73, -90, 146, 171)
  box(c, '#63253790', -75, 45, 150, 8)
  c.restore()
  oval(c, '#63303d', 0, 74, 13, 3)
  glow(c, 0, 67, 22 + 27 * heat, '#ffb334c5')
  oval(c, '#ffe58c', 0, 77, 2, 4 + 4 * heat)
  c.restore()
}

export function desertAir(c: Pen, f: Frame) {
  const { t, r } = f
  sky(c, '#ad4262', '#ff9661', '#ffcf84', '#ffe5b7')
  const sun = 584 + r(12) * 147
  glow(c, sun, 216, 224, '#fff2a7')
  oval(c, '#fff7c6', sun, 216, 82)
  birds(c, f, 457, 129, '#7d3749')
  ridge(c, f, '#cb725b', 311, 91, 4 * t, 7)
  ridge(c, f, '#a1494b', 341, 56, 6 * t, 9)
  for (let i = 0; i < 6; i++) {
    const x = wrap(i * 220 + t * (2 + i), 1220) - 110
    balloon(c, x, 83 + r(i + 60) * 171 + Math.sin(t * 0.4 + i) * 9, 0.16 + r(i + 36) * 0.33, i % 2 === 1, f.beat)
  }
  for (let i = 0; i < 5; i++) {
    const h = 330 + i * 45
    const x = 465 + 235 * Math.sin(i * 3.9 + t * 0.055 + r(12))
    c.fillStyle = fade(c, h - 47, h + 79, i > 2 ? '#da673f' : '#ffbb60', i > 2 ? '#642538' : '#cd5538')
    c.beginPath()
    c.moveTo(0, h + 15)
    c.bezierCurveTo(x * 0.6, h + 60, x * 0.77, h - 52, x, h - 46)
    c.bezierCurveTo(x + 117, h - 32, x + 180, h + 38, 960, h - 6)
    c.lineTo(965, 546)
    c.lineTo(0, 546)
    c.fill()
    c.fillStyle = i > 2 ? '#692039' : '#a23a39'
    c.beginPath()
    c.moveTo(x, h - 46)
    c.bezierCurveTo(x - 77, h - 55, x + 20, h + 8, x - 453, h + 79)
    c.lineTo(0, h + 90)
    c.lineTo(0, h + 15)
    c.bezierCurveTo(x * 0.6, h + 60, x * 0.77, h - 52, x, h - 46)
    c.fill()
  }
  balloon(c, 236 + r(132) * 123 + Math.sin(t / 7) * 67, 189 + Math.sin(t * 0.44) * 13, 1.14 + f.level * 0.07, false, f.beat)
}

function torii(c: Pen, x: number, y: number, scale: number) {
  c.save()
  c.translate(x, y)
  c.scale(scale, scale)
  for (const s of [-1, 1]) {
    line(c, '#942137', 22, 79 * s, 0, 69 * s, -190)
    line(c, '#ee513d', 7, 79 * s + 5, 0, 69 * s + 5, -188)
    box(c, '#341733', 79 * s - 12, -30, 24, 31)
  }
  box(c, '#bb2e36', -114, -150, 228, 14)
  box(c, '#a72834', -119, -193, 238, 21)
  shape(c, '#30182e', -146, -209, -96, -200, 96, -200, 146, -209, 131, -187, -131, -187)
  box(c, '#46203d', -14, -184, 28, 39)
  box(c, '#df874e', -9, -179, 18, 30)
  box(c, '#54213d', -7, -177, 14, 26)
  c.restore()
}

export function sakura(c: Pen, f: Frame) {
  const { r, t } = f
  sky(c, '#936296', '#f4a5b7', '#ffdfca', '#f4afa7')
  const sun = 470 + 108 * r(72)
  glow(c, sun, 207, 175, '#fff0bc')
  oval(c, '#fffbdf', sun, 208, 65)
  shape(c, '#af719a', 92, 355, 306, 233, 354, 194, 392, 196, 432, 231, 636, 349)
  shape(c, '#fddfcf', 286, 245, 354, 194, 392, 196, 456, 247, 394, 224, 402, 238, 372, 218, 361, 234, 344, 221)
  ridge(c, f, '#855580', 308, 64, 3 * t, 32)
  ridge(c, f, '#53345f', 329, 40, 5 * t, 45)
  box(c, fade(c, 342, 540, '#facca8', '#b47399', '#563163'), 0, 342, 960, 198)
  ripples(c, f, 342, sun, '#ffefd3')
  birds(c, f, 712, 116, '#623159')
  for (let i = 0; i < 48; i++) {
    const x = r(i + 27) * 960
    const y = 345 + r(i) * 195
    box(c, '#632f5259', x + Math.sin(t * 1.9 + i) * 10, y, 20 + 40 * r(i + 137), 1.5)
  }
  c.save()
  c.translate(0, 802)
  c.scale(1, -1)
  c.globalAlpha = 0.23
  torii(c, 587, 401, 1.12)
  c.restore()
  torii(c, 587, 401, 1.12)
  for (let i = 0; i < 12; i++) {
    const x = 170 + (i % 2 ? -1 : 1) * (54 + r(401 + i) * 84)
    oval(c, '#3c1f42', x, 413 + i * 14, 91, 13)
  }
  const wood = '#381831'
  shape(c, wood, 0, 540, 0, 36, 118, 108, 232, 45, 184, 106, 101, 159, 49, 246, 93, 385, 199, 540)
  line(c, wood, 18, 74, 194, 189, 115, 388, 81, 534, -8)
  line(c, wood, 11, 172, 127, 255, 150, 320, 186)
  line(c, wood, 7, 340, 91, 511, 71, 600, 21)
  const pink = ['#a82f60', '#f2779b', '#ffb2be', '#ffe1d2']
  for (let i = 0; i < 490; i++) {
    const x = r(33 + i) * 628
    const y = r(822 + i) * 149 - 25 + 39 * Math.sin(x / 118) - x * 0.07
    oval(c, pink[i % 4], x, y + Math.sin(t + i) * 1.6, 2 + r(i + 360) * 13, 6, i)
  }
  for (let i = 0; i < 134; i++) {
    const x = wrap(r(47 + i) * 1060 + t * (16 + r(i + 302) * 29) + Math.sin(i + t) * 19, 1020) - 30
    const y = wrap(r(662 + i) * 620 + t * (20 + r(i) * 28), 620) - 40
    oval(c, pink[1 + i % 3], x, y, 2 + r(i) * 5, 1.2 + f.high, i + t)
  }
}

export function fireflies(c: Pen, f: Frame) {
  const { r, t } = f
  sky(c, '#0d2936', '#167265', '#2ca185', '#081d30')
  glow(c, 491, 192, 283, '#adffe7a6')
  for (let layer = 0; layer < 4; layer++) {
    const ink = ['#207362', '#125452', '#0e353d', '#071c2b'][layer]
    const stride = 48 + 56 * layer
    const travel = (layer + 1) ** 2 * t * 1.3
    const index = Math.floor(travel / stride)
    for (let i = index - 1; i <= index + 1140 / stride; i++) {
      const x = i * stride - travel
      const w = 5 + (layer + 1) * (3 + r(i + 12) * 7)
      const p = x + 55 * Math.sin(i * 5 + layer)
      const ground = 364 + 60 * layer
      shape(c, ink, x - w, ground, p - w / 2, -5, p + w / 2, -5, x + w, ground)
      for (let j = 0; j < 6; j++) {
        const side = j % 2 ? -1 : 1
        const y = 5 + j * 31 + r(i * 53 + j) * 73
        const origin = p + (x - p) * y / ground
        const tx = origin + side * (31 + r(i + j) * 77)
        shape(c, ink, origin, y + w * 0.5, tx, y - 85, origin, y - w * 0.36)
        if (j < 4) oval(c, ink, tx, y - 86, 48 + w, 22 + w / 2, side * -0.18)
      }
    }
    ridge(c, f, ink, 342 + 53 * layer, 60, travel, 32 + layer)
    if (layer === 1) {
      for (let i = 0; i < 14; i++) {
        const x = r(i + 324) * 1050
        shape(c, fade(c, 0, 456, '#ccffe945', '#99ffb300'), x, 0, x + 46, 0, x - 80, 447, x - 227, 447)
      }
    }
  }
  for (let i = 0; i < 70; i++) {
    const x = r(i + 52) * 980 + Math.sin(t * 0.5 + i) * 28
    const y = r(i + 70) * 434 + 85 + Math.sin(t + i * 42) * 20
    const light = (0.55 + 0.44 * Math.sin(t * 2 + i * tau * 0.23)) * (0.83 + 0.17 * f.beat)
    const size = 1 + 2.6 * r(i + 123)
    c.globalAlpha = light
    glow(c, x, y, size * (7 + 4 * f.bass), '#f6ff5e8c')
    oval(c, '#fffda3', x, y, size * 0.77)
  }
  c.globalAlpha = 1
  for (let i = 0; i < 78; i++) {
    const x = r(i + 831) * 960
    const h = r(i + 294) * 64
    oval(c, '#061523', x, 541 - h / 2, 11, 16 + h, Math.sin(i) + Math.sin(t) * 0.06)
  }
}
