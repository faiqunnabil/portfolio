import { isStill } from './motion.ts'

const root = document.documentElement
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

/** Where a press happened. A key press counts as the middle of the control. */
function pointOf(control: Element, { clientX, clientY }: MouseEvent): [string, string] {
  const box = control.getBoundingClientRect()
  return clientX || clientY
    ? [`${clientX}px`, `${clientY}px`]
    : [`${box.left + box.width / 2}px`, `${box.top + box.height / 2}px`]
}

function setFlood([x, y]: [string, string]) {
  root.style.setProperty('--flood-x', x)
  root.style.setProperty('--flood-y', y)
}

/** Applies `change` while its colors spread from the pressed control. */
export function floodFrom(control: Element, event: MouseEvent, change: () => void) {
  if (!('startViewTransition' in document) || isStill() || reduced.matches) {
    change()
    return
  }
  setFlood(pointOf(control, event))
  document.startViewTransition(change)
}

const isProject = (url: string | null | undefined) => Boolean(url?.includes('/work/'))

export function setUpNavigation() {
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')) {
    link.addEventListener('click', (event) => {
      try {
        sessionStorage.setItem('flood', pointOf(link, event).join(' '))
      } catch {
        // Storage can be blocked. The flood then starts in the middle.
      }

      // The project title travels from its panel to the top of the case study.
      const title = link.closest('[data-world]')?.querySelector<HTMLElement>('h2')
      if (!title || !isProject(link.getAttribute('href'))) return
      for (const other of document.querySelectorAll<HTMLElement>('[data-world] h2')) {
        other.style.viewTransitionName = other === title ? 'title' : ''
      }
    })
  }

  addEventListener('pageswap', ({ viewTransition, activation }) => {
    if (isStill()) viewTransition?.skipTransition()
    const heading = document.querySelector<HTMLElement>('.study h1')
    if (heading) {
      heading.style.viewTransitionName = isProject(activation?.entry.url) ? '' : 'none'
    }
  })
}
