import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import './studio.css'

const ready = window.AudioContext && window.OfflineAudioContext && document.createElement('canvas').getContext('2d')
createRoot(document.getElementById('root')!).render(ready ? <App /> :
  <p>Songframe needs Web Audio and Canvas. Open this page in a recent browser.</p>)
