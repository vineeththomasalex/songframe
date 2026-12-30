const paths = {
  import: 'M12 16V3M7 8l5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5',
  export: 'M12 3v13M7 11l5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  play: 'M6 4.6a1 1 0 0 1 1.53-.85l12 7.4a1 1 0 0 1 0 1.7l-12 7.4A1 1 0 0 1 6 19.4Z',
  pause: 'M6 4h4v16H6zM14 4h4v16h-4z',
  volume: 'M3 9h4l5-4v14l-5-4H3zM16 9a5 5 0 0 1 0 6M19 6a9 9 0 0 1 0 12',
  muted: 'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5',
  expand: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  shrink: 'M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4',
  shuffle: 'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3c2 0 3-2 4-3.5M14 9c1.5-2.5 2-3 4-3h3m-3-3 3 3-3 3',
  dice: 'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1',
  lyrics: 'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3ZM6 11h3m3 0h6M6 15h7m3 0h2',
  check: 'M4.5 12.5 10 18 20 6',
  close: 'M6 6l12 12M18 6 6 18',
  wave: 'M3 10v4M7.5 6v12M12 3v18M16.5 8v8M21 10v4',
  lock: 'M6.5 10h11q1.5 0 1.5 1.5V19q0 2-2 2H7q-2 0-2-2v-7.5Q5 10 6.5 10ZM8 10V7a4 4 0 1 1 8 0v3M12 14v3',
  help: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9.4 9a2.7 2.7 0 1 1 4.1 2.33Q12 12.1 12 13.5M12 16.8h.01',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
  back: 'M19 12H5m6-6-6 6 6 6',
  retry: 'M3 5v6h6m-5.7-.4A9 9 0 1 1 5 18',
}

export function Icon({ name, size = 19 }: { name: keyof typeof paths; size?: number }) {
  const solid = name === 'play' || name === 'pause'
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
      fill={solid ? 'currentColor' : 'none'} stroke={solid ? 'none' : 'currentColor'}
      strokeWidth={name === 'check' ? 2.8 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
