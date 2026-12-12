import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import type { Theme } from '../hooks/useTheme.ts'
import { drawDesk } from './deskScene.ts'

export function DeskAnimation({ theme }: { theme: Theme }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const frame = useRef(0)
  const inView = useInView(canvas)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [paused, setPaused] = useState(reduced)

  useEffect(() => setPaused(reduced), [reduced])

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx) return
    const render = () => drawDesk(ctx, theme === 'dark', frame.current)
    render()
    if (paused || !inView) return

    // Keep the stepped sprite cadence independent of display refresh rate.
    const timer = window.setInterval(() => {
      if (document.hidden) return
      frame.current++
      render()
    }, 1000 / 12)
    return () => window.clearInterval(timer)
  }, [theme, paused, inView])

  const label = paused ? 'Play animation' : 'Pause animation'
  return (
    <>
      <canvas ref={canvas} className="desk-animation" width={768} height={512} aria-hidden="true" />
      <button type="button" className="desk-playback" aria-label={label} title={label} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
      </button>
    </>
  )
}
