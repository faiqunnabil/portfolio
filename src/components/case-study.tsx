import type { ReactNode } from 'react'

import { ArrowIcon, ExternalIcon } from './icons'
import { Button } from './ui/button'

interface CaseStudyProps {
  title: string
  summary: string
  facts: { label: string; value: string }[]
  repo?: string
  sections: { id: string; title: string; body: ReactNode }[]
  next: { href: string; title: string }
}

export function CaseStudy({ title, summary, facts, repo, sections, next }: CaseStudyProps) {
  return (
    <article className="shell pt-6 sm:pt-12">
      <header className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div>
          <h1 className="text-[clamp(2.25rem,7vw,3.5rem)] leading-none tracking-[-0.04em]">
            {title}
          </h1>
          <p className="mt-5 max-w-[56ch] text-lg leading-normal">{summary}</p>
          {repo && (
            <Button asChild icon={<ExternalIcon />} className="mt-6">
              <a href={repo}>Repository</a>
            </Button>
          )}
        </div>
        <dl className="grid content-start gap-3 text-[0.9375rem]">
          {facts.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4">
              <dt className="text-ink-soft">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="border-ink mt-12 grid grid-cols-1 gap-x-16 border-t-[1.5px] pt-8 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="mb-8 lg:sticky lg:top-6 lg:self-start">
          <ol className="flex flex-wrap gap-x-6 lg:grid lg:justify-start">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="nav-link">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="grid min-w-0 grid-cols-1 gap-16">
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`} className="mb-5 text-3xl">
                {section.title}
              </h2>
              <div className="case-body">{section.body}</div>
            </section>
          ))}
          <div className="border-ink border-t-[1.5px] pt-6">
            <p className="text-ink-soft mb-3">Next case study</p>
            <Button asChild icon={<ArrowIcon />}>
              <a href={next.href}>{next.title}</a>
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}

export function Decisions({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="grid gap-7">
      {items.map(({ title, body }) => (
        <div key={title}>
          <h3 className="text-xl">{title}</h3>
          <p className="mt-1.5">{body}</p>
        </div>
      ))}
    </div>
  )
}

interface FlowProps {
  label: string
  direction?: 'row' | 'column'
  steps: { title: string; detail: string }[]
}

export function Flow({ label, direction = 'column', steps }: FlowProps) {
  const layout = direction === 'row' ? 'md:auto-cols-fr md:grid-flow-col md:gap-6' : 'max-w-[34rem]'

  return (
    <ol aria-label={label} data-direction={direction} className={`flow grid gap-5 ${layout}`}>
      {steps.map(({ title, detail }) => (
        <li key={title} className="rounded-plate border-ink bg-sheet border-[1.5px] px-4 py-3">
          <span className="block font-bold">{title}</span>
          <span className="text-ink-soft block text-[0.9375rem] leading-snug">{detail}</span>
        </li>
      ))}
    </ol>
  )
}
