import type { ReactNode } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { PixelIcon } from '../components/PixelIcon.tsx'
import { useLang } from '../i18n.ts'
import { artwork, useDirectory } from './projects/directory.ts'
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

export function Projects() {
  const { repos, entries } = useDirectory()
  const { t } = useLang()
  const title = t('Project directory', 'Répertoire des projets', 'دليل المشاريع')
  return (
    <section id="projects" aria-labelledby="proj-title">
      <nav className="directory" aria-label={title}>
        <h2 id="proj-title" className="section-title"><PixelIcon name="folder" />{title}</h2>
        <ul>
          {entries.map(project => (
            <li key={project.slug}>
              <a href={project.href}>
                <img src={artwork(project.slug)} width="112" height="64" alt="" loading="lazy" />
                <strong>{project.title}</strong>
                <span>{project.indexLabel}</span>
                <ArrowDownRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="container stories">
        {repos.map(project => (
          <RepoCard key={project.slug} project={project} visual={visualFor(project)} />
        ))}
        <TrackrShowcase />
      </div>
    </section>
  )
}
