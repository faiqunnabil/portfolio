type Tick = (seconds: number) => void

interface Scene {
  world: Element
  tick: Tick
}

const root = document.documentElement
const scenes: Scene[] = []
let frame = 0
let last = 0

export const isStill = () => root.dataset.motion === 'off'

/** The worlds in page order, which is also the order in which they cover each other. */
export const worlds = [...document.querySelectorAll<HTMLElement>('[data-world]')]

function isShown(world: Element) {
  const { top, bottom } = world.getBoundingClientRect()
  const next = worlds[worlds.findIndex((other) => other === world) + 1]
  const covered = next ? next.getBoundingClientRect().top <= 0 : false
  return top < innerHeight && bottom > 0 && !covered
}

function run(now: number) {
  const seconds = Math.min(0.05, (now - last) / 1000)
  last = now
  const shown = scenes.filter(({ world }) => isShown(world))
  for (const { tick } of shown) tick(seconds)
  frame = shown.length > 0 && !isStill() ? requestAnimationFrame(run) : 0
}

function wake() {
  if (frame || isStill()) return
  last = performance.now()
  frame = requestAnimationFrame(run)
}

/** Calls `tick` on every frame while the panel around `element` can be seen. */
export function animate(element: Element, tick: Tick) {
  const world = element.closest('[data-world]')
  if (!world) return
  scenes.push({ world, tick })
  wake()
}

/** Calls `start` once, the first time that enough of `element` is on screen. */
export function whenSeen(element: Element, threshold: number, start: () => void) {
  new IntersectionObserver(
    ([entry], observer) => {
      if (!entry?.isIntersecting) return
      observer.disconnect()
      start()
    },
    { threshold },
  ).observe(element)
}

addEventListener('scroll', wake, { passive: true })
addEventListener('resize', wake)
new MutationObserver(wake).observe(root, { attributeFilter: ['data-motion'] })
