import { useLang } from '../../i18n.ts'
import { ArrowUpRight } from 'lucide-react'
import type { RepoProject } from '../../data/types.ts'
import './visuals.css'

export function ReportWindow({ project }: { project: RepoProject }) {
  const { t } = useLang()
  if (!project.image) return null

  return (
    <a className="proj-report" href={project.image}>
      <img
        src={project.image}
        alt={t('Active Directory findings by severity', 'Résultats Active Directory par gravité', 'نتائج Active Directory حسب الخطورة')}
        width={1200}
        height={1000}
        loading="lazy"
      />
      <span>{t('Open sample report', 'Ouvrir le rapport', 'فتح نموذج التقرير')} <ArrowUpRight size={16} aria-hidden="true" /></span>
    </a>
  )
}
