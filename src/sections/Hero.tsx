import { DeskAnimation } from './DeskAnimation.tsx'
import { ArrowDown } from 'lucide-react'
import type { Theme } from '../hooks/useTheme.ts'
import './hero.css'

export function Hero({ theme }: { theme: Theme }) {
  return (
    <section id="top" className="hero container" aria-labelledby="hero-title">
      <div className="intro">
        <h1 id="hero-title">Hi, I’m <br />Mohamed.</h1>
        <p>I manage systems in Algiers and build tools in PowerShell.</p>
        <a href="#projects">Browse all work <ArrowDown aria-hidden="true" /></a>
      </div>
      <div className="workbench">
        <img
          src={theme === 'light' ? '/desk/day.webp' : '/desk/night.webp'}
          alt=""
          width={1536}
          height={1024}
          fetchPriority="high"
        />
        <DeskAnimation theme={theme} />
        <a className="object monitors" href="#project-adhealthcheck"><span>ADHealthCheck</span></a>
        <a className="object phone" href="#project-trackr"><span>Trackr</span></a>
        <a className="object server" href="#project-vps-platform"><span>VPS Platform</span></a>
      </div>
    </section>
  )
}
