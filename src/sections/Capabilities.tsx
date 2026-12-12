import { PixelIcon } from '../components/PixelIcon.tsx'
import { capabilities } from '../data/profile.ts'
import './capabilities.css'

export function Capabilities() {
  return (
    <section id="capabilities" className="section caps" aria-labelledby="caps-title">
      <div className="container">
        <h2 id="caps-title" className="section-title"><PixelIcon name="monitor" />Skills</h2>
        <div className="skill-columns">
          {(['Operate', 'Build'] as const).map(pillar => (
            <div key={pillar}>
              <h3>{pillar === 'Operate' ? 'What I manage' : 'What I build'}</h3>
              <dl>
                {capabilities.filter(item => item.pillar === pillar).map(item => (
                  <div key={item.title}>
                    <dt>{item.title}</dt>
                    <dd>{item.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
