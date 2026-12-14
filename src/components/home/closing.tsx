import { FitText } from '~/components/fit-text'
import { Button } from '~/components/ui/button'
import { World } from '~/components/world'
import { certificates, courses, skills } from '~/content/landing'
import { site } from '~/site.config'

export function Teaching() {
  return (
    <World id="teaching" tone="fire" className="teaching">
      <div>
        <h2>I help teach three courses</h2>
        <p className="lead">
          I&apos;m a teaching assistant at Universitas Brawijaya, and I have mentored 140+ students.
        </p>
      </div>
      <ul>
        {courses.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>
    </World>
  )
}

export function Skills() {
  return (
    <World id="skills" tone="sky" className="skills">
      <h2>What I work with</h2>
      <dl>
        {skills.map(({ label, items }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
      <h3>CCNA courses, Cisco Networking Academy</h3>
      <ul className="certificates">
        {certificates.map(({ title, date, href }) => (
          <li key={title}>
            <a href={href}>
              <strong>{title}</strong>
              {date}
            </a>
          </li>
        ))}
      </ul>
    </World>
  )
}

export function Contact() {
  return (
    <World id="contact" tone="grape" className="contact">
      <h2 className="sr-only">Contact</h2>
      <FitText lines={['WRITE', 'TO ME']} />
      <div className="contact-foot">
        <p>
          I&apos;m looking for an internship in DevOps, cloud, infrastructure, or backend.
          <a className="mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
        <p className="contact-links">
          <Button asChild variant="link">
            <a href={site.github}>GitHub</a>
          </Button>
          <Button asChild variant="link">
            <a href={site.linkedin}>LinkedIn</a>
          </Button>
          <Button asChild variant="link">
            <a href={site.cv.href} target="_blank" rel="noopener">
              CV
              <span className="sr-only"> (PDF, new tab)</span>
            </a>
          </Button>
        </p>
      </div>
    </World>
  )
}
