import type { Capability } from '../data/types.ts'
import { capabilities } from '../data/profile.ts'
import { Reveal } from '../components/motion/Reveal.tsx'
import './capabilities.css'

type Pillar = {
  name: Capability['pillar']
  intent: string
}

const PILLARS: Pillar[] = [
  { name: 'Operate', intent: 'Keep the infrastructure up, patched, and explainable.' },
  { name: 'Build', intent: 'Write the tool so the same job is shorter next week.' },
]

export function Capabilities() {
  return (
    <section id="capabilities" className="section caps" aria-labelledby="caps-title">
      <div className="container">
        <div className="section-head">
          <h2 id="caps-title" className="section-title">
            Capabilities
          </h2>
          <Reveal delay={0.08}>
            <p className="section-lead">
              Windows, network and security-sensitive infrastructure during the day. Automation, data APIs and an
              Android app around the edges.
            </p>
          </Reveal>
        </div>

        <div className="caps-ledger">
          {PILLARS.map((pillar) => (
            <PillarColumn key={pillar.name} pillar={pillar} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PillarColumn({ pillar }: { pillar: Pillar }) {
  const items = capabilities.filter((capability) => capability.pillar === pillar.name)
  const labelId = `caps-pillar-${pillar.name.toLowerCase()}`

  return (
    <div className="caps-pillar" role="group" aria-labelledby={labelId}>
      <header className="caps-pillar-head">
        <h3 id={labelId} className="caps-pillar-name">
          {pillar.name}
        </h3>
        <p className="caps-pillar-intent">{pillar.intent}</p>
      </header>
      <ul className="caps-list">
        {items.map((capability) => (
          <li key={capability.title}>
            <div>
              <h4 className="caps-title">{capability.title}</h4>
              <p className="caps-desc">{capability.description}</p>
              <p className="caps-items">{capability.items.join('  /  ')}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
