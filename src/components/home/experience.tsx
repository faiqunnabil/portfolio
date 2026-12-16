import { Fragment } from 'react'

import { ArrowIcon } from '~/components/icons'
import { LocalImage } from '~/components/local-image'
import { World } from '~/components/world'
import type { Role } from '~/content/experience'
import { roles } from '~/content/experience'
import { CV_PAGE } from '~/lib/image-specs'
import { site } from '~/site.config'

export function Experience() {
  return (
    <World id="experience" tone="sun" className="experience">
      <div className="side">
        <h2>Experience</h2>
        <a href={site.cv.href} target="_blank" rel="noopener" className="paper">
          <span className="sheets">
            {site.cv.pages.toReversed().map((src) => (
              <LocalImage key={src} src={src} alt="" spec={CV_PAGE} />
            ))}
          </span>
          <span className="go">
            Open my CV
            <span className="sr-only"> (PDF, new tab)</span>
            <ArrowIcon />
          </span>
        </a>
      </div>
      <ol className="timeline">
        <li className="year" data-now="">
          Now
        </li>
        {roles.map((role, index) => (
          <Fragment key={`${role.year} ${role.period} ${role.title}`}>
            {role.year !== roles[index - 1]?.year && <li className="year">{role.year}</li>}
            <TimelineRole {...role} />
          </Fragment>
        ))}
      </ol>
    </World>
  )
}

function TimelineRole({ period, title, organization, tone, description, open }: Role) {
  return (
    <li className="role-row">
      <span className="when">{period}</span>
      <i aria-hidden="true" className={`dot chip w-${tone}`} />
      <details className={`job chip w-${tone}`} open={open}>
        <summary>
          <strong>{title}</strong>
          {organization}
        </summary>
        <p>{description}</p>
      </details>
    </li>
  )
}
