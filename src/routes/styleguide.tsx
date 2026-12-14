import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import { DownloadCv } from '~/components/download-cv'
import { ArrowIcon, DownloadIcon, ExternalIcon, MailIcon } from '~/components/icons'
import { ProfilePhoto } from '~/components/profile-photo'
import { ScreenshotSlot } from '~/components/screenshot-slot'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import { pageHead } from '~/lib/head'
import { screenshots } from '~/site.config'

export const Route = createFileRoute('/styleguide')({
  head: () =>
    pageHead({
      title: 'Style guide | Muhammad Hafizh Faiqunnabil',
      description: 'Interaction states and design tokens used on this site.',
      path: '/styleguide',
      index: false,
    }),
  component: StyleGuide,
})

const STATES = ['live', 'hover', 'press', 'focus', 'disabled'] as const
const VARIANTS = [
  { variant: 'primary', label: 'Download CV', icon: <DownloadIcon /> },
  { variant: 'secondary', label: 'Case study', icon: <ArrowIcon /> },
  { variant: 'quiet', label: 'Repository', icon: <ExternalIcon /> },
] as const

const COLORS = [
  { token: 'ground', className: 'bg-ground', use: 'Page. RAL 7035 in the light theme.' },
  { token: 'sheet', className: 'bg-sheet', use: 'Raised surfaces' },
  { token: 'well', className: 'bg-well', use: 'Tags and empty bar tracks' },
  { token: 'ink', className: 'bg-ink', use: 'Text, lines, marks' },
  { token: 'ink-soft', className: 'bg-ink-soft', use: 'Secondary text' },
  { token: 'rule', className: 'bg-rule', use: 'Dividers' },
  { token: 'signal', className: 'bg-signal', use: 'Accent. RAL 1003.' },
]

function StyleGuide() {
  return (
    <div className="shell grid gap-16 pt-6">
      <header>
        <h1 className="text-5xl">Style guide</h1>
        <p className="mt-4 max-w-[64ch]">
          Every control is a connector: a label and an icon bay with a gap between them. Hover draws
          the bay in, press closes the gap, and a disabled control is unplugged. The first column
          below is live. The others hold one state still.
        </p>
      </header>

      <Group title="Buttons">
        <section aria-label="Button states" className="overflow-x-auto p-1.5">
          <table className="border-separate border-spacing-x-2 border-spacing-y-4 text-left">
            <thead>
              <tr>
                {STATES.map((state) => (
                  <th key={state} scope="col" className="text-ink-soft font-normal">
                    {state}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {VARIANTS.map(({ variant, label, icon }) => (
                <tr key={variant}>
                  {STATES.map((state) => (
                    <td key={state}>
                      <Button
                        variant={variant}
                        icon={icon}
                        disabled={state === 'disabled'}
                        data-force={state === 'live' ? undefined : state}
                      >
                        {label}
                      </Button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <p className="max-w-[64ch]">
          The download button confirms a click: the bay stays seated and shows a check for 1.8
          seconds.
        </p>
        <DownloadCv />
        <Button asChild variant="quiet" icon={<MailIcon />}>
          <a href="/#contact">Email</a>
        </Button>
      </Group>

      <Group title="Links, navigation, and tags">
        <p className="max-w-[64ch]">
          A link inside text has an ink underline and{' '}
          <a href="#buttons" className="text-link">
            fills with signal yellow on hover
          </a>
          . It keeps its shape when{' '}
          <a href="#buttons" className="text-link">
            it wraps from the end of one line to the start of the next, as this one does
          </a>
          .
        </p>
        <a href="/#work" className="nav-link">
          Navigation link
        </a>
        <p className="flex flex-wrap items-center gap-2">
          <Badge>Go</Badge>
          <Badge>PostgreSQL</Badge>
          <span className="text-ink-soft text-[0.9375rem]">
            Tags are labels. They have no hover state because they do nothing.
          </span>
        </p>
      </Group>

      <Group title="Colors">
        <ul className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COLORS.map(({ token, className, use }) => (
            <li key={token}>
              <span
                aria-hidden="true"
                className={`border-ink block h-16 border-[1.5px] ${className}`}
              />
              <span className="mt-1.5 block font-mono text-sm">{token}</span>
              <span className="text-ink-soft block text-[0.9375rem]">{use}</span>
            </li>
          ))}
        </ul>
      </Group>

      <Group title="Type">
        <p className="text-4xl leading-tight font-bold tracking-[-0.04em] sm:text-5xl">
          B612 Bold for headings, 37.88 s
        </p>
        <p className="max-w-[64ch]">
          B612 Regular for text. It was drawn for cockpit displays, so similar characters stay
          distinct at small sizes: Il1, O0, 5S.
        </p>
        <p className="font-mono">Spline Sans Mono for tags, dates, and code: 162.94 s</p>
      </Group>

      <Group title="Image slots">
        <div className="grid w-full items-start gap-8 sm:grid-cols-[auto_minmax(0,1fr)]">
          <ProfilePhoto />
          <ScreenshotSlot {...screenshots.icnCluster} />
        </div>
      </Group>
    </div>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  const id = title.toLowerCase().replaceAll(/[^a-z]+/g, '-')
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-ink min-w-0 border-t-[1.5px] pt-5"
    >
      <h2 id={`${id}-title`} className="mb-5 text-2xl">
        {title}
      </h2>
      <div className="grid justify-items-start gap-5 *:max-w-full">{children}</div>
    </section>
  )
}
