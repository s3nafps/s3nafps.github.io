import { PixelIcon } from '../components/PixelIcon.tsx'
import { certifications, experience } from '../data/experience.ts'
import './experience.css'

export function Experience() {
  return (
    <section id="experience" className="section container" aria-labelledby="exp-title">
      <h2 id="exp-title" className="section-title"><PixelIcon name="case" />Experience</h2>
      <ol className="roles">
        {experience.map(role => (
          <li key={role.company}>
            <p>{role.dates}</p>
            <div>
              <h3>{role.company}</h3>
              <p>{role.role} · {role.location}</p>
            </div>
            <div>
              <p>{role.summary}</p>
              <ul>
                {role.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      {certifications.map(cert => (
        <div className="certificate" key={cert.title}>
          <PixelIcon name="cloud" />
          <strong>{cert.title}</strong>
          <span>{cert.issuer} · {cert.year}</span>
        </div>
      ))}
    </section>
  )
}
