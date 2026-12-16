import type { ReactNode } from 'react'

import type { ProjectId } from '~/content/projects'
import { projects } from '~/content/projects'
import { percentOf } from '~/lib/scale'

interface StudyProps {
  project: ProjectId
  next: ProjectId
  summary: string
  children: ReactNode
}

export function Study({ project, next, summary, children }: StudyProps) {
  const { title, tone } = projects[project]
  const following = projects[next]

  return (
    <article className={`study w-${tone}`}>
      <header>
        <h1 data-long={title.length > 20 ? '' : undefined}>{title}</h1>
        <p>{summary}</p>
      </header>
      <div className="study-body">{children}</div>
      <a className={`next w-${following.tone}`} href={following.href}>
        <small>Next case study</small>
        {following.title}
      </a>
    </article>
  )
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function Flow({ steps }: { steps: { title: string; detail: string }[] }) {
  return (
    <ol className="flow">
      {steps.map(({ title, detail }) => (
        <li key={title} className="chip">
          <strong>{title}</strong>
          {detail}
        </li>
      ))}
    </ol>
  )
}

/** Below this percentage a bar cannot hold its own value, so the value goes next to it. */
const SHORT = 40

interface Lane {
  label: string
  value: number
  display: string
  /** Outlined instead of filled: the case without the project. */
  baseline?: boolean
}

/** Horizontal bars on one scale from zero to `max`. */
export function Race({ lanes, max }: { lanes: Lane[]; max: number }) {
  return (
    <ul className="race">
      {lanes.map(({ label, value, display, baseline }) => {
        const share = percentOf(value, max)
        return (
          <li
            key={label}
            className="lane"
            data-baseline={baseline ? '' : undefined}
            data-short={share < SHORT ? '' : undefined}
            style={{ '--share': `${share}%` }}
          >
            <span>{label}</span>
            <strong>{display}</strong>
            <i aria-hidden="true" />
          </li>
        )
      })}
    </ul>
  )
}
