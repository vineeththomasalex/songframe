export interface Cue {
  at: number
  text: string
}

export function parseLrc(text: string): Cue[] {
  const cues: Cue[] = []
  const offset = Number(text.match(/\[offset:([+-]?\d+)\]/i)?.[1] ?? 0) / 1000
  for (const row of text.split(/\r?\n/)) {
    const stamps = [...row.matchAll(/\[(\d+):([0-5]\d(?:\.\d+)?)\]/g)]
    const last = stamps.at(-1)
    if (!last) continue
    const line = row.slice(last.index + last[0].length).trim()
    for (const stamp of stamps) {
      cues.push({ at: Math.max(0, Number(stamp[1]) * 60 + Number(stamp[2]) - offset), text: line })
    }
  }
  return cues.sort((a, b) => a.at - b.at)
}

export function activeLyric(cues: Cue[], at: number) {
  return cues.findLast(cue => cue.at <= at)?.text ?? ''
}
