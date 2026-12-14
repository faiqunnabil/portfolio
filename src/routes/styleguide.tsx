import { createFileRoute } from '@tanstack/react-router'

import { ArrowIcon } from '~/components/icons'
import { ProfilePhoto } from '~/components/profile-photo'
import { ScreenshotSlot } from '~/components/screenshot-slot'
import { Race, Section } from '~/components/study'
import { Button } from '~/components/ui/button'
import { Table } from '~/components/ui/table'
import type { Tone } from '~/content/projects'
import { pageHead } from '~/lib/head'
import { screenshots } from '~/site.config'

export const Route = createFileRoute('/styleguide')({
  head: () =>
    pageHead({
      title: 'Style guide | Muhammad Hafizh Faiqunnabil',
      description: 'Interaction states, colors, and type used on this site.',
      path: '/styleguide',
      index: false,
    }),
  component: StyleGuide,
})

const STATES = ['live', 'hover', 'press', 'focus'] as const
const TONES: { tone: Tone; use: string }[] = [
  { tone: 'sun', use: 'Name, experience' },
  { tone: 'rose', use: 'About, Heed' },
  { tone: 'fire', use: 'ICN, teaching' },
  { tone: 'sea', use: 'Clepsydra' },
  { tone: 'leaf', use: 'BCC' },
  { tone: 'grape', use: 'Hology, contact' },
  { tone: 'sky', use: 'Network, skills' },
]

function StyleGuide() {
  return (
    <div className="study w-sun">
      <header>
        <h1>Style guide</h1>
        <p>
          The first column is live. The others hold one state still, so every state can be checked
          in one place.
        </p>
      </header>
      <div className="study-body">
        <Section title="Buttons and links">
          <Table aria-label="Button and link states">
            <thead>
              <tr>
                {STATES.map((state) => (
                  <th key={state} scope="col">
                    {state}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(['solid', 'link'] as const).map((variant) => (
                <tr key={variant}>
                  {STATES.map((state) => (
                    <td key={state} className="min-w-72">
                      <Button variant={variant} data-force={state === 'live' ? undefined : state}>
                        {variant === 'solid' ? 'Borrow a machine' : 'See how it works'}
                        {variant === 'link' && <ArrowIcon />}
                      </Button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Table>
          <p>
            A link inside a paragraph can jump to{' '}
            <a href="/#work" className="mark chip w-fire">
              a part of the home page
            </a>{' '}
            in that part&apos;s color, or <a href="/#contact">stay plain</a>.
          </p>
        </Section>

        <Section title="Colors">
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] gap-3">
            {TONES.map(({ tone, use }) => (
              <li key={tone} className={`chip w-${tone} rounded-2xl p-5`}>
                <strong className="display block text-3xl">{tone}</strong>
                {use}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Type">
          <p className="display text-5xl [font-stretch:50%]">Anybody, narrow</p>
          <p className="display text-5xl">Anybody, normal</p>
          <p className="display text-5xl [font-stretch:150%]">Anybody, wide</p>
          <p>
            Instrument Sans sets everything that is read as text: 37.88 s, 10.0.0.1, Il1, O0, 5S.
          </p>
        </Section>

        <Section title="Bars">
          <Race
            max={100}
            lanes={[
              { label: 'With the project', value: 80, display: '80' },
              { label: 'Without it', value: 25, display: '25', baseline: true },
            ]}
          />
        </Section>

        <Section title="Image slots">
          <div className="max-w-72 p-6">
            <ProfilePhoto />
          </div>
          <ScreenshotSlot {...screenshots.icnCluster} />
        </Section>
      </div>
    </div>
  )
}
