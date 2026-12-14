import { isStill } from './motion.ts'

const TURN = 2600

/** The three bands of the name take turns being the largest. */
export function setUpHero() {
  const box = document.querySelector('.bands')
  if (!box) return
  const bands = [...box.querySelectorAll('.band')]
  const grow = (chosen: Element | undefined) => {
    for (const band of bands) band.classList.toggle('big', band === chosen)
  }

  let turn = 0
  setInterval(() => {
    if (isStill() || document.hidden || scrollY > innerHeight / 2 || box.matches(':hover')) return
    turn = (turn + 1) % bands.length
    grow(bands[turn])
  }, TURN)

  for (const band of bands) {
    band.addEventListener('pointerenter', () => {
      if (!isStill()) grow(band)
    })
  }
}
