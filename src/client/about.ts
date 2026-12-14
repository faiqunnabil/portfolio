import { whenSeen } from './motion.ts'

/** Stickers fall onto the photo, and can be dragged around. */
export function setUpAbout() {
  const pile = document.querySelector<HTMLElement>('.pile')
  if (!pile) return

  pile.dataset.state = 'waiting'
  whenSeen(pile, 0.35, () => (pile.dataset.state = 'landed'))

  for (const sticker of pile.querySelectorAll<HTMLElement>('.sticker')) {
    let x = 0
    let y = 0
    let grip: { x: number; y: number } | null = null
    const drop = () => {
      grip = null
      sticker.style.zIndex = '1'
    }

    sticker.addEventListener('pointerdown', ({ pointerId, clientX, clientY }) => {
      sticker.setPointerCapture(pointerId)
      sticker.style.zIndex = '9'
      grip = { x: clientX - x, y: clientY - y }
    })
    sticker.addEventListener('pointermove', ({ clientX, clientY }) => {
      if (!grip) return
      x = clientX - grip.x
      y = clientY - grip.y
      sticker.style.translate = `${x}px ${y}px`
    })
    sticker.addEventListener('pointerup', drop)
    sticker.addEventListener('pointercancel', drop)
  }
}
