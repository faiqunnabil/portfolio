import type { ReactNode } from 'react'

import { ProfilePhoto } from '~/components/profile-photo'
import { World } from '~/components/world'
import { stickers } from '~/content/landing'
import type { Tone } from '~/content/projects'

function Mark({ href, tone, children }: { href: string; tone: Tone; children: ReactNode }) {
  return (
    <a href={href} className={`mark chip w-${tone}`}>
      {children}
    </a>
  )
}

export function About() {
  return (
    <World id="about" tone="rose" stacked className="about">
      <div className="pile">
        <ProfilePhoto />
        <ul>
          {stickers.map(({ text, tone, x, y, turn }, index) => (
            <li
              key={text}
              className={`sticker chip w-${tone}`}
              style={{ '--x': x, '--y': y, '--r': turn, '--i': index }}
            >
              {text}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2>I study informatics and look after servers</h2>
        <p className="lead">
          I started Informatics Engineering at Universitas Brawijaya in September 2024, and my GPA
          so far is 4.00 out of 4.00.
        </p>
        <p className="lead">
          A month later I was building Go APIs for the{' '}
          <Mark href="#experience" tone="sky">
            informatics student association
          </Mark>
          . In 2025 I joined the Basic Computing Community (BCC), then built the API for Intrivia,
          which supported 500+ concurrent users.
        </p>
        <p className="lead">
          At BCC I also started looking after servers. Now I lead its cloud division, a team of 5,
          and I&apos;m the head of infrastructure at the{' '}
          <Mark href="#work" tone="fire">
            ICN research lab
          </Mark>
          . At both places I built{' '}
          <Mark href="#portal" tone="leaf">
            the portal that sets up new virtual machines
          </Mark>
          . In 2026 I also finished{' '}
          <Mark href="#skills" tone="sky">
            three CCNA courses
          </Mark>
          .
        </p>
        <p className="lead">
          I also{' '}
          <Mark href="#teaching" tone="sun">
            help teach three courses
          </Mark>{' '}
          at the university, and I&apos;m looking for an internship in DevOps, cloud,
          infrastructure, or backend.
        </p>
      </div>
    </World>
  )
}
