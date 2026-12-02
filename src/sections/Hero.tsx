import type { PointerEvent } from 'react'
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react'
import { profile, proofStats } from '../data/profile.ts'
import { repoProjects } from '../data/projects.ts'
import type { ApifyStoreState } from '../hooks/useApifyStore.ts'
import './hero.css'

const healthCheck = repoProjects.find((project) => project.slug === 'adhealthcheck')
const headlineStats = proofStats.filter((stat) => stat.suffix !== '%')

function positionLens(event: PointerEvent<HTMLSpanElement>) {
  if (event.pointerType !== 'mouse') return
  const preview = event.currentTarget
  const bounds = preview.getBoundingClientRect()
  preview.style.setProperty('--lens-x', `${event.clientX - bounds.left}px`)
  preview.style.setProperty('--lens-y', `${event.clientY - bounds.top}px`)
  preview.dataset.inspecting = ''
}

export function Hero({ store }: { store: ApifyStoreState }) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-mast">
        <p className="hero-mast-kicker">{profile.role}</p>
        <p className="hero-mast-status">{profile.status}</p>
      </div>

      <div className="hero-inner container">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            Mohamed <span className="hero-name-last">Senator</span>
          </h1>
          <p className="hero-summary">
            I run Windows and network infrastructure and automate recurring work with PowerShell.
            My public projects include cloud infrastructure, data APIs, and an Android app.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View projects <ArrowRight size={16} className="icon-shift" aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href={profile.links.cv} download>
              Download CV <Download size={15} aria-hidden="true" />
            </a>
          </div>
          <ul className="hero-meta">
            <li><MapPin size={14} aria-hidden="true" /> {profile.location}</li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                <Github size={14} aria-hidden="true" /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={14} aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li><a href={profile.links.apify} target="_blank" rel="noreferrer">Apify</a></li>
          </ul>
        </div>

        {healthCheck?.image && (
          <figure className="hero-report">
            <figcaption className="hero-report-caption">
              <h2>{healthCheck.title}</h2>
              <p>Weekly Active Directory checks went from about three hours to five minutes.</p>
            </figcaption>
            <a className="hero-report-sample" href={healthCheck.image}>
              <span className="hero-report-link">Open the full sample report <ArrowUpRight size={15} aria-hidden="true" /></span>
              <span
                className="hero-report-preview"
                onPointerMove={positionLens}
                onPointerLeave={event => delete event.currentTarget.dataset.inspecting}
                onPointerCancel={event => delete event.currentTarget.dataset.inspecting}
              >
                <img
                  src={healthCheck.image}
                  alt="The sample summarizes failed checks, warnings and passed checks."
                  width={1200}
                  height={1000}
                  fetchPriority="high"
                />
                <span className="hero-report-lens" aria-hidden="true">
                  <img src={healthCheck.image} alt="" width={1200} height={1000} />
                </span>
              </span>
            </a>
          </figure>
        )}
      </div>

      <dl className="hero-stats container">
        {headlineStats.map((stat) => {
          const isApify = stat.label.includes('Apify')
          const value = isApify ? store.summary.actorCount : stat.value
          return (
            <div className="hero-stat" key={stat.label}>
              <dt className="hero-stat-label">{isApify ? 'Public tools on Apify' : stat.label}</dt>
              <dd className="hero-stat-value">{stat.prefix}{value.toLocaleString('en-US')}{stat.suffix}</dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
