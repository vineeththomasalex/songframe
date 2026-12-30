import { birds, box, fade, glow, gradient, line, oval, ridge, ripples, shape, stars, wrap } from './draw.ts'
import type { Frame, Pen } from './draw.ts'

function dusk(c: Pen, f: Frame) {
  const { t, r } = f
  const sun = 594 + r(404) * 130 - Math.sin(t / 25) * 42
  const y = 190 + r(405) * 38
  box(c, fade(c, 0, 313, '#161948', '#394691', '#8862b3', '#e6779b', '#ff9d76', '#ffd7a1'), 0, 0, 960, 540)
  glow(c, sun, y, 315, '#ffb061b0')
  stars(c, f, 200, 173)
  line(c, gradient(c, 319, 81, 423, 39, '#fff7dbed', '#fff7db00'), 1.5, 319, 81, 423, 39)
  glow(c, 319, 81, 5, '#ffe2b9')
  glow(c, sun, y, 103 + 14 * f.bass, '#fff2a1cd')
  oval(c, fade(c, y - 57, y + 57, '#fffae4', '#ffce86'), sun, y, 54)

  // Long, broken ribbons of cloud with illuminated lower edges.
  for (let i = 0; i < 36; i++) {
    const x = wrap(r(i + 44) * 1470 - t * (1 + r(i) * 4), 1470) - 255
    const h = 50 + r(90 + i) * 198
    const w = 40 + r(i + 167) * 190
    c.save()
    c.translate(x, h)
    c.rotate(-0.06)
    c.scale(w / 200, (0.24 + r(i + 50) * 0.68) * w / 200)
    shape(c, h < 145 ? '#5148896b' : '#c4679272',
      -102, 1, -63, -3, -40, -9, -16, -9, -2, -12, 14, -9, 38, -8, 49, -4, 86, -2, 104, 0, 9, 2)
    shape(c, '#ffbd9f81', -103, 1, -22, 0, 100, 0, 23, 2.5, -19, 4)
    box(c, '#ffceb37a', 7, 6, 70, 1)
    c.restore()
  }
  birds(c, f, 431, 129, '#33264b')
  ridge(c, f, '#ae6394', 268, 58, t * 3, 65)
  ridge(c, f, '#795389', 283, 46, t * 6, 96)

  for (let layer = 0; layer < 2; layer++) {
    const step = layer ? 21 : 12
    const scroll = (layer ? 14 : 9) * t
    const index = Math.floor(scroll / step)
    const wall = layer ? '#493e70' : '#715487'
    for (let k = index - 1; k < index + 963 / step + 1; k++) {
      const x = k * step - scroll
      const w = step * (0.72 + r(k + 16) * 0.7)
      const h = 18 + r(k + layer * 717) ** 2 * (47 + 74 * (0.5 + 0.5 * Math.cos(k * step / 136)))
      const top = 326 - h
      box(c, wall, x, top, w, h)
      box(c, wall, x + 3, top - 4, w / 2, 4)
      box(c, '#ffac9155', x + w - 2, top, 2, h)
      if (h > 73) {
        box(c, wall, x + w / 2, top - 24, 1.6, 22)
        oval(c, '#ffd990', x + w / 2, top - 24, 1)
      }
      for (let j = 0; j < h / 6; j++) {
        if (r(k * 71 + j) < 0.43) box(c, '#ffe198ac', x + 3, top + j * 6 + 3, w * 0.27, 1.6)
        if (r(k * 62 + j) < 0.31) box(c, '#ffa6b2aa', x + w * 0.62, top + j * 6 + 3, 3, 1.6)
      }
    }
  }
  box(c, fade(c, 310, 540, '#f69b8c', '#75578e', '#343365', '#151935'), 0, 323, 960, 217)
  for (let i = 0; i < 370; i++) {
    const x = wrap(r(i) * 1000 - t * 12, 1000) - 40
    box(c, i % 3 ? '#3329586b' : '#ffb59e59', x, 324 + r(i + 1024) * 216, r(i + 637) * 40, 1.3)
  }
  ripples(c, f, 324, sun, '#ffcf8c')
}

