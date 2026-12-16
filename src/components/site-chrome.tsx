import type { Tone } from '~/content/projects'
import { site } from '~/site.config'

import { MotionIcon, ThemeIcon } from './icons'

const SECTIONS = [
  { href: '/#top', label: site.initials, spare: true },
  { href: '/#about', label: 'About', spare: true },
  { href: '/#work', label: 'Work' },
  { href: '/#experience', label: 'Experience' },
]

export function SiteHeader({ tone }: { tone: Tone }) {
  return (
    <header className={`nav w-${tone}`} data-tone-target="">
      <nav aria-label="Main">
        <ul>
          {SECTIONS.map(({ href, label, spare }) => (
            <li key={href} className={spare ? 'spare' : undefined}>
              <a href={href}>{label}</a>
            </li>
          ))}
          <li>
            <a href={site.cv.href} target="_blank" rel="noopener">
              CV
              <span className="sr-only"> (PDF, new tab)</span>
            </a>
          </li>
          <li>
            <a href="/#contact">Contact</a>
          </li>
        </ul>
      </nav>
      <button
        type="button"
        data-motion-toggle=""
        aria-label="Pause animations"
        aria-pressed="false"
      >
        <MotionIcon />
      </button>
      <button type="button" data-theme-toggle="" aria-label="Dark theme" aria-pressed="false">
        <ThemeIcon />
      </button>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer w-grape">
      <a href={`${site.github}/portfolio`}>Source code of this site</a>
    </footer>
  )
}
