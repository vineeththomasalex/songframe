import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { analyze, sampleScore } from '../src/music.ts'
import { activeLyric, parseLrc } from '../src/lyrics.ts'

test('finds the kick, its decay and the next cut even on opposing stereo channels', () => {
  const samples = Float32Array.from({ length: 8000 * 15 }, (_, i) => {
    const seconds = i / 8000 % 0.5
    return Math.sin(seconds * 100 * Math.PI) * Math.exp(-seconds * 25)
  })
  const score = analyze([samples, samples.map(n => -n)], 8000)
  assert.equal(score.bpm, 120)
  assert.ok(sampleScore(score, 0.02).pulse > 0.8)
  assert.ok(sampleScore(score, 0.33).pulse < 0.15)
  assert.ok(score.cuts[1] >= 7 && score.cuts[1] <= 12)
  assert.equal(sampleScore(score, score.cuts[1] - 0.01).shot, 0)
  assert.equal(sampleScore(score, score.cuts[1]).shot, 1)
  assert.ok(sampleScore(score, 10).distance > sampleScore(score, 4).distance)
  assert.equal(score.seed, analyze([samples, samples.map(n => -n)], 8000).seed)
  assert.notEqual(score.seed, analyze([samples.map(n => n / 2)], 8000).seed)
})

test('a short silent recording has neither a made-up tempo nor invalid visual inputs', () => {
  const score = analyze([new Float32Array(219)], 8000)
  assert.equal(score.bpm, null)
  assert.equal(Math.max(...score.peaks), 0)
  const end = sampleScore(score, 219 / 8000)
  assert.ok(Number.isFinite(end.distance))
  assert.equal(end.pulse, 0)
})

test('LRC handles repeated, out-of-order and blank cues and a global timing offset', () => {
  const cues = parseLrc('[offset:100]\n[00:02.10]\n[00:01.20][01:02.300] Across the lake\n[ar:Demo]')
  assert.equal(activeLyric(cues, 1), '')
  assert.equal(activeLyric(cues, 1.1), 'Across the lake')
  assert.equal(activeLyric(cues, 2), '')
  assert.equal(activeLyric(cues, 62.3), 'Across the lake')
})
