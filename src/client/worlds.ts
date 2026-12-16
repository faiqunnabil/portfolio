import { worlds } from './motion.ts'

const header = document.querySelector('[data-tone-target]')
const toned = [...document.querySelectorAll<HTMLElement>('main [data-tone]')]

/** Lets a panel taller than the window scroll to its end before it is covered. */
function stack() {
  for (const world of worlds) {
    if (world.dataset.world !== 'stacked') continue
    world.style.setProperty('--stick', `${Math.min(0, innerHeight - world.offsetHeight)}px`)
    world.dataset.stacked = ''
  }
}

/** The navigation wears the color of the panel under it. */
function matchTone() {
  if (!header) return
  const middle = header.getBoundingClientRect().top + header.clientHeight / 2
  const tone = toned.findLast((element) => element.getBoundingClientRect().top < middle)
  if (tone) header.className = `nav w-${tone.dataset.tone}`
}

/**
 * A browser sees a control under a later panel as visible, so it does not scroll to it. The
 * element in front of each panel knows the panel's real place in the page.
 */
function revealFocus({ target }: FocusEvent) {
  if (!(target instanceof HTMLElement) || !target.matches(':focus-visible')) return
  const world = target.closest<HTMLElement>('[data-stacked]')
  const place = world?.previousElementSibling?.getBoundingClientRect().top
  if (!world || place === undefined) return

  const box = target.getBoundingClientRect()
  const onTop = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
  if (target.contains(onTop)) return
  const below = box.bottom - world.getBoundingClientRect().top - innerHeight + 40
  scrollTo({ top: scrollY + place + Math.max(0, below) })
}

export function setUpWorlds() {
  if (worlds.length === 0) return

  const sizes = new ResizeObserver(stack)
  for (const world of worlds) sizes.observe(world)
  addEventListener('resize', stack)
  addEventListener('scroll', matchTone, { passive: true })
  addEventListener('resize', matchTone)
  document.addEventListener('focusin', revealFocus)
  stack()
  matchTone()
}
