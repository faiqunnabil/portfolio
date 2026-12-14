import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { BarChart, TimelineBar } from '~/components/charts'
import { DownloadCv } from '~/components/download-cv'
import { ArrowIcon, ExternalIcon, MailIcon } from '~/components/icons'
import { LabMap } from '~/components/lab-map'
import { ProfilePhoto } from '~/components/profile-photo'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import type { Figure, WorkEntry } from '~/content/landing'
import {
  certifications,
  compactWork,
  education,
  experience,
  intro,
  lathi,
  skills,
  work,
} from '~/content/landing'
import { formatMonth, monthIndex, timelineColumns } from '~/lib/dates'
import { pageHead } from '~/lib/head'
import { site } from '~/site.config'

export const Route = createFileRoute('/')({
  head: () =>
    pageHead({
      title: 'Muhammad Hafizh Faiqunnabil | Infrastructure and backend engineering',
      description:
        'Informatics student at Universitas Brawijaya who runs a 15-node Proxmox cluster and its monitoring, and writes backend services in Go and TypeScript.',
      path: '/',
    }),
  component: Home,
})

const TIMELINE = { from: '2025-03', to: '2026-12' }
const TIMELINE_MONTHS = monthIndex(TIMELINE.to) - monthIndex(TIMELINE.from) + 1

function Home() {
  return (
    <>
      <Intro />
      <div className="shell mt-10 sm:mt-12">
        <LabMap />
      </div>
      <SelectedWork />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </>
  )
}

function Intro() {
  return (
    <section
      aria-labelledby="name"
      className="shell grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-6 pt-4 sm:gap-x-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:pt-6"
    >
      <h1
        id="name"
        className="col-span-2 text-[clamp(2.125rem,10.2vw,4.75rem)] leading-[0.98] tracking-[-0.04em] lg:col-span-1 lg:self-start"
      >
        Muhammad Hafizh Faiqunnabil
      </h1>
      <div className="lg:row-span-2">
        <ProfilePhoto />
      </div>
      <div className="grid content-start gap-3 lg:self-end">
        <p className="max-w-[58ch] font-bold sm:text-lg">{intro.role}</p>
        <p className="hidden max-w-[64ch] sm:block">{intro.body}</p>
      </div>
      <p className="col-span-2 sm:hidden">{intro.body}</p>
      <div className="col-span-2 flex flex-wrap items-center gap-x-7 gap-y-3">
        <DownloadCv />
        <ProfileLinks />
      </div>
    </section>
  )
}

function ProfileLinks() {
  return (
    <>
      <Button asChild variant="quiet" icon={<ExternalIcon />}>
        <a href={site.github.href}>GitHub</a>
      </Button>
      <Button asChild variant="quiet" icon={<ExternalIcon />}>
        <a href={site.linkedin.href}>LinkedIn</a>
      </Button>
      <Button asChild variant="quiet" icon={<MailIcon />}>
        <a href={`mailto:${site.email}`}>Email</a>
      </Button>
    </>
  )
}

function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="shell mt-24 sm:mt-32">
      <h2 id="work-title" className="mb-8 text-4xl sm:text-5xl">
        Selected work
      </h2>

      <FeaturedWork entry={work.icn} evidence={<FigureList figures={work.icn.figures} large />} />
      <FeaturedWork
        entry={work.clepsydra}
        evidence={
          <>
            <BarChart
              title="Goodput under a simulated 2x overload, as a share of capacity"
              max={100}
              bars={[
                { label: 'With Clepsydra', value: 91.5, display: '91.5%' },
                { label: 'Unprotected', value: 22, display: '22%', baseline: true },
              ]}
            />
            <FigureList figures={work.clepsydra.figures} />
          </>
        }
      />
      <FeaturedWork
        entry={work.bcc}
        evidence={
          <>
            <BarChart
              title="Lending one container, end to end"
              max={630}
              bars={[
                { label: 'Portal, production test runs', value: 156, display: '2 min 36 s' },
                {
                  label: 'By hand, estimated',
                  value: 630,
                  display: '10 min 30 s',
                  baseline: true,
                },
              ]}
            />
            <FigureList figures={work.bcc.figures} />
          </>
        }
      />

      <div className="border-ink mt-6 border-t-[1.5px]">
        {compactWork.map((entry) => (
          <article
            key={entry.id}
            className="border-rule grid gap-x-10 gap-y-4 border-b py-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
          >
            <div>
              <h3 className="text-2xl">{entry.title}</h3>
              <p className="mt-2 max-w-[62ch]">{entry.summary}</p>
              <StackTags items={entry.stack} />
              <WorkLinks entry={entry} />
            </div>
            <FigureList figures={entry.figures} />
          </article>
        ))}
        <p className="max-w-[75ch] py-6">
          <strong>{lathi.title}.</strong> {lathi.summary}{' '}
          <a href={lathi.repo} className="text-link">
            Lathi repository
          </a>
        </p>
      </div>
    </section>
  )
}

