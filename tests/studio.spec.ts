import { test, expect, type Page } from '@playwright/test'

function wav(hz: number) {
  const rate = 16000, size = rate * 2 * 2
  const audio = Buffer.alloc(44 + size)
  audio.write('RIFF')
  audio.writeUInt32LE(36 + size, 4)
  audio.write('WAVEfmt ', 8)
  audio.writeUInt32LE(16, 16)
  audio.writeUInt16LE(1, 20)
  audio.writeUInt16LE(1, 22)
  audio.writeUInt32LE(rate, 24)
  audio.writeUInt32LE(rate * 2, 28)
  audio.writeUInt16LE(2, 32)
  audio.writeUInt16LE(16, 34)
  audio.write('data', 36)
  audio.writeUInt32LE(size, 40)
  for (let i = 0; i < size / 2; i++) audio.writeInt16LE(Math.round(15000 * Math.sin(i * hz * 2 * Math.PI / rate)), 44 + i * 2)
  return { name: 'My song.wav', mimeType: 'audio/wav', buffer: audio }
}

function pixels(page: Page) {
  return page.locator('.screen canvas').evaluate((canvas: HTMLCanvasElement) => {
    const small = document.createElement('canvas')
    small.width = 64
    small.height = 36
    const ctx = small.getContext('2d')!
    ctx.drawImage(canvas, 0, 0, 64, 36)
    return Array.from(ctx.getImageData(0, 0, 64, 36).data)
  })
}

test.beforeEach(async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('heading', { name: 'Last Light' })).toBeVisible()
})

test('twenty distinct illustrated themes move and seek back to the same frame', async ({ page }) => {
  const themes = page.getByRole('group', { name: 'Animated themes' }).getByRole('button')
  const count = await themes.count()
  expect(count).toBeGreaterThanOrEqual(20)
  const stills: number[][] = []
  const seek = page.getByRole('slider', { name: 'Seek' })
  for (let i = 0; i < count; i++) {
    await themes.nth(i).click()
    await expect(themes.nth(i)).toHaveAttribute('aria-pressed', 'true')
    const first = await pixels(page)
    for (const prior of stills) {
      const change = first.reduce((n, v, j) => n + Math.abs(v - prior[j]), 0) / first.length
      expect(change).toBeGreaterThan(5)
    }
    stills.push(first)
    await seek.fill('3.2')
    const later = await pixels(page)
    expect(first.filter((v, j) => Math.abs(v - later[j]) > 3).length).toBeGreaterThan(70)
    await seek.fill('0')
    expect(await pixels(page)).toEqual(first)
  }
})

test('switching and varying themes keeps the song and playhead', async ({ page }) => {
  const seek = page.getByRole('slider', { name: 'Seek' })
  await seek.fill('12')
  await page.getByRole('button', { name: 'Play', exact: true }).click()
  await page.getByRole('button', { name: 'Space', exact: true }).click()
  await page.getByRole('button', { name: 'Planetfall' }).click()
  await expect(page.getByRole('button', { name: 'Pause', exact: true })).toBeVisible()
  await expect.poll(async () => Number(await seek.inputValue())).toBeGreaterThan(12)
  await page.getByRole('button', { name: 'Pause', exact: true }).click()
  const paused = await pixels(page)
  await page.getByRole('button', { name: 'New variation' }).click()
  expect(await pixels(page)).not.toEqual(paused)
  await page.getByRole('button', { name: 'Shuffle' }).click()
  await expect(page.getByRole('button', { name: 'Planetfall' })).toHaveAttribute('aria-pressed', 'false')
  await expect(page.getByRole('button', { name: 'Night Train' })).toHaveCount(0)
})

test('local audio determines scenery, lyrics appear on cue and a bad file preserves the song', async ({ page }) => {
  const requests: string[] = []
  page.on('request', request => { if (request.url().startsWith('http')) requests.push(request.url()) })
  const picker = page.getByLabel('Choose audio')
  await picker.setInputFiles(wav(256))
  await expect(page.getByRole('heading', { name: 'My song.wav' })).toBeVisible()
  await page.getByRole('button', { name: 'Night Train' }).click()
  const firstSong = await pixels(page)
  await picker.setInputFiles(wav(512))
  await expect(page.getByRole('button', { name: 'Import audio' })).toBeEnabled()
  await page.getByRole('button', { name: 'Night Train' }).click()
  expect(await pixels(page)).not.toEqual(firstSong)
  const seek = page.getByRole('slider', { name: 'Seek' })
  await seek.fill('1')
  const clean = await pixels(page)
  await page.getByRole('button', { name: 'Lyrics' }).click()
  await page.getByLabel('Song lyrics').fill('A quiet evening')
  await page.getByRole('button', { name: /Mark line/ }).click()
  await page.getByRole('button', { name: 'Apply lyrics' }).click()
  expect(await pixels(page)).not.toEqual(clean)
  await picker.setInputFiles({ name: 'broken.mp3', mimeType: 'audio/mpeg', buffer: Buffer.from('not audio') })
  await expect(page.getByRole('alert')).toContainText('Could not decode')
  await expect(page.getByRole('heading', { name: 'My song.wav' })).toBeVisible()
  expect(requests).toEqual([])
})

test('cancel and retry, then download a playable video with audio even when preview is muted', async ({ page }, info) => {
  await page.context().setOffline(true)
  await page.getByLabel('Choose audio').setInputFiles(wav(330))
  await expect(page.getByRole('heading', { name: 'My song.wav' })).toBeVisible()
  await page.getByRole('button', { name: 'Mute', exact: true }).click()
  const open = page.getByRole('button', { name: 'Export video' })
  const start = page.getByRole('button', { name: 'Start export' })
  await open.click()
  await start.click()
  await page.getByRole('button', { name: 'Cancel export' }).click()
  await open.click()
  const options = await page.getByRole('radio').count()
  expect(options).toBeGreaterThan(0)
  for (let i = 0; i < options; i++) {
    if (i > 0) await open.click()
    await page.getByRole('radio').nth(i).check()
    await start.click()
    const link = page.getByRole('link', { name: /Download/ })
    await expect(link).toBeVisible({ timeout: 12000 })
    const videoInfo = await link.evaluate(async (el: HTMLAnchorElement) => {
      const video = document.createElement('video')
      video.src = el.href
      const ac = new AudioContext()
      await ac.resume()
      const meter = ac.createAnalyser()
      ac.createMediaElementSource(video).connect(meter)
      const samples = new Float32Array(meter.fftSize)
      await video.play()
      await new Promise(resolve => setTimeout(resolve, 500))
      meter.getFloatTimeDomainData(samples)
      video.pause()
      await ac.close()
      return [video.videoWidth, video.videoHeight, Math.max(...samples)]
    })
    expect(videoInfo.slice(0, 2)).toEqual([1280, 720])
    expect(videoInfo[2]).toBeGreaterThan(0.05)
    const download = page.waitForEvent('download')
    await link.click()
    const file = await download
    await file.saveAs(info.outputPath(file.suggestedFilename()))
    await page.getByRole('button', { name: 'Close' }).click()
  }
})

test('the desktop and phone layouts fit and expose every theme', async ({ page }, info) => {
  for (const [width, height] of [[1440, 900], [390, 844], [320, 640]]) {
    await page.setViewportSize({ width, height })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    if (width >= 390) await page.screenshot({ path: info.outputPath(`studio-${width}.png`) })
  }
  await page.getByRole('button', { name: 'Liftoff' }).click()
  await expect(page.getByRole('img', { name: 'Liftoff animation' })).toBeInViewport()
})
