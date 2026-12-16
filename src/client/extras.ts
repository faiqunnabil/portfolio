import { LINKS } from '../lib/drawings.ts'
import { onThemeChange, svg } from './dom.ts'
import { animate } from './motion.ts'

const PARTICIPANTS = 410
const PER_ROW = 20

/** One dot per registered participant of Hology. */
export function setUpCrowd() {
  const canvas = document.querySelector<HTMLCanvasElement>('#crowd')
  const pen = canvas?.getContext('2d')
  if (!canvas || !pen) return
  const gap = canvas.width / PER_ROW
  let time = 0

  const draw = () => {
    const { color: ink, borderTopColor: pop } = getComputedStyle(canvas)
    pen.clearRect(0, 0, canvas.width, canvas.height)
    for (let index = 0; index < PARTICIPANTS; index++) {
      const column = index % PER_ROW
      const row = Math.floor(index / PER_ROW)
      const radius = 14 + 5 * Math.sin(time * 2.4 - (column + row) * 0.28)
      pen.fillStyle = index % 7 === 3 ? pop : ink
      pen.beginPath()
      pen.arc((column + 0.5) * gap, (row + 0.5) * (gap * 0.95), radius, 0, Math.PI * 2)
      pen.fill()
    }
  }

  animate(canvas, (seconds) => {
    time += seconds
    draw()
  })
  onThemeChange(draw)
  draw()
}

/** Packets that hop between the routers of the simulated backbone. */
export function setUpMesh() {
  const layer = document.querySelector('#mesh [data-layer]')
  if (!layer) return

  const packets = Array.from({ length: 4 }, (_, index) => ({
    element: svg(layer, 'circle', {
      r: 8,
      fill: 'var(--color-sun)',
      stroke: 'var(--ink)',
      'stroke-width': 3,
    }),
    link: index * 3,
    progress: index * 0.25,
  }))
  const move = (seconds: number) => {
    for (const packet of packets) {
      packet.progress += seconds * 0.9
      if (packet.progress >= 1) {
        packet.progress = 0
        packet.link = (packet.link + 5) % LINKS.length
      }
      const { from, to } = LINKS[packet.link]!
      packet.element.setAttribute('cx', String(from.x + (to.x - from.x) * packet.progress))
      packet.element.setAttribute('cy', String(from.y + (to.y - from.y) * packet.progress))
    }
  }
  move(0)
  animate(layer, move)
}
