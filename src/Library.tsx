import { memo, useLayoutEffect, useRef, useState } from 'react'
import { categories, drawFrame, themes, type Category, type Theme } from './film.ts'
import { Icon } from './Icon.tsx'
import type { Score } from './music.ts'

interface StillProps {
  score: Score
  theme: Theme
  variation: number
}

const Still = memo(function Still({ score, theme, variation }: StillProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const pen = ref.current?.getContext('2d', { alpha: false })
    if (pen) drawFrame(pen, { score, theme, reactivity: 75, variation, cues: [] }, 0)
  }, [score, theme, variation])
  return <canvas ref={ref} width="368" height="207" aria-hidden="true" />
})

export const Library = memo(function Library({ theme, score, variation, onChoose }: StillProps & {
  onChoose: (next: Theme) => void
}) {
  const [category, setCategory] = useState<Category>('All')
  const list = useRef<HTMLDivElement>(null)
  const visible = themes.filter(item => category === 'All' || item.category === category)

  useLayoutEffect(() => {
    const rail = list.current
    if (!rail) return
    const selected = rail.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
    if (!selected || rail.offsetHeight >= rail.scrollHeight) return
    const top = selected.offsetTop - 5
    const bottom = top + selected.offsetHeight + 42
    if (top < rail.scrollTop) rail.scrollTop = top
    else if (bottom > rail.scrollTop + rail.offsetHeight) rail.scrollTop = bottom - rail.offsetHeight
  }, [theme, category])

  function shuffle() {
    const options = visible.filter(item => item !== theme)
    onChoose(options[Math.floor(Math.random() * options.length)])
  }

  return (
    <section className="library" aria-labelledby="theme-heading">
      <div className="section-title">
        <h2 id="theme-heading">Themes <span className="count">{visible.length}</span></h2>
        <button className="text-button" onClick={shuffle} title="Choose another theme from this category">
          <Icon name="shuffle" size={17} /> Shuffle
        </button>
      </div>
      <div className="categories" role="group" aria-label="Theme category">
        {categories.map(item => (
          <button key={item} aria-pressed={category === item} onClick={() => {
            setCategory(item)
            if (list.current) list.current.scrollTop = 0
          }}>{item}</button>
        ))}
      </div>
      <div className="theme-scroll">
        <div className="slides" ref={list} role="group" aria-label="Animated themes">
          {visible.map(item => (
            <button key={item.name} className="slide" aria-pressed={item === theme} onClick={() => onChoose(item)}>
              <span className="slide-art">
                <Still theme={item} score={score} variation={item === theme ? variation : 0} />
                {item === theme && <span className="selected-mark"><Icon name="check" size={14} /></span>}
              </span>
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
})
