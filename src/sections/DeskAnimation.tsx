import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import type { Theme } from '../hooks/useTheme.ts'
import { useLang } from '../i18n.ts'
import { drawDesk } from './deskScene.ts'

// Filter a loop of white noise and vary its volume slowly like surf on the shore.
function seaBreeze() {
  const audio = new AudioContext()
  const buffer = audio.createBuffer(1, audio.sampleRate * 5, audio.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  const source = audio.createBufferSource()
  source.buffer = buffer
  source.loop = true
  const filter = audio.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 650
  const volume = audio.createGain()
  volume.gain.value = .12
  const tide = audio.createOscillator()
  tide.frequency.value = .13
  const depth = audio.createGain()
  depth.gain.value = .07
  tide.connect(depth).connect(volume.gain)
  source.connect(filter).connect(volume).connect(audio.destination)
  tide.start()
  source.start()
  return audio
}

type Props = { theme: Theme; rain: boolean; paused: boolean; toggle: () => void }
export function DeskAnimation({ theme, rain, paused, toggle }: Props) {
  const { t } = useLang()
  const canvas = useRef<HTMLCanvasElement>(null)
  const frame = useRef(0)
  const inView = useInView(canvas)
  const [sound, setSound] = useState<AudioContext>()
  useEffect(() => () => { void sound?.close() }, [sound])

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx) return
    const render = () => drawDesk(ctx, theme === 'dark', frame.current, rain)
    render()
    if (paused || !inView) return
    const timer = window.setInterval(() => {
      if (document.hidden) return
      frame.current++
      render()
    }, 1000 / 12)
    return () => window.clearInterval(timer)
  }, [theme, paused, inView, rain])

  const label = paused ? t('Play animation', 'Lire l’animation', 'تشغيل الحركة') : t('Pause animation', 'Mettre en pause', 'إيقاف الحركة')
  const ambient = t('Sea breeze', 'Brise marine', 'نسيم البحر')
  return (
    <>
      <canvas ref={canvas} className="desk-animation" width={768} height={512} aria-hidden="true" />
      <div className="desk-controls">
        {typeof AudioContext !== 'undefined' &&
          <button aria-pressed={!!sound} aria-label={ambient} title={ambient} onClick={() => setSound(sound ? undefined : seaBreeze())}>
            {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>}
        <button aria-label={label} title={label} onClick={toggle}>
          {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
        </button>
      </div>
    </>
  )
}
