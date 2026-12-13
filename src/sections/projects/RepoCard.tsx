import { useLang } from '../../i18n.ts'
import { artwork } from './directory.ts'
import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { RepoProject } from '../../data/types.ts'
import { repoPath } from './content.ts'
import './repo.css'

type RepoCardProps = {
  project: RepoProject
  visual: ReactNode
}

/** One infrastructure repo: copy and links beside its own diagram. */
export function RepoCard({ project, visual }: RepoCardProps) {
  const { t } = useLang()
  const titleId = `proj-${project.slug}-title`
  return (
    <article id={`project-${project.slug}`} tabIndex={-1} className="proj-repo" aria-labelledby={titleId}>
      <div className="proj-repo-body">
        <img className="repo-art" width="162" height="96" src={artwork(project.slug)} alt="" loading="lazy" />
        <p className="proj-repo-kicker" dir="ltr">
          {repoPath(project.repo)}
        </p>
        <h3 id={titleId} className="proj-repo-title">
          {project.title}
        </h3>
        <p className="proj-repo-tagline">{project.tagline}</p>
        <p className="proj-repo-desc">{project.description}</p>
        <ul className="proj-repo-highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <div className="proj-repo-foot">
          <ul className="chip-list" dir="ltr" aria-label={t('Technology', 'Technologies', 'التقنيات')}>
            {project.stack.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
          <a className="btn btn-ghost btn-sm proj-repo-link" href={project.repo} target="_blank" rel="noreferrer">
            <span>
              {t('View on GitHub', 'Voir sur GitHub', 'عرض على GitHub')}<span className="sr-only"> · {project.title}</span>
            </span>
            <ArrowUpRight size={15} className="icon-lift" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div dir="ltr" className="proj-repo-visual">{visual}</div>
      <a href="#projects" className="directory-return">↑ {t('Project directory', 'Répertoire des projets', 'دليل المشاريع')}</a>
    </article>
  )
}