function overhead(c: Pen, f: Frame) {
  const ink = '#201c39'
  const stride = 390
  for (let i = -1; i < 4; i++) {
    const x = 40 + i * stride - wrap(f.t * 42, stride)
    box(c, ink, x - 2, 222, 4, 142)
    box(c, ink, x - 8, 231, 58, 3)
    line(c, ink, 2, x, 255, x + 38, 232, x + 43, 261)
    c.beginPath()
    c.moveTo(x + 43, 233)
    c.quadraticCurveTo(x + 230, 277, x + 433, 233)
    c.lineWidth = 1.2
    c.strokeStyle = ink
    c.stroke()
    for (let j = 0; j < 7; j++) {
      const a = j / 7
      box(c, ink, x + 43 + a * stride, 233 + 88 * a * (1 - a), 0.85, 28 - 88 * a * (1 - a))
    }
  }
  box(c, ink, 0, 260, 960, 1.7)
}

function carriage(c: Pen, f: Frame, id: number) {
  const ink = '#101328'
  const front = id === 0
  box(c, ink, -9, 302, 22, 41)
  for (const x of [19, 45, 175, 201]) oval(c, ink, x, 350, 8)
  box(c, '#12132b', 6, 338, 211, 12)
  box(c, '#222038', 65, 347, 84, 7)
  box(c, '#2b2540', 35, 285, 50, 6)
  box(c, '#2b2540', 132, 285, 45, 6)
  if (id % 2) {
    line(c, ink, 2, 128, 286, 98, 273, 115, 261, 143, 274, 128, 286)
    box(c, ink, 102, 260, 29, 2)
  }
  const nose = front ? 244 : 222
  shape(c, fade(c, 289, 346, '#fc9778', '#ab4d62', '#622e50', '#c64a45'),
    0, 345, 0, 297, 6, 289, 210, 289, 220, 295, nose, 327, nose - 2, 341, nose - 8, 345)
  shape(c, '#242039', 2, 300, 219, 300, nose, 327, 1, 327)
  box(c, '#ffca87', 6, 290, 203, 1.4)
  box(c, '#ffae69', 1, 330, nose - 3, 2.5)
  box(c, ink, 1, 341, nose - 5, 4)
  const window = fade(c, 303, 323, '#ffeaad', '#ffb562', '#ed7554')
  for (let j = 0; j < 11; j++) {
    const x = 7 + 18 * j
    const door = j === 1 || j === 2 || j === 8 || j === 9
    if (door) {
      box(c, '#37203b', x - 2, 298, 18, 43)
      box(c, '#994659', x - 1, 299, 16, 41)
    }
    box(c, window, x, 303, door ? 12 : 15, door ? 18 : 20)
    box(c, '#fdf4be', x, 303, door ? 12 : 15, 2)
    if (f.r(id * 37 + j + 445) > 0.48) {
      oval(c, '#633148', x + 8, 315, 3, 3.5)
      oval(c, '#633148', x + 8, 321, 5, 4)
    }
  }
  if (front) {
    shape(c, '#ffa664', 209, 303, 218, 303, 232, 322, 209, 322)
    shape(c, '#332037', 214, 303, 216, 303, 227, 322, 224, 322)
    box(c, ink, 211, 329, 28, 9)
    shape(c, gradient(c, 235, 337, 450, 334, '#ffdb8385', '#ffd08000'), 236, 332, 450, 296, 450, 352, 233, 337)
    glow(c, 237, 334, 35 + f.beat * 14, '#ff9a44b0')
    oval(c, '#fff9c7', 237, 334, 6, 3)
  }
}

function bridge(c: Pen, f: Frame) {
  const ink = '#11132c'
  box(c, '#f69772', 0, 357, 960, 2)
  box(c, ink, 0, 359, 960, 12)
  box(c, ink, 0, 405, 960, 6)
  for (let i = -1; i <= 23; i++) {
    const x = i * 54 - wrap(f.t * 42, 270)
    line(c, ink, 7, x, 406, x + 27, 367, x + 54, 406)
    if (i % 5 === 0) {
      shape(c, ink, x - 53, 410, x + 53, 410, x + 20, 432, x + 13, 540, x - 13, 540, x - 20, 432)
      box(c, '#2a2444', x - 18, 428, 5, 112)
    }
  }
  for (let i = 0; i < 83; i++) box(c, '#63405a', i * 12 - wrap(f.t * 42, 12), 363, 5, 1.8)
}

