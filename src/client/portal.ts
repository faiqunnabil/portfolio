import { pick } from './dom.ts'
import { animate, isStill, whenSeen } from './motion.ts'

const AVERAGE = 37.88
const PLAY_SECONDS = 2.4
const OUTLINE = 250

interface Slot {
  element: SVGElement
  state: 'free' | 'taken' | 'new'
}

const FILLS = { free: 'transparent', taken: 'var(--ink)', new: 'var(--pop)' }

function set(slot: Slot, state: Slot['state']) {
  slot.state = state
  slot.element.setAttribute('fill', FILLS[state])
}

/** Runs the clock to the measured average while a free slot turns into a machine. */
export function setUpPortal() {
  const drawing = document.querySelector('#guests')
  const clock = document.querySelector('#clock')
  const button = document.querySelector('#borrow')
  if (!drawing || !clock || !button) return

  const slots = [...drawing.querySelectorAll('rect')].map((element): Slot => ({
    element,
    state: element.dataset.taken === undefined ? 'free' : 'taken',
  }))
  let current: Slot | null = null
  let progress = 0

  const finish = (slot: Slot) => {
    current = null
    clock.textContent = `${AVERAGE} s`
    slot.element.removeAttribute('stroke-dasharray')
    set(slot, 'new')
    if (isStill()) return
    slot.element.style.cssText = 'transform-box:fill-box;transform-origin:center'
    slot.element.animate(
      [
        { transform: 'scale(.2) rotate(-40deg)' },
        { transform: 'scale(1.18)', offset: 0.6 },
        { transform: 'none' },
      ],
      { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)' },
    )
  }

  const borrow = () => {
    if (current) {
      if (isStill()) finish(current)
      return
    }
    for (const slot of slots) if (slot.state === 'new') set(slot, 'taken')
    if (slots.filter(({ state }) => state === 'free').length < 4) {
      slots.filter((_, index) => index % 3 === 0).forEach((slot) => set(slot, 'free'))
    }
    const slot = pick(slots.filter(({ state }) => state === 'free').slice(0, 4))
    if (isStill()) {
      finish(slot)
      return
    }
    current = slot
    progress = 0
  }

  animate(drawing, (seconds) => {
    if (!current) return
    progress = Math.min(1, progress + seconds / PLAY_SECONDS)
    clock.textContent = `${(AVERAGE * progress).toFixed(2)} s`
    current.element.setAttribute('stroke-dasharray', `${progress * OUTLINE} ${OUTLINE}`)
    if (progress === 1) finish(current)
  })
  button.addEventListener('click', borrow)
  whenSeen(drawing, 0.6, () => !isStill() && borrow())
}
