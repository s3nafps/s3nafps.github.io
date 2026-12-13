import { PixelIcon } from '../components/PixelIcon.tsx'
import { capabilities } from '../data/profile.ts'
import { useLang } from '../i18n.ts'
import { skillCopy } from './careerCopy.ts'
import './capabilities.css'

export function Capabilities() {
  const { lang, t } = useLang()
  return (
    <section id="capabilities" className="section caps" aria-labelledby="caps-title">
      <div className="container">
        <h2 id="caps-title" className="section-title"><PixelIcon name="monitor" />{t('Skills', 'Compétences', 'المهارات')}</h2>
        <div className="skill-columns">
          {(['Operate', 'Build'] as const).map(pillar => (
            <div key={pillar}>
              <h3>{pillar === 'Operate'
                ? t('What I manage', 'Ce que je gère', 'ما أديره')
                : t('What I build', 'Ce que je développe', 'ما أطوّره')}</h3>
              <dl>
                {capabilities.filter(item => item.pillar === pillar).map(item => {
                  const copy = lang === 'en' ? item : skillCopy[item.title]?.[lang] ?? item
                  return (
                    <div key={item.title}>
                      <dt>{copy.title}</dt>
                      <dd>{copy.description}</dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
