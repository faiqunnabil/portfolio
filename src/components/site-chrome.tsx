import { site } from '~/site.config'

import { MoonIcon, SunIcon } from './icons'

const NAV = [
  { href: '/#work', label: 'Work' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#contact', label: 'Contact' },
]

function ThemeToggle() {
  return (
    <button
      type="button"
      data-theme-toggle=""
      aria-label="Dark theme"
      aria-pressed="false"
      className="rocker"
    >
      <span className="rocker-side rocker-light">
        <SunIcon />
      </span>
      <span className="rocker-side rocker-dark">
        <MoonIcon />
      </span>
    </button>
  )
}

export function SiteHeader() {
  return (
    <header className="shell flex flex-wrap items-center justify-between gap-x-2 gap-y-2 py-4">
      <a href="/" className="nav-link text-lg font-bold tracking-[-0.04em]">
        {site.initials}
        <span className="sr-only">, home</span>
      </a>
      <div className="flex items-center gap-2 sm:gap-7">
        <nav aria-label="Main">
          <ul className="flex gap-1.5 sm:gap-7">
            {NAV.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="nav-link justify-center">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="shell mt-24 pb-10">
      <p className="border-rule text-ink-soft max-w-[68ch] border-t pt-5 text-[0.9375rem]">
        Set in B612, a typeface drawn for Airbus cockpit displays. The colors are rack cabinet
        paint: RAL 7035 light grey and RAL 1003 signal yellow.{' '}
        <a href={`${site.github.href}/portfolio`} className="text-link">
          Source code
        </a>
      </p>
    </footer>
  )
}
