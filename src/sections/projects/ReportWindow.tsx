import { ArrowUpRight } from 'lucide-react'
import type { RepoProject } from '../../data/types.ts'
import './visuals.css'

export function ReportWindow({ project }: { project: RepoProject }) {
  if (!project.image) return null

  return (
    <a className="proj-report" href={project.image}>
      <img
        src={project.image}
        alt="Sample Active Directory report showing the results and findings by severity."
        width={1200}
        height={1000}
        loading="lazy"
      />
      <span>Open sample report <ArrowUpRight size={16} aria-hidden="true" /></span>
    </a>
  )
}
