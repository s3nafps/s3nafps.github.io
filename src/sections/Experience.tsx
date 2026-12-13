import { PixelIcon } from '../components/PixelIcon.tsx'
import { certifications, experience } from '../data/experience.ts'
import { useLang } from '../i18n.ts'
import { roleCopy } from './careerCopy.ts'
import './experience.css'

export function Experience() {
  const { lang, t } = useLang()
  return (
    <>
      <section id="experience" className="section container" aria-labelledby="exp-title">
        <h2 id="exp-title" className="section-title"><PixelIcon name="case" />{t('Experience', 'Expérience', 'الخبرة المهنية')}</h2>
        <ol className="roles">
          {experience.map(role => {
            const copy = lang === 'en' ? role : roleCopy[role.company]?.[lang] ?? role
            const location = role.location === 'Algiers, Algeria'
              ? t(role.location, 'Alger, Algérie', 'الجزائر العاصمة، الجزائر')
              : t(role.location, 'Algérie', 'الجزائر')
            return (
              <li key={role.company}>
                <p>{copy.dates}</p>
                <div>
                  <h3><bdi>{role.company}</bdi></h3>
                  <p>{copy.role} · {location}</p>
                </div>
                <div>
                  <p>{copy.summary}</p>
                  <ul>
                    {copy.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>
      </section>
      <section id="education" className="section container education" aria-labelledby="education-title">
        <h2 id="education-title" className="section-title">
          <PixelIcon name="folder" />{t('Education & certifications', 'Formation et certifications', 'التكوين والشهادات')}
        </h2>
        <Education />
      </section>
    </>
  )
}

export function Education() {
  const { t } = useLang()
  return (
    <ul className="credentials">
      <li>
        <strong>{t('Technicien Supérieur (BTS) in Database Management', 'BTS en gestion de bases de données', 'شهادة تقني سامٍ في تسيير قواعد البيانات (BTS)')}</strong>
        <p><bdi>INSFP Baiche Abdelkader</bdi>{t(', Sétif', ', Sétif', '، سطيف')}</p>
      </li>
      {certifications.map(cert => (
        <li key={cert.title}>
          <strong><bdi>{cert.title}</bdi></strong>
          <p><bdi>{cert.issuer}</bdi> · {t('Issued in February', 'Délivrée en février', 'صدرت في فبراير')} {cert.year}</p>
        </li>
      ))}
      <li>
        <strong>{t('Google Cloud Skills Boost labs', 'Ateliers Google Cloud Skills Boost', 'مختبرات Google Cloud Skills Boost')}</strong>
        <p>{t(
          'Terraform, IAM and service accounts, secure networking, internal load balancing, and cloud security fundamentals.',
          'Terraform, IAM et comptes de service, sécurisation des réseaux, équilibrage de charge interne et principes de sécurité du cloud.',
          'أداة Terraform، وإدارة الهوية والوصول (IAM) وحسابات الخدمة، وتأمين الشبكات، وموازنة الأحمال الداخلية، وأساسيات أمن السحابة.',
        )}</p>
      </li>
    </ul>
  )
}
