import type { ReactNode } from 'react'
import { ArrowDown } from 'lucide-react'
import { Reveal } from '../components/motion/Reveal.tsx'
import { repoProjects, trackr } from '../data/projects.ts'
import type { RepoProject } from '../data/types.ts'
import { LandingZoneDiagram } from './projects/LandingZoneDiagram.tsx'
import { RepoCard } from './projects/RepoCard.tsx'
import { ReportWindow } from './projects/ReportWindow.tsx'
import { ServiceBoard } from './projects/ServiceBoard.tsx'
import { TrackrShowcase } from './projects/TrackrShowcase.tsx'
import './projects.css'

/** Each repo's animated visual, by slug. */
function visualFor(project: RepoProject): ReactNode {
  switch (project.slug) {
    case 'adhealthcheck':
      return <ReportWindow project={project} />
    case 'gcp-landing-zone':
      return <LandingZoneDiagram />
    case 'vps-platform':
      return <ServiceBoard />
    default:
      return null
  }
}

/** Divider that opens each half of the section. */
function Chapter({ label, meta, className = '' }: { label: string; meta: string; className?: string }) {
  return (
    <Reveal as="p" className={`proj-chapter ${className}`} y={14} blur={false}>
      <span className="proj-chapter-label">{label}</span>
      <span className="proj-chapter-line" aria-hidden="true" />
      <span className="proj-chapter-meta">{meta}</span>
    </Reveal>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section proj" aria-labelledby="proj-title">
      <div className="container">
        <div className="section-head proj-head">
          <h2 id="proj-title" className="section-title">Projects</h2>
          <nav className="proj-index" aria-label="Project directory">
            <ul>
              {[...repoProjects, trackr].map((project) => (
                <li key={project.slug}>
                  <a href={`#project-${project.slug}`}>
                    <span className="proj-index-name">{project.title}</span>
                    <span className="proj-index-label">{project.indexLabel}</span>
                    <ArrowDown size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Chapter label="Infrastructure" meta={`${repoProjects.length} repos on GitHub`} />
        <ul className="proj-repos">
          {repoProjects.map((project) => (
            <li key={project.slug} className="proj-cell">
              <RepoCard project={project} visual={visualFor(project)} />
            </li>
          ))}
        </ul>

        <Chapter className="proj-chapter--app" label="Android app" meta={trackr.stack.slice(0, 2).join(' · ')} />
        <TrackrShowcase />
      </div>
    </section>
  )
}
