import type { ReactNode } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { PixelIcon } from '../components/PixelIcon.tsx'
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

const icons = {
  adhealthcheck: 'monitor',
  trackr: 'phone',
  'vps-platform': 'server',
  'gcp-landing-zone': 'cloud',
} as const

export function Projects() {
  return (
    <section id="projects" aria-labelledby="proj-title">
      <nav className="directory" aria-label="Project directory">
        <h2 id="proj-title" className="section-title"><PixelIcon name="folder" />Project directory</h2>
        <ul>
          {[...repoProjects, trackr].map(project => (
            <li key={project.slug}>
              <a href={`#project-${project.slug}`}>
                <PixelIcon name={icons[project.slug as keyof typeof icons] ?? 'folder'} />
                <strong>{project.title}</strong>
                <span>{project.indexLabel}</span>
                <ArrowDownRight aria-hidden="true" />
              </a>
            </li>
          ))}
          <li>
            <a href="#apis">
              <PixelIcon name="data" /><strong>Data APIs</strong>
              <span>Apify Store catalog</span><ArrowDownRight aria-hidden="true" />
            </a>
          </li>
        </ul>
      </nav>
      <div className="container stories">
        {repoProjects.map(project => (
          <RepoCard key={project.slug} project={project} visual={visualFor(project)} />
        ))}
        <TrackrShowcase />
      </div>
    </section>
  )
}