function FeaturedWork({ entry, evidence }: { entry: WorkEntry; evidence: ReactNode }) {
  return (
    <article className="border-ink grid gap-x-16 gap-y-8 border-t-[1.5px] pt-6 pb-16 lg:grid-cols-2">
      <div>
        <h3 className="text-3xl">{entry.title}</h3>
        <p className="mt-4 max-w-[56ch] text-lg leading-normal">{entry.summary}</p>
        <StackTags items={entry.stack} />
        <WorkLinks entry={entry} />
      </div>
      <div className="grid content-start gap-7">{evidence}</div>
    </article>
  )
}

function FigureList({ figures, large = false }: { figures: Figure[]; large?: boolean }) {
  return (
    <dl className="grid content-start">
      {figures.map(({ value, label }) => (
        <div
          key={label}
          className={`border-rule grid items-baseline gap-x-4 border-t py-3 first:border-t-0 first:pt-0 ${
            large ? 'grid-cols-[9rem_minmax(0,1fr)]' : 'grid-cols-[6rem_minmax(0,1fr)]'
          }`}
        >
          <dt className="order-2 text-[0.9375rem]">{label}</dt>
          <dd
            className={
              large
                ? 'text-3xl font-bold tracking-[-0.04em] whitespace-nowrap'
                : 'text-xl font-bold tracking-[-0.03em] whitespace-nowrap'
            }
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function StackTags({ items }: { items: string[] }) {
  return (
    <ul aria-label="Stack" className="mt-4 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item}>
          <Badge>{item}</Badge>
        </li>
      ))}
    </ul>
  )
}

function WorkLinks({ entry }: { entry: WorkEntry }) {
  if (!entry.caseStudy && !entry.repo) return null

  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
      {entry.caseStudy && (
        <Button asChild icon={<ArrowIcon />}>
          <a href={entry.caseStudy} aria-label={`Read the case study: ${entry.title}`}>
            Read the case study
          </a>
        </Button>
      )}
      {entry.repo && (
        <Button asChild variant="quiet" icon={<ExternalIcon />}>
          <a href={entry.repo} aria-label={`Repository: ${entry.title}`}>
            Repository
          </a>
        </Button>
      )}
    </div>
  )
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="shell mt-16 sm:mt-24">
      <h2 id="experience-title" className="mb-6 text-4xl">
        Experience
      </h2>
      <ol>
        {experience.map((role) => {
          const columns = timelineColumns(role.start, role.end, TIMELINE)
          return (
            <li
              key={`${role.organization}-${role.start}`}
              className="border-rule grid gap-x-10 gap-y-2 border-t py-5 lg:grid-cols-[17rem_minmax(0,1fr)]"
            >
              <div>
                <p className="font-mono text-[0.9375rem]">
                  <time dateTime={role.start}>{formatMonth(role.start)}</time>
                  {' to '}
                  {role.end ? <time dateTime={role.end}>{formatMonth(role.end)}</time> : 'present'}
                </p>
                <TimelineBar {...columns} months={TIMELINE_MONTHS} />
              </div>
              <div>
                <h3 className="text-lg leading-snug">{role.title}</h3>
                <p className="text-ink-soft">{role.organization}</p>
                <ul className="mt-2 grid max-w-[72ch] gap-1 text-base">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Skills() {
  return (
    <section aria-labelledby="skills-title" className="shell mt-16 sm:mt-24">
      <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <h2 id="skills-title" className="text-4xl">
          Skills
        </h2>
        <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {skills.map(({ label, items }) => (
            <div key={label}>
              <dt className="font-bold">{label}</dt>
              <dd className="text-base">{items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section aria-labelledby="education-title" className="shell mt-16 sm:mt-24">
      <h2 id="education-title" className="mb-6 max-w-[14ch] text-4xl sm:max-w-none">
        Education and certifications
      </h2>
      <div className="border-rule grid gap-x-16 gap-y-8 border-t pt-5 lg:grid-cols-2">
        <div>
          <h3 className="text-lg">{education.institution}</h3>
          <p>{education.degree}</p>
          <p className="text-ink-soft">{education.period}</p>
          <ul className="mt-2 grid max-w-[60ch] gap-1 text-base">
            {education.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg">Cisco Networking Academy</h3>
          <ul className="grid gap-1">
            {certifications.map(({ title, date, href }) => (
              <li key={title}>
                <a href={href} className="inline-block py-2.5">
                  <span className="text-link">{title}</span>
                </a>
                <span className="text-ink-soft block text-[0.9375rem]">{date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="shell mt-24 sm:mt-32">
      <h2 id="contact-title" className="text-xl">
        Contact
      </h2>
      <p className="mt-3 text-[clamp(1.4rem,6.6vw,3.75rem)] leading-tight font-bold tracking-[-0.04em]">
        <a href={`mailto:${site.email}`} className="text-link">
          {site.email}
        </a>
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
        <DownloadCv />
        <Button asChild variant="quiet" icon={<ExternalIcon />}>
          <a href={site.github.href}>{site.github.label}</a>
        </Button>
        <Button asChild variant="quiet" icon={<ExternalIcon />}>
          <a href={site.linkedin.href}>{site.linkedin.label}</a>
        </Button>
      </div>
    </section>
  )
}
