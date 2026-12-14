import { cn } from 'cn'
import type { ReactNode } from 'react'

import type { Tone } from '~/content/projects'

interface WorldProps {
  tone: Tone
  children: ReactNode
  id?: string
  className?: string
  label?: string
  /** A stacked panel stays in place while the next one slides over it. */
  stacked?: boolean
}

/**
 * A full-screen color panel. The empty element in front of it keeps the panel's place in the
 * page, because a link to a stuck panel would land wherever the panel is stuck.
 */
export function World({ tone, children, id, className, label, stacked = false }: WorldProps) {
  return (
    <>
      <div id={id} />
      <section
        aria-label={label}
        data-world={stacked ? 'stacked' : 'flowing'}
        data-tone={tone}
        className={cn('world', `w-${tone}`, className)}
      >
        {children}
      </section>
    </>
  )
}