function foreground(c: Pen, f: Frame) {
  const ink = '#0c1026'
  const x = 90 - wrap(f.t * 74, 1120)
  for (const px of [x - 1120, x, x + 1120]) {
    box(c, ink, px - 5, 38, 11, 515)
    for (const h of [61, 108]) {
      box(c, ink, px - 43, h, 86, 6)
      line(c, ink, 3, px - 30, h, px, h + 34, px + 33, h)
      for (const j of [-35, -18, 19, 36]) {
        box(c, ink, px + j, h - 10, 3.5, 12)
        box(c, ink, px + j - 2, h - 9, 7, 4)
      }
    }
    for (const h of [-46, -33, 51, 100]) {
      c.beginPath()
      c.moveTo(px - 34, h)
      c.quadraticCurveTo(px + 520, h + 123 + h / 3, px + 1086, h)
      c.lineWidth = h < 0 ? 2 : 1.45
      c.strokeStyle = ink
      c.stroke()
    }
    box(c, ink, px - 9, 233, 18, 36)
    oval(c, '#ef5350', px, 241, 4)
    glow(c, px, 241, 13, '#ff503880')
  }
  ridge(c, f, '#191731', 514, 66, f.t * 80, 18)
  for (let i = 0; i < 132; i++) {
    const left = i < 66
    const px = left ? f.r(i) * 265 : 960 - f.r(i) * 205
    const h = (left ? 265 - px : px - 755) * f.r(i + 78) * 0.73
    const sway = Math.sin(i + f.t) * 4
    line(c, ink, 3.2, px, 545, px + sway - 9, 535 - h)
    for (let j = 0; j < 4; j++) oval(c, ink, px + sway - j * 4, 537 - h + j * 9, 17, 4.5, i + j)
  }
}

export function nightTrain(c: Pen, f: Frame) {
  dusk(c, f)
  overhead(c, f)
  if (f.shot % 3 === 1) {
    // Reverse angle: now the viewer is inside the carriage.
    box(c, '#11132a', 0, 445, 960, 95)
    for (let i = 0; i < 45; i++) box(c, '#181932', wrap(i * 25 - f.t * 122, 1000), 397, 5, 86)
    box(c, '#17162c', 0, 390, 960, 10)
    for (let i = 0; i < 117; i++) {
      const x = f.r(i) * 960
      const y = wrap(f.r(400 + i) * 520 + f.t * (3 + f.r(i) * 20), 520)
      line(c, '#fffaff40', 1, x + 1.2, y - 12, x, y)
      oval(c, '#fef4ec91', x, y, 1.1, 2)
    }
    c.beginPath()
    c.roundRect(8, 12, 944, 483, 65)
    c.lineWidth = 42
    c.strokeStyle = '#141329'
    c.stroke()
    box(c, '#141329', 0, 473, 960, 68)
    box(c, '#39304f', 0, 475, 960, 7)
    box(c, '#141329', 748, 0, 23, 490)
    box(c, '#fca69235', 744, 28, 4, 445)
    for (let i = 0; i < 3; i++) {
      c.save()
      c.translate(135 + i * 257, 21)
      c.rotate(Math.sin(f.t * 1.5) * 0.06)
      box(c, '#171329', -4, 0, 8, 55)
      c.beginPath()
      c.arc(0, 73, 20, 0, Math.PI * 2)
      c.lineWidth = 6
      c.stroke()
      c.restore()
    }
    return
  }
  const lead = 418 + Math.sin(f.t / 7) * 107
  for (let i = 0; i < 4; i++) {
    c.save()
    c.translate(lead - i * 226, 0)
    carriage(c, f, i)
    c.restore()
  }
  bridge(c, f)
  foreground(c, f)
}
